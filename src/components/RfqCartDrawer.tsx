import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Mail,
  MessageSquare,
  Minus,
  Plus,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/catalog';
import { PageId, QuotationSubmission, RfqCartItem } from '../types';

interface RfqCartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: RfqCartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onNavigate: (page: PageId) => void;
}

export function RfqCartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onNavigate,
}: RfqCartDrawerProps) {
  const [companyName, setCompanyName] = useState('');
  const [engineerName, setEngineerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] =
    useState<QuotationSubmission | null>(null);

  const handleClose = () => {
    setSubmittedRecord(null);
    setError(null);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  const totalUnits = cart.reduce((sum, item) => sum + item.quantity, 0);

  const buildSummaryText = (record: QuotationSubmission) => {
    const itemsList = record.items
      .map(
        (item) =>
          `- ${item.name} (${item.sku}) | الكمية: ${item.quantity} ${item.unit}`
      )
      .join('\n');
    return `طلب عرض سعر ${record.reference}\nاسم المصنع: ${record.companyName}\nالمهندس: ${record.engineerName}\nالهاتف: ${record.phone}\n\nالأصناف:\n${itemsList}\n\nملاحظات: ${record.notes || 'لا توجد'}`;
  };

  const buildEmailHref = (record: QuotationSubmission) => {
    const subject = encodeURIComponent(
      `طلب عرض سعر ${record.reference} - ${record.companyName}`
    );
    const body = encodeURIComponent(buildSummaryText(record));
    return `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsappHref = (record: QuotationSubmission) => {
    const phoneDigits = COMPANY_INFO.phones[0].international.replace(/\D/g, '');
    return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(buildSummaryText(record))}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (cart.length === 0) {
      setError('سلة طلب عرض السعر فارغة. أضف منتجاً واحداً على الأقل.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/quotations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName,
          engineerName,
          phone,
          email,
          inquiryType: 'سلة طلب عرض السعر السريعة',
          notes,
          items: cart.map((entry) => ({
            productId: entry.product.id,
            sku: entry.product.sku,
            name: entry.product.name,
            brand: entry.product.brand,
            unit: entry.product.unit,
            quantity: entry.quantity,
          })),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'تعذر إرسال طلب عرض السعر.');
      }

      setSubmittedRecord(data.quotation);
      onClearCart();
      setCompanyName('');
      setEngineerName('');
      setPhone('');
      setEmail('');
      setNotes('');
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'حدث خطأ أثناء إرسال الطلب.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="سلة طلب عرض السعر"
      onClick={handleClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col border-r border-white/[0.1] bg-[#0D0F13] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ClipboardList className="h-5 w-5 text-[#E5C158]" />
            <div>
              <h2 className="font-display text-base font-bold text-[#F2F3F5]">
                سلة طلب عرض السعر
              </h2>
              <div className="font-mono text-[11px] text-[#9DA3AE] tabular-nums">
                {cart.length} أصناف · إجمالي {totalUnits} وحدة
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="إغلاق السلة"
            className="flex h-8 w-8 items-center justify-center rounded-sm border border-white/[0.1] text-[#9DA3AE] transition-colors hover:border-white/25 hover:text-[#F2F3F5]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {submittedRecord ? (
            <div className="space-y-5 rounded-sm border border-[#D4AF37]/40 bg-[#13161B] p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-sm border border-emerald-500/40 bg-emerald-500/15 text-emerald-400">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <div className="font-mono text-xs text-[#E5C158]">
                  {submittedRecord.reference}
                </div>
                <h3 className="font-display text-xl font-bold text-[#F2F3F5]">
                  تم تسجيل طلب عرض السعر بنجاح
                </h3>
                <p className="text-xs leading-relaxed text-[#9DA3AE]">
                  سيتواصل معك فريق مبيعات شركة الرديني قريباً. يمكنك إرسال نسخة
                  فورية عبر البريد الرسمي للشركة.
                </p>
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                <a
                  href={buildWhatsappHref(submittedRecord)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#D4AF37] px-4 py-3 text-sm font-bold text-[#090A0C] transition-colors hover:bg-[#E5C158]"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>إرسال فوري عبر واتساب المبيعات</span>
                </a>
                <a
                  href={buildEmailHref(submittedRecord)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-[#D4AF37]/50 bg-[#0D0F13] px-4 py-2.5 text-xs font-bold text-[#E5C158] transition-colors hover:border-[#D4AF37]"
                >
                  <Mail className="h-4 w-4" />
                  <span>إرسال نسخة عبر {COMPANY_INFO.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full rounded-sm border border-white/[0.12] px-4 py-2.5 text-xs font-semibold text-[#9DA3AE] hover:text-[#F2F3F5]"
                >
                  العودة لتصفح الموقع
                </button>
              </div>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <ClipboardList className="h-10 w-10 text-[#6B7280]" />
              <p className="mt-3 text-sm font-medium text-[#F2F3F5]">
                سلة التسعير فارغة حالياً
              </p>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#9DA3AE]">
                أضف ماكينات CNC أو لقم كربيد أو سلك EDM أو أدوات قياس من الكتالوج
                لإرسال طلب عرض سعر رسمي لشركة الرديني.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleClose();
                  onNavigate('sectors');
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-sm bg-[#D4AF37] px-4 py-2.5 text-xs font-bold text-[#090A0C] hover:bg-[#E5C158]"
              >
                <span>تصفح القطاعات والكتالوج</span>
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Items list */}
              <div className="space-y-3">
                {cart.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="rounded-sm border border-white/[0.08] bg-[#13161B] p-3.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-mono text-[11px] text-[#E5C158]">
                          {product.brand} · {product.sku}
                        </div>
                        <div className="mt-0.5 text-sm font-bold text-[#F2F3F5]">
                          {product.name}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        aria-label="حذف الصنف"
                        className="text-[#6B7280] transition-colors hover:text-rose-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-xs text-[#9DA3AE]">
                        الوحدة: {product.unit}
                      </span>

                      <div className="flex items-center gap-1.5 rounded-sm border border-white/[0.1] bg-[#090A0C] p-0.5">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(product.id, quantity - 1)
                          }
                          aria-label="تقليل الكمية"
                          className="flex h-6 w-6 items-center justify-center rounded-sm text-[#F2F3F5] hover:bg-white/10"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[24px] text-center font-mono text-xs font-bold text-[#E5C158] tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(product.id, quantity + 1)
                          }
                          aria-label="زيادة الكمية"
                          className="flex h-6 w-6 items-center justify-center rounded-sm text-[#F2F3F5] hover:bg-white/10"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick RFQ Form */}
              <form
                onSubmit={handleSubmit}
                className="space-y-3.5 border-t border-white/[0.08] pt-5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-[#F2F3F5]">
                    إرسال طلب التسعير السريع
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      onNavigate('rfq');
                    }}
                    className="text-[11px] font-semibold text-[#E5C158] hover:underline"
                  >
                    فتح الصفحة الكاملة
                  </button>
                </div>

                {error && (
                  <div className="rounded-sm border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-300">
                    {error}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="drawer-company"
                    className="mb-1 block text-xs text-[#9DA3AE]"
                  >
                    اسم المصنع أو الشركة *
                  </label>
                  <input
                    id="drawer-company"
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="اسم المصنع أو الشركة"
                    className="w-full rounded-sm border border-white/[0.12] bg-[#13161B] px-3 py-2 text-sm text-[#F2F3F5] placeholder-[#6B7280] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="drawer-engineer"
                      className="mb-1 block text-xs text-[#9DA3AE]"
                    >
                      اسم المهندس / المسؤول *
                    </label>
                    <input
                      id="drawer-engineer"
                      type="text"
                      required
                      value={engineerName}
                      onChange={(e) => setEngineerName(e.target.value)}
                      placeholder="م. ..."
                      className="w-full rounded-sm border border-white/[0.12] bg-[#13161B] px-3 py-2 text-sm text-[#F2F3F5] placeholder-[#6B7280] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="drawer-phone"
                      className="mb-1 block text-xs text-[#9DA3AE]"
                    >
                      رقم التواصل / واتساب *
                    </label>
                    <input
                      id="drawer-phone"
                      type="tel"
                      dir="ltr"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="010xxxxxxxx"
                      className="w-full rounded-sm border border-white/[0.12] bg-[#13161B] px-3 py-2 text-left font-mono text-sm text-[#F2F3F5] placeholder-[#6B7280] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="drawer-email"
                    className="mb-1 block text-xs text-[#9DA3AE]"
                  >
                    البريد الإلكتروني (اختياري)
                  </label>
                  <input
                    id="drawer-email"
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full rounded-sm border border-white/[0.12] bg-[#13161B] px-3 py-2 text-left font-mono text-sm text-[#F2F3F5] placeholder-[#6B7280] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="drawer-notes"
                    className="mb-1 block text-xs text-[#9DA3AE]"
                  >
                    ملاحظات فنية أو مقاسات مطلوبة
                  </label>
                  <textarea
                    id="drawer-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="المقاسات، الكميات الخاصة، أو موعد التوريد المطلوب..."
                    className="w-full rounded-sm border border-white/[0.12] bg-[#13161B] px-3 py-2 text-sm text-[#F2F3F5] placeholder-[#6B7280] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#D4AF37] px-5 py-3 text-sm font-bold text-[#090A0C] transition-colors hover:bg-[#E5C158] disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {submitting ? 'جارٍ الإرسال...' : 'تأكيد وإرسال طلب السعر'}
                  </span>
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
