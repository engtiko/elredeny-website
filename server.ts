import express, { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export interface QuotationItem {
  productId: string;
  sku: string;
  name: string;
  brand: string;
  unit: string;
  quantity: number;
}

export interface QuotationRecord {
  id: string;
  reference: string;
  companyName: string;
  engineerName: string;
  phone: string;
  email: string;
  inquiryType: string;
  notes: string;
  items: QuotationItem[];
  createdAt: string;
}

const DATA_FILE = path.resolve('/tmp', 'elredeny_rfq_submissions.json');

function loadSubmissions(): QuotationRecord[] {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Fallback to empty array
  }
  return [];
}

function saveSubmissions(records: QuotationRecord[]): void {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(records, null, 2), 'utf-8');
  } catch {
    // Keep serving from memory if /tmp is read-only
  }
}

let submissionsStore: QuotationRecord[] = loadSubmissions();

function sanitizeText(value: unknown, maxLen = 200): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return false;
    }
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('169.254.') ||
      host.startsWith('10.') ||
      host.startsWith('192.168.')
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  // Clean JSON error handler for malformed request bodies (prevents HTML stack trace leaks)
  app.use(
    (err: unknown, _req: Request, res: Response, next: NextFunction) => {
      if (
        err instanceof SyntaxError &&
        typeof (err as { status?: number }).status === 'number' &&
        (err as { status?: number }).status === 400
      ) {
        res.status(400).json({ error: 'تنسيق البيانات المرسلة غير صالح.' });
        return;
      }
      next(err);
    }
  );

  // Endpoint for receiving RFQ submissions from the website and optionally forwarding to an external CRM
  app.post('/api/quotations', async (req, res) => {
    const { companyName, engineerName, phone, email, inquiryType, notes, items } =
      req.body ?? {};

    const cleanCompany = sanitizeText(companyName, 140);
    const cleanEngineer = sanitizeText(engineerName, 120);
    const cleanPhone = sanitizeText(phone, 40);
    const cleanEmail = sanitizeText(email, 120);
    const cleanInquiryType =
      sanitizeText(inquiryType, 80) || 'توريد أصناف من الكتالوج';
    const cleanNotes = sanitizeText(notes, 1000);

    if (!cleanCompany || !cleanEngineer || !cleanPhone) {
      res.status(400).json({
        error: 'يرجى استكمال اسم المصنع واسم المهندس ورقم التواصل.',
      });
      return;
    }

    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      res.status(400).json({ error: 'صيغة البريد الإلكتروني غير صحيحة.' });
      return;
    }

    const sanitizedItems: QuotationItem[] = Array.isArray(items)
      ? items.slice(0, 60).map((item: Record<string, unknown>) => ({
          productId: sanitizeText(item.productId, 80) || 'custom-item',
          sku: sanitizeText(item.sku, 60) || 'N/A',
          name: sanitizeText(item.name, 160) || 'منتج صناعي',
          brand: sanitizeText(item.brand, 40) || 'ELREDENY',
          unit: sanitizeText(item.unit, 40) || 'قطعة',
          quantity: Math.max(
            1,
            Math.min(10000, Math.floor(Number(item.quantity) || 1))
          ),
        }))
      : [];

    if (sanitizedItems.length === 0 && !cleanNotes) {
      res.status(400).json({
        error:
          'أضف منتجاً واحداً على الأقل أو اكتب تفاصيل طلبك في الملاحظات الفنية.',
      });
      return;
    }

    const nextSeq = 101 + submissionsStore.length;
    const now = new Date().toISOString();

    const newRecord: QuotationRecord = {
      id: `rfq-${Date.now()}`,
      reference: `ERD-2026-${String(nextSeq).padStart(4, '0')}`,
      companyName: cleanCompany,
      engineerName: cleanEngineer,
      phone: cleanPhone,
      email: cleanEmail,
      inquiryType: cleanInquiryType,
      notes: cleanNotes,
      items: sanitizedItems,
      createdAt: now,
    };

    submissionsStore = [newRecord, ...submissionsStore];
    saveSubmissions(submissionsStore);

    // Optional bounded forwarding hook if user configures EXTERNAL_CRM_WEBHOOK_URL for their standalone CRM
    const webhookUrl = process.env.EXTERNAL_CRM_WEBHOOK_URL;
    if (webhookUrl && isSafeWebhookUrl(webhookUrl)) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newRecord),
          signal: AbortSignal.timeout(5000),
        });
      } catch {
        // Non-blocking: local submission record is still safely created
      }
    }

    res.status(201).json({ quotation: newRecord });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`El Redeny Company server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
