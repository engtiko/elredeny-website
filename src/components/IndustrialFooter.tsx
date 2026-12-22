import { Download, Globe, Mail, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/catalog';
import { PageId } from '../types';

interface IndustrialFooterProps {
  onNavigate: (page: PageId) => void;
  onOpenCart: () => void;
}

export function IndustrialFooter({
  onNavigate,
  onOpenCart,
}: IndustrialFooterProps) {
  return (
    <footer className="border-t border-white/[0.08] bg-[#07080A] py-14 text-sm text-[#9DA3AE]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Company Brand & Summary */}
          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#D4AF37]/50 bg-[#13161B] text-[#E5C158]">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M12 2.5L20.5 7.5V16.5L12 21.5L3.5 16.5V7.5L12 2.5Z"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  />
                  <path
                    d="M12 7.5L16 10V14L12 16.5L8 14V10L12 7.5Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <div>
                <div className="font-display text-lg font-extrabold text-[#F2F3F5]">
                  {COMPANY_INFO.arabicName}
                </div>
                <div className="font-mono text-[11px] tracking-widest text-[#E5C158] uppercase">
                  {COMPANY_INFO.englishName}
                </div>
              </div>
            </div>

            <p className="max-w-md leading-relaxed">
              توريد ماكينات التفريز والخراطة CNC، مستلزمات الاسطمبات، عدد القطع
              والكربيد، خامات وأجهزة التلميع، سلك ومستهلكات EDM، أدوات القياس
              الدقيقة، وتنفيذ قطع الغيار بقسم التصنيع CNC.
            </p>

            <div>
              <a
                href={COMPANY_INFO.catalogPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-[#D4AF37]/40 bg-[#13161B] px-4 py-2 text-xs font-semibold text-[#E5C158] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/10"
              >
                <Download className="h-3.5 w-3.5" />
                <span>تحميل الكتالوج الرسمي لشركة الرديني (PDF)</span>
              </a>
            </div>
          </div>

          {/* Site Navigation */}
          <div className="space-y-3 md:col-span-3">
            <h4 className="font-display text-xs font-bold tracking-wider text-[#F2F3F5] uppercase">
              أقسام الموقع
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="transition-colors hover:text-[#E5C158]"
                >
                  الرئيسية
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('cnc')}
                  className="transition-colors hover:text-[#E5C158]"
                >
                  معرض ماكينات CNC
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('sectors')}
                  className="transition-colors hover:text-[#E5C158]"
                >
                  القطاعات والكتالوج الكامل
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="transition-colors hover:text-[#E5C158]"
                >
                  من نحن وقسم التصنيع
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('rfq')}
                  className="transition-colors hover:text-[#E5C158]"
                >
                  طلب عرض سعر
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="transition-colors hover:text-[#E5C158]"
                >
                  فتح سلة التسعير السريعة
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Directory */}
          <div className="space-y-3 md:col-span-4">
            <h4 className="font-display text-xs font-bold tracking-wider text-[#F2F3F5] uppercase">
              بيانات التواصل الرسمية
            </h4>
            <div className="space-y-2.5">
              {COMPANY_INFO.phones.map((phone) => (
                <a
                  key={phone.display}
                  href={`tel:${phone.international}`}
                  className="flex items-center justify-between gap-3 rounded-sm border border-white/[0.06] bg-[#101318] px-3.5 py-2 transition-colors hover:border-[#D4AF37]/40"
                >
                  <span className="text-xs text-[#9DA3AE]">{phone.label}</span>
                  <span
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#F2F3F5] tabular-nums"
                    dir="ltr"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                    {phone.display}
                  </span>
                </a>
              ))}

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center justify-between gap-3 rounded-sm border border-white/[0.06] bg-[#101318] px-3.5 py-2 transition-colors hover:border-[#D4AF37]/40"
              >
                <span className="text-xs text-[#9DA3AE]">البريد الإلكتروني</span>
                <span
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#E5C158]"
                  dir="ltr"
                >
                  <Mail className="h-3.5 w-3.5 text-[#D4AF37]" />
                  {COMPANY_INFO.email}
                </span>
              </a>

              <a
                href={COMPANY_INFO.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-sm border border-white/[0.06] bg-[#101318] px-3.5 py-2 transition-colors hover:border-[#D4AF37]/40"
              >
                <span className="text-xs text-[#9DA3AE]">الموقع الرسمي</span>
                <span
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F2F3F5]"
                  dir="ltr"
                >
                  <Globe className="h-3.5 w-3.5 text-[#D4AF37]" />
                  {COMPANY_INFO.website}
                </span>
              </a>

              <div className="pt-1 text-xs text-[#6B7280]">
                أرقام إضافية لقسم عدد القطع:{' '}
                <span className="font-mono text-[#9DA3AE]" dir="ltr">
                  {COMPANY_INFO.secondaryPhones.map((p) => p.display).join(' · ')}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-[#6B7280] sm:flex-row">
          <div>
            © {new Date().getFullYear()} {COMPANY_INFO.arabicName} (
            {COMPANY_INFO.englishName}). جميع الحقوق محفوظة.
          </div>
          <div className="font-mono">
            {COMPANY_INFO.email} · {COMPANY_INFO.website}
          </div>
        </div>
      </div>
    </footer>
  );
}
