import { FormEvent, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  Globe,
  Mail,
  Maximize2,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { buildWhatsAppUrl, usePreferences } from '../context/PreferencesContext';
import {
  CATALOG_IMAGES,
  COMPANY_INFO,
  GLOBAL_BRANDS,
  MANUFACTURING_GALLERY,
  MANUFACTURING_MATERIALS,
} from '../data/catalog';
import { PageId } from '../types';
import { ClientsSection } from './ClientsSection';
import { ImageLightbox } from './ImageLightbox';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate: _onNavigate }: AboutPageProps) {
  const { isEn, t } = usePreferences();
  const ArrowIcon = isEn ? ArrowRight : ArrowLeft;
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
  } | null>(null);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');

  const scrollToForm = () => {
    document
      .getElementById('direct-contact-form')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !details.trim()) return;
    const msg = isEn
      ? `Hello El Redeny Company,\nName: ${name.trim()}\n${company.trim() ? `Company: ${company.trim()}\n` : ''}Phone: ${phone.trim()}\nRequest: ${details.trim()}`
      : `السلام عليكم شركة الرديني،\nالاسم: ${name.trim()}\n${company.trim() ? `الشركة / المصنع: ${company.trim()}\n` : ''}الهاتف: ${phone.trim()}\nالتفاصيل: ${details.trim()}`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-[#0e0904]">
      {/* Company Profile Header */}
      <section className="border-b border-[#fff0d7]/[0.08] bg-[#120d08] py-14 lg:py-20 industrial-grid-bg">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <div className="ambrel-eyebrow">
                <span className="ambrel-eyebrow-ring" aria-hidden="true" />
                <span className="font-mono text-[#e7bd64]">
                  ABOUT EL REDENY COMPANY · WWW.ELREDENY.COM
                </span>
              </div>
              <h1 className="font-display text-3xl font-extrabold leading-tight text-[#f5f4f7] sm:text-4xl lg:text-5xl">
                {t(
                  'شركة الرديني — شريكك الصناعي المتكامل في ماكينات CNC والتصنيع الدقيق',
                  'El Redeny Company — Your Complete Industrial Partner in CNC & Precision Machining'
                )}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[#c8c0b4]">
                {t(
                  'تقدم شركة الرديني (EL REDENY COMPANY) منظومة توريد وهندسة متكاملة تخدم مصانع الاسطمبات والورش الصناعية وخطوط الإنتاج، بدءاً من ماكينات التفريز والخراطة CNC، مروراً بمستلزمات الاسطمبات وعدد القطع والكربيد وخامات التلميع وسلك EDM وأدوات القياس الدقيقة، وصولاً إلى قسم التصنيع الدقيق لتنفيذ قطع الغيار حسب المواصفة.',
                  'El Redeny Company supplies an integrated engineering ecosystem for mold factories, workshops, and production lines — spanning CNC milling and turning machines, mold supplies, carbide tooling, polishing systems, EDM wire, metrology instruments, and custom CNC spare parts manufacturing.'
                )}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="ambrel-btn-pri"
                >
                  <span>{t('تواصل واطلب عرض سعر', 'Contact & Request Quote')}</span>
                  <span className="ambrel-btn-orb" aria-hidden="true">
                    <ArrowIcon className="h-4 w-4" />
                  </span>
                </button>
                <a
                  href={COMPANY_INFO.catalogPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ambrel-btn-sec"
                >
                  <Download className="h-4 w-4 text-[#e7bd64]" />
                  <span>{t('استعراض الكتالوج الرسمي PDF', 'Official Catalog PDF')}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#fff0d7]/[0.1] bg-[#151210]">
                <div className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#120d08] p-2">
                  <img
                    src={CATALOG_IMAGES.ycmCv102a}
                    alt={t('شركة الرديني لتوريد ماكينات CNC وقسم التصنيع الدقيق', 'El Redeny CNC machines & precision manufacturing')}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="grid grid-cols-3 divide-x divide-x-reverse divide-[#fff0d7]/[0.08] border-t border-[#fff0d7]/[0.08] p-4 text-center">
                  <div>
                    <div className="font-mono text-xl font-bold text-[#e7bd64] tabular-nums">
                      08
                    </div>
                    <div className="mt-1 text-[11px] text-[#c8c0b4]">
                      {t('قطاعات توريد وتصنيع', 'Industrial Sectors')}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-xl font-bold text-[#f5f4f7] tabular-nums">
                      +12
                    </div>
                    <div className="mt-1 text-[11px] text-[#c8c0b4]">
                      {t('ماركة عالمية معتمدة', 'Global Brands')}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-xl font-bold text-[#e7bd64] tabular-nums">
                      0.0004&quot;
                    </div>
                    <div className="mt-1 text-[11px] text-[#c8c0b4]">
                      {t('دقة تصنيع الأقطار', 'Machining Precision')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing Department Spotlight + Real Gallery */}
      <section className="border-b border-[#fff0d7]/[0.08] bg-[#0e0904] py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <div className="font-mono text-xs tracking-widest text-[#e7bd64] uppercase">
                MANUFACTURING DEPARTMENT · CNC PRECISION PARTS
              </div>
              <h2 className="font-display text-3xl font-extrabold text-[#f5f4f7]">
                قسم التصنيع الدقيق بالـ CNC
              </h2>
              <p className="text-sm leading-relaxed text-[#c8c0b4] sm:text-base">
                إلى جانب نشاط التوريد، تضم شركة الرديني قسماً متخصصاً لتنفيذ
                وتصنيع كافة قطع الغيار الهندسية باستخدام ماكينات CNC حديثة
                بأقطار دقيقة تتراوح من{' '}
                <span
                  className="font-mono font-semibold text-[#e7bd64]"
                  dir="ltr"
                >
                  0.0004&quot;
                </span>{' '}
                إلى{' '}
                <span
                  className="font-mono font-semibold text-[#e7bd64]"
                  dir="ltr"
                >
                  1.25&quot;
                </span>{' '}
                بدقة تشغيل فائقة وجودة سطح حتى 4 ميكرو RA أو RMS، مع استقبال
                رسومات STEP / DWG / Inventor / SolidWorks أو التصنيع من عينة.
              </p>

              <div className="space-y-3 border-t border-[#fff0d7]/[0.08] pt-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e7bd64]" />
                  <p className="text-sm text-[#C4C9D4]">
                    تشغيل السبائك الصعبة والمقاومة للحرارة والتآكل مثل{' '}
                    <span className="font-mono text-[#f5f4f7]">
                      Inconel, Hastelloy, Duplex
                    </span>{' '}
                    إلى جانب الصلب والاستانلس والألومنيوم والنحاس.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e7bd64]" />
                  <p className="text-sm text-[#C4C9D4]">
                    توريد <strong className="text-[#f5f4f7]">نحاس بريليوم</strong>{' '}
                    عالي الجودة لتحسين كفاءة التبريد في اسطمبات الحقن.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e7bd64]" />
                  <p className="text-sm text-[#C4C9D4]">
                    توريد <strong className="text-[#f5f4f7]">حجر ألماظ</strong>{' '}
                    لتجليخ وصقل الفولاذ وقوالب الكربيد وسكاكين الخراطة.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl border border-[#fff0d7]/[0.08] bg-[#151210] p-6">
                <div className="mb-4 flex items-center justify-between border-b border-[#fff0d7]/[0.08] pb-3">
                  <h3 className="font-display text-base font-bold text-[#f5f4f7]">
                    الخامات التي يتم تشغيلها في قسم التصنيع
                  </h3>
                  <span className="font-mono text-xs text-[#e7bd64]" dir="ltr">
                    Ø 0.0004&quot; – 1.25&quot;
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {MANUFACTURING_MATERIALS.map((mat) => (
                    <div
                      key={mat.name}
                      className="flex items-center justify-between rounded-xl border border-[#fff0d7]/[0.06] bg-[#120d08] px-4 py-3"
                    >
                      <span className="text-sm font-medium text-[#f5f4f7]">
                        {mat.arabic}
                      </span>
                      <span
                        className="font-mono text-xs text-[#e7bd64]"
                        dir="ltr"
                      >
                        {mat.name}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#fff0d7]/[0.08] pt-4">
                  <span className="text-xs text-[#c8c0b4]">
                    لديك رسم هندسي أو عينة تريد تصنيعها بالـ CNC؟
                  </span>
                  <button
                    type="button"
                    onClick={scrollToForm}
                    className="shrink-0 rounded-xl bg-[#e7bd64] px-4 py-2 text-xs font-bold text-[#0e0904] transition-colors hover:bg-[#e7bd64]"
                  >
                    {t('أرسل طلب التصنيع', 'Send Machining Inquiry')}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Real Catalog Manufacturing Gallery */}
          <div className="mt-12">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h3 className="font-display text-xl font-bold text-[#f5f4f7]">
                نماذج حقيقية من قسم التصنيع وخامات الكتالوج
              </h3>
              <span className="text-xs text-[#c8c0b4]">
                اضغط على أي صورة للتكبير
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {MANUFACTURING_GALLERY.map((item) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setLightboxImage(item)}
                  className="group overflow-hidden rounded-xl border border-[#fff0d7]/[0.08] bg-[#151210] text-right transition-colors hover:border-[#e7bd64]/50"
                >
                  <div className="relative flex aspect-[4/3] items-center justify-center bg-[#120d08] p-2">
                    <img
                      src={item.src}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 left-3 flex h-7 w-7 items-center justify-center rounded-xl border border-[#fff0d7]/[0.14] bg-[#0e0904]/80 text-[#e7bd64]">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="border-t border-[#fff0d7]/[0.08] px-4 py-3 text-xs font-semibold text-[#f5f4f7]">
                    {item.title}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Global Brands & Official Contact Directory */}
      <section className="bg-[#120d08] py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Brands List */}
            <div className="space-y-5 lg:col-span-7">
              <div className="space-y-1.5">
                <div className="font-mono text-xs tracking-widest text-[#e7bd64] uppercase">
                  GLOBAL BRANDS IN OUR CATALOG
                </div>
                <h2 className="font-display text-2xl font-extrabold text-[#f5f4f7]">
                  الماركات العالمية التي نوفرها للمصانع
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {GLOBAL_BRANDS.map((brand) => (
                  <div
                    key={brand.name}
                    className="rounded-xl border border-[#fff0d7]/[0.08] bg-[#151210] p-4"
                  >
                    <div className="font-mono text-sm font-bold tracking-wider text-[#e7bd64]">
                      {brand.name}
                    </div>
                    <div className="mt-1 text-xs text-[#c8c0b4]">
                      {brand.specialty}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Official Contact Directory */}
            <div className="lg:col-span-5">
              <div className="h-full rounded-xl border border-[#e7bd64]/30 bg-[#151210] p-6">
                <div className="font-mono text-xs tracking-widest text-[#e7bd64] uppercase">
                  CONTACT EL REDENY COMPANY
                </div>
                <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#f5f4f7]">
                  بيانات التواصل المباشر
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#c8c0b4]">
                  تواصل مباشرة مع فريق المبيعات والدعم الفني لشركة الرديني عبر
                  الهاتف أو البريد الإلكتروني الرسمي.
                </p>

                <div className="mt-6 space-y-3">
                  {[...COMPANY_INFO.phones, ...COMPANY_INFO.secondaryPhones].map(
                    (phone) => (
                      <a
                        key={phone.display}
                        href={`tel:${phone.international}`}
                        className="flex items-center justify-between rounded-xl border border-[#fff0d7]/[0.08] bg-[#120d08] px-4 py-3 transition-colors hover:border-[#e7bd64]/50"
                      >
                        <span className="text-xs text-[#c8c0b4]">
                          {phone.label}
                        </span>
                        <span
                          className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-[#f5f4f7] tabular-nums"
                          dir="ltr"
                        >
                          <Phone className="h-4 w-4 text-[#e7bd64]" />
                          {phone.display}
                        </span>
                      </a>
                    )
                  )}

                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="flex items-center justify-between rounded-xl border border-[#e7bd64]/30 bg-[#120d08] px-4 py-3 transition-colors hover:border-[#e7bd64]"
                  >
                    <span className="text-xs text-[#c8c0b4]">
                      البريد الإلكتروني الرسمي
                    </span>
                    <span
                      className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-[#e7bd64]"
                      dir="ltr"
                    >
                      <Mail className="h-4 w-4 text-[#e7bd64]" />
                      {COMPANY_INFO.email}
                    </span>
                  </a>

                  <a
                    href={COMPANY_INFO.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[#fff0d7]/[0.08] bg-[#120d08] px-4 py-3 transition-colors hover:border-[#e7bd64]/50"
                  >
                    <span className="text-xs text-[#c8c0b4]">
                      الموقع الإلكتروني
                    </span>
                    <span
                      className="inline-flex items-center gap-2 font-mono text-sm text-[#f5f4f7]"
                      dir="ltr"
                    >
                      <Globe className="h-4 w-4 text-[#e7bd64]" />
                      {COMPANY_INFO.website}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct WhatsApp Inquiry Form (No Backend / No Cart) */}
      <ClientsSection />

      <section
        id="direct-contact-form"
        className="scroll-mt-20 border-t border-[#fff0d7]/[0.08] bg-[#120d08] py-12 lg:py-16"
      >
        <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-[#fff0d7]/[0.1] bg-[#151210] p-6 sm:p-8">
            <div className="mb-6 space-y-1.5">
              <div className="font-mono text-xs tracking-widest text-[#e7bd64] uppercase">
                DIRECT WHATSAPP INQUIRY
              </div>
              <h2 className="font-display text-2xl font-extrabold text-[#f5f4f7]">
                {t('أرسل طلب عرض سعر مباشر عبر واتساب', 'Send a Direct Quotation Request on WhatsApp')}
              </h2>
              <p className="text-sm text-[#c8c0b4]">
                {t(
                  'املأ البيانات التالية وسيُفتح واتساب برسالتك جاهزة للإرسال مباشرة إلى فريق المبيعات — بدون تسجيل أو سلة تسعير.',
                  'Fill in the details below and WhatsApp will open pre-filled to send directly to our sales team.'
                )}
              </p>
            </div>
            <form onSubmit={handleInquirySubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t('الاسم *', 'Your name *')}
                  className="w-full rounded-xl border border-[#fff0d7]/[0.12] bg-[#120d08] px-4 py-2.5 text-sm text-[#f5f4f7] placeholder-[#6B7280] focus:border-[#e7bd64] focus:outline-none"
                />
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={t('اسم المصنع / الشركة (اختياري)', 'Company / Factory (optional)')}
                  className="w-full rounded-xl border border-[#fff0d7]/[0.12] bg-[#120d08] px-4 py-2.5 text-sm text-[#f5f4f7] placeholder-[#6B7280] focus:border-[#e7bd64] focus:outline-none"
                />
              </div>
              <input
                type="tel"
                required
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t('رقم الهاتف * (010XXXXXXXX)', 'Phone number * (010XXXXXXXX)')}
                className="w-full rounded-xl border border-[#fff0d7]/[0.12] bg-[#120d08] px-4 py-2.5 text-sm text-[#f5f4f7] placeholder-[#6B7280] focus:border-[#e7bd64] focus:outline-none"
              />
              <textarea
                rows={4}
                required
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder={t('اكتب الأصناف المطلوبة أو الكود أو تفاصيل قطعة التصنيع...', 'List required items, SKUs, or custom machining specs...')}
                className="w-full rounded-xl border border-[#fff0d7]/[0.12] bg-[#120d08] px-4 py-2.5 text-sm text-[#f5f4f7] placeholder-[#6B7280] focus:border-[#e7bd64] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1a1510] border border-[#e7bd64]/45 text-[#f7e6c4] px-6 py-3 text-sm font-bold text-white transition-colors hover:border-[#e7bd64] hover:bg-[#2a2117] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t('إرسال الطلب عبر واتساب', 'Send via WhatsApp')}</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      <ImageLightbox
        src={lightboxImage?.src ?? null}
        title={lightboxImage?.title ?? ''}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
}
