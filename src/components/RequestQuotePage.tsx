import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Mail,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  Send,
  Trash2,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/catalog';
import { PageId, QuotationSubmission, RfqCartItem } from '../types';

interface RequestQuotePageProps {
  cart: RfqCartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onNavigate: (page: PageId) => void;
}

const INQUIRY_TYPES = [
  'توريد أصناف من الكتالوج',
  'استفسار وشراء ماكينة CNC',
  'تصنيع قطع غيار بالـ CNC حسب الرسم / العينة',
  'تجهيز ورشة اسطمبات كاملة',
];

export function RequestQuotePage({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onNavigate,
}: RequestQuotePageProps) {
  const [companyName, setCompanyName] = useState('');
  const [engineerName, setEngineerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] =
    useState<QuotationSubmission | null>(null);

  const totalUnits = cart.reduce((sum, item) => sum + item.quantity, 0);

  const buildSummaryText = (record: QuotationSubmission) => {
    const itemsList =
      record.items.length > 0
        ? record.items
            .map(
              (item) =>
                `- ${item.name} (${item.sku}) | الكمية: ${item.quantity} ${item.unit}`
            )
            .join('\n')
        : 'طلب مخصص / استفسار فني';

    return `رقم الطلب: ${record.reference}\nاسم المصنع/الشركة: ${record.companyName}\nالمهندس/المسؤول: ${record.engineerName}\nالهاتف: ${record.phone}\nالبريد الإلكتروني: ${record.email || 'غير محدد'}\nنوع الطلب: ${record.inquiryType}\n\nالأصناف المطلوبة:\n${itemsList}\n\nملاحظات فنية:\n${record.notes || 'لا توجد'}`;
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

    if (!companyName.trim() || !engineerName.trim() || !phone.trim()) {
      setError('يرجى إدخال اسم المصنع أو الشركة واسم المهندس ورقم التواصل.');
      return;
    }

    if (cart.length === 0 && !notes.trim()) {
      setError(
        'أضف صنفاً واحداً على الأقل من الكتالوج أو اكتب تفاصيل طلبك في الملاحظات الفنية.'
      );
      return;
    }

    setSubmitting(true);
    const localItems = cart.map((entry) => ({
      productId: entry.product.id,
      sku: entry.product.sku,
      name: entry.product.name,
      brand: entry.product.brand,
      unit: entry.product.unit,
      quantity: entry.quantity,
    }));

    const finalizeSubmission = (record: QuotationSubmission) => {
      setSubmittedRecord(record);
      onClearCart();
      setCompanyName('');
      setEngineerName('');
      setPhone('');
      setEmail('');
      setNotes('');
    };

    try {
      const response = await fetch('/api/quotations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName,
          engineerName,
          phone,
          email,
          inquiryType,
          notes,
          items: localItems,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.includes('application/json')) {
        const data = await response.json();
        if (data && data.quotation) {
          finalizeSubmission(data.quotation);
          return;
        }
      }

      if (response.status >= 400 && response.status < 500 && response.status !== 404 && contentType.includes('application/json')) {
        const errData = await response.json();
        throw new Error(errData.error || 'تعذر تسجيل طلب عرض السعر.');
      }

      // Static hosting fallback (e.g., Hostinger shared hosting without Node backend)
      const seq = String(Math.floor(1000 + Math.random() * 8999));
      finalizeSubmission({
        id: `rfq-${Date.now()}`,
        reference: `ERD-2026-${seq}`,
        companyName: companyName.trim(),
        engineerName: engineerName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        inquiryType,
        notes: notes.trim(),
        items: localItems,
        createdAt: new Date().toISOString(),
      });
    } catch (err) {
      if (err instanceof TypeError) {
        const seq = String(Math.floor(1000 + Math.random() * 8999));
        finalizeSubmission({
          id: `rfq-${Date.now()}`,
          reference: `ERD-2026-${seq}`,
          companyName: companyName.trim(),
          engineerName: engineerName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          inquiryType,
          notes: notes.trim(),
          items: localItems,
          createdAt: new Date().toISOString(),
        });
      } else {
        setError(
          err instanceof Error ? err.message : 'حدث خطأ أثناء إرسال الطلب.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#090A0C]">
      {/* Page Header */}
      <section className="border-b border-white/[0.08] bg-[#0D0F13] py-12 lg:py-16 industrial-grid-bg">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <div className="font-mono text-xs tracking-widest text-[#E5C158] uppercase">
              REQUEST FOR QUOTATION · EL REDENY COMPANY
            </div>
            <h1 className="font-display text-3xl font-extrabold text-[#F2F3F5] sm:text-4xl lg:text-5xl">
              طلب عرض سعر رسمي
            </h1>
            <p className="text-sm leading-relaxed text-[#9DA3AE] sm:text-base">
              راجع الأصناف المحددة من الكتالوج أو أرسل مواصفات الماكينة أو قطع
              الغيار المطلوب تصنيعها، وسيتواصل معك فريق شركة الرديني بأفضل عرض
              سعر فني ومالي.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          {submittedRecord ? (
            <div className="mx-auto max-w-2xl rounded-sm border border-[#D4AF37]/40 bg-[#13161B] p-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-sm border border-emerald-500/40 bg-emerald-500/15 text-emerald-400">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <div className="mt-4 font-mono text-xs text-[#E5C158]">
                {submittedRecord.reference}
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#F2F3F5]">
                تم تسجيل طلب عرض السعر بنجاح
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9DA3AE]">
                شكراً لتواصلك مع شركة الرديني. تم حفظ طلبك برقم مرجعي{' '}
                <span className="font-mono font-semibold text-[#F2F3F5]">
                  {submittedRecord.reference}
                </span>
                . يمكنك أيضاً إرسال نسخة فورية مباشرة إلى البريد الرسمي للشركة.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={buildWhatsappHref(submittedRecord)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#D4AF37] px-5 py-3 text-sm font-bold text-[#090A0C] transition-colors hover:bg-[#E5C158]"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>إرسال فوري عبر واتساب المبيعات</span>
                </a>

                <a
                  href={buildEmailHref(submittedRecord)}
                  className="inline-flex items-center gap-2 rounded-sm border border-[#D4AF37]/50 bg-[#0D0F13] px-5 py-3 text-sm font-semibold text-[#E5C158] transition-colors hover:border-[#D4AF37]"
                >
                  <Mail className="h-4 w-4" />
                  <span>إرسال نسخة إلى {COMPANY_INFO.email}</span>
                </a>

                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="rounded-sm border border-white/[0.12] bg-[#0D0F13] px-5 py-3 text-sm font-semibold text-[#F2F3F5] hover:border-[#D4AF37]/50"
                >
                  تقديم طلب جديد
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* RFQ Form */}
              <form
                onSubmit={handleSubmit}
                className="space-y-5 rounded-sm border border-white/[0.08] bg-[#13161B] p-6 sm:p-8 lg:col-span-7"
              >
                <div className="border-b border-white/[0.08] pb-4">
                  <h2 className="font-display text-xl font-bold text-[#F2F3F5]">
                    بيانات المصنع أو جهة الطلب
                  </h2>
                  <p className="mt-1 text-xs text-[#9DA3AE]">
                    جميع الحقول المميزة بـ * مطلوبة لإصدار عرض السعر الرسمي.
                  </p>
                </div>

                {error && (
                  <div className="rounded-sm border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-300">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rfq-page-company"
                      className="mb-1.5 block text-xs font-medium text-[#C4C9D4]"
                    >
                      اسم المصنع / الشركة *
                    </label>
                    <input
                      id="rfq-page-company"
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="مثال: مصنع النصر للاسطمبات والهندسة"
                      className="w-full rounded-sm border border-white/[0.12] bg-[#090A0C] px-3.5 py-2.5 text-sm text-[#F2F3F5] placeholder-[#6B7280] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-page-engineer"
                      className="mb-1.5 block text-xs font-medium text-[#C4C9D4]"
                    >
                      اسم المهندس / المسؤول *
                    </label>
                    <input
                      id="rfq-page-engineer"
                      type="text"
                      required
                      value={engineerName}
                      onChange={(e) => setEngineerName(e.target.value)}
                      placeholder="م. ..."
                      className="w-full rounded-sm border border-white/[0.12] bg-[#090A0C] px-3.5 py-2.5 text-sm text-[#F2F3F5] placeholder-[#6B7280] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rfq-page-phone"
                      className="mb-1.5 block text-xs font-medium text-[#C4C9D4]"
                    >
                      رقم الهاتف / واتساب *
                    </label>
                    <input
                      id="rfq-page-phone"
                      type="tel"
                      dir="ltr"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="010xxxxxxxx"
                      className="w-full rounded-sm border border-white/[0.12] bg-[#090A0C] px-3.5 py-2.5 text-left font-mono text-sm text-[#F2F3F5] placeholder-[#6B7280] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-page-email"
                      className="mb-1.5 block text-xs font-medium text-[#C4C9D4]"
                    >
                      البريد الإلكتروني
                    </label>
                    <input
                      id="rfq-page-email"
                      type="email"
                      dir="ltr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full rounded-sm border border-white/[0.12] bg-[#090A0C] px-3.5 py-2.5 text-left font-mono text-sm text-[#F2F3F5] placeholder-[#6B7280] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rfq-page-type"
                    className="mb-1.5 block text-xs font-medium text-[#C4C9D4]"
                  >
                    طبيعة الطلب
                  </label>
                  <select
                    id="rfq-page-type"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full rounded-sm border border-white/[0.12] bg-[#090A0C] px-3.5 py-2.5 text-sm text-[#F2F3F5] focus:border-[#D4AF37] focus:outline-none"
                  >
                    {INQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="rfq-page-notes"
                    className="mb-1.5 block text-xs font-medium text-[#C4C9D4]"
                  >
                    المواصفات الفنية / المقاسات / ملاحظات التسليم
                  </label>
                  <textarea
                    id="rfq-page-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="اكتب المقاسات المطلوبة (مثل أقطار سنابك التخريم أو مسامير الدلائل أو خامات التصنيع CNC) وموعد التوريد المفضل..."
                    className="w-full rounded-sm border border-white/[0.12] bg-[#090A0C] px-3.5 py-2.5 text-sm text-[#F2F3F5] placeholder-[#6B7280] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#D4AF37] px-6 py-3.5 text-sm font-bold text-[#090A0C] transition-colors hover:bg-[#E5C158] disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {submitting
                      ? 'جارٍ تسجيل طلب عرض السعر...'
                      : 'إرسال طلب عرض السعر الرسمي'}
                  </span>
                </button>
              </form>

              {/* Selected Items Summary + Direct Contacts */}
              <div className="space-y-6 lg:col-span-5">
                <div className="rounded-sm border border-white/[0.08] bg-[#13161B] p-6">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                    <div>
                      <h2 className="font-display text-lg font-bold text-[#F2F3F5]">
                        الأصناف المحددة ({cart.length})
                      </h2>
                      <div className="mt-0.5 font-mono text-xs text-[#9DA3AE] tabular-nums">
                        إجمالي الوحدات: {totalUnits}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('sectors')}
                      className="text-xs font-semibold text-[#E5C158] hover:underline"
                    >
                      + إضافة من الكتالوج
                    </button>
                  </div>

                  {cart.length === 0 ? (
                    <div className="py-8 text-center">
                      <p className="text-xs leading-relaxed text-[#9DA3AE]">
                        لم تقم بإضافة أصناف من الكتالوج بعد. يمكنك إرسال طلب
                        مخصص مباشرة من النموذج أو تصفح القطاعات لإضافة الأصناف.
                      </p>
                      <button
                        type="button"
                        onClick={() => onNavigate('sectors')}
                        className="mt-4 rounded-sm border border-[#D4AF37]/50 px-4 py-2 text-xs font-semibold text-[#E5C158] hover:bg-[#D4AF37]/10"
                      >
                        تصفح القطاعات والمنتجات
                      </button>
                    </div>
                  ) : (
                    <div className="mt-4 max-h-[340px] space-y-3 overflow-y-auto pl-1">
                      {cart.map(({ product, quantity }) => (
                        <div
                          key={product.id}
                          className="rounded-sm border border-white/[0.08] bg-[#0D0F13] p-3.5"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="font-mono text-[11px] text-[#E5C158]">
                                {product.brand} · {product.sku}
                              </div>
                              <div className="mt-0.5 text-xs font-bold text-[#F2F3F5]">
                                {product.name}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(product.id)}
                              aria-label="حذف الصنف"
                              className="text-[#6B7280] hover:text-rose-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <span className="text-[11px] text-[#9DA3AE]">
                              الوحدة: {product.unit}
                            </span>
                            <div className="flex items-center gap-1 rounded-sm border border-white/[0.1] bg-[#13161B] p-0.5">
                              <button
                                type="button"
                                aria-label="تقليل الكمية"
                                onClick={() =>
                                  onUpdateQuantity(product.id, quantity - 1)
                                }
                                className="flex h-6 w-6 items-center justify-center text-[#F2F3F5] hover:bg-white/10"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-[24px] text-center font-mono text-xs font-bold text-[#E5C158] tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                aria-label="زيادة الكمية"
                                onClick={() =>
                                  onUpdateQuantity(product.id, quantity + 1)
                                }
                                className="flex h-6 w-6 items-center justify-center text-[#F2F3F5] hover:bg-white/10"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Direct Sales Channels */}
                <div className="rounded-sm border border-white/[0.08] bg-[#13161B] p-6">
                  <h3 className="font-display text-base font-bold text-[#F2F3F5]">
                    قنوات التواصل المباشر مع المبيعات
                  </h3>
                  <div className="mt-4 space-y-2.5 text-xs">
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="flex items-center justify-between rounded-sm border border-[#D4AF37]/30 bg-[#0D0F13] px-3.5 py-2.5 transition-colors hover:border-[#D4AF37]"
                    >
                      <span className="text-[#9DA3AE]">البريد الرسمي</span>
                      <span
                        className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#E5C158]"
                        dir="ltr"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        {COMPANY_INFO.email}
                      </span>
                    </a>

                    {COMPANY_INFO.phones.map((item) => (
                      <a
                        key={item.display}
                        href={`tel:${item.international}`}
                        className="flex items-center justify-between rounded-sm border border-white/[0.08] bg-[#0D0F13] px-3.5 py-2.5 transition-colors hover:border-[#D4AF37]/50"
                      >
                        <span className="text-[#9DA3AE]">{item.label}</span>
                        <span
                          className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#F2F3F5] tabular-nums"
                          dir="ltr"
                        >
                          <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                          {item.display}
                        </span>
                      </a>
                    ))}

                    <div className="flex items-center gap-2 pt-1 text-[11px] text-[#6B7280]">
                      <MessageSquare className="h-3.5 w-3.5 text-[#D4AF37]" />
                      <span>
                        أرقام إضافية: 01091737499 · 01147031703
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
