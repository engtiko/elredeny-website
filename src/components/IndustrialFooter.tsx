import { Download, Globe, Mail, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, usePreferences } from '../context/PreferencesContext';
import { COMPANY_INFO } from '../data/catalog';
import { PageId } from '../types';

interface IndustrialFooterProps {
  onNavigate: (page: PageId) => void;
}

export function IndustrialFooter({ onNavigate }: IndustrialFooterProps) {
  const { logoSrc, t } = usePreferences();

  return (
    <footer className="border-t border-[#fff0d7]/[0.08] bg-[#0a0703] py-12 pb-24 text-sm text-[#c8c0b4] sm:py-14 sm:pb-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
          {/* Brand & Summary */}
          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src={logoSrc}
                alt="El Redeny CNC"
                className="h-10 w-10 object-contain"
              />
              <div>
                <div className="font-display text-lg font-extrabold text-[#f5f4f7]">
                  {t(COMPANY_INFO.arabicName, 'El Redeny Company')}
                </div>
                <div className="font-mono text-[11px] tracking-widest text-[#e7bd64] uppercase">
                  {COMPANY_INFO.englishName}
                </div>
              </div>
            </div>

            <p className="max-w-md leading-relaxed">
              {t(
                'توريد ماكينات التفريز والخراطة CNC، مستلزمات الاسطمبات، عدد القطع والكربيد، خامات وأجهزة التلميع، سلك ومستهلكات EDM، أدوات القياس الدقيقة، وتنفيذ قطع الغيار بقسم التصنيع CNC.',
                'Supplying CNC milling & turning machines, mold accessories, carbide cutting tools, polishing systems, EDM wire, metrology tools, and custom CNC machining across Egypt.'
              )}
            </p>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={COMPANY_INFO.catalogPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ambrel-btn-sec h-10 px-4 text-xs"
              >
                <Download className="h-3.5 w-3.5 text-[#e7bd64]" />
                <span>{t('الكتالوج الرسمي PDF', 'Official Catalog PDF')}</span>
              </a>
              <a
                href={buildWhatsAppUrl(t('السلام عليكم شركة الرديني، أرغب في التواصل مع فريق المبيعات.', 'Hello El Redeny Company, I would like to contact sales.'))}
                target="_blank"
                rel="noopener noreferrer"
                className="ambrel-wa-pill h-10 px-4 text-xs"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                <MessageCircle className="h-3.5 w-3.5 text-[#e7bd64]" />
                <span>{t('واتساب', 'WhatsApp')}</span>
              </a>
            </div>
          </div>

          {/* Site Navigation */}
          <div className="space-y-3 md:col-span-3">
            <h4 className="font-display text-xs font-bold tracking-wider text-[#f5f4f7] uppercase">
              {t('أقسام الموقع', 'Site Navigation')}
            </h4>
            <ul className="grid grid-cols-2 gap-2.5 text-sm md:grid-cols-1">
              <li>
                <button type="button" onClick={() => onNavigate('home')} className="transition-colors hover:text-[#e7bd64]">
                  {t('الرئيسية', 'Home')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('cnc')} className="transition-colors hover:text-[#e7bd64]">
                  {t('معرض ماكينات CNC', 'CNC Showroom')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('sectors')} className="transition-colors hover:text-[#e7bd64]">
                  {t('القطاعات والكتالوج', 'Catalog & Sectors')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('about')} className="transition-colors hover:text-[#e7bd64]">
                  {t('من نحن والتواصل', 'About & Contact')}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Directory */}
          <div className="space-y-3 md:col-span-4">
            <h4 className="font-display text-xs font-bold tracking-wider text-[#f5f4f7] uppercase">
              {t('بيانات التواصل الرسمية', 'Official Contact')}
            </h4>
            <div className="space-y-2">
              {COMPANY_INFO.phones.map((phone, idx) => (
                <a
                  key={phone.display}
                  href={`tel:${phone.international}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#fff0d7]/[0.08] bg-[#151210] px-3.5 py-2.5 transition-colors hover:border-[#e7bd64]/40"
                >
                  <span className="text-xs text-[#c8c0b4]">
                    {t(
                      phone.label,
                      idx === 0 ? 'Sales Line' : idx === 1 ? 'CNC & Orders' : 'Direct Line'
                    )}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#f5f4f7] tabular-nums" dir="ltr">
                    <Phone className="h-3.5 w-3.5 text-[#e7bd64]" />
                    {phone.display}
                  </span>
                </a>
              ))}

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#fff0d7]/[0.08] bg-[#151210] px-3.5 py-2.5 transition-colors hover:border-[#e7bd64]/40"
              >
                <span className="text-xs text-[#c8c0b4]">{t('البريد الإلكتروني', 'Email')}</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#e7bd64]" dir="ltr">
                  <Mail className="h-3.5 w-3.5 text-[#e7bd64]" />
                  {COMPANY_INFO.email}
                </span>
              </a>

              <a
                href={COMPANY_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-[#fff0d7]/[0.08] bg-[#151210] px-3.5 py-2.5 transition-colors hover:border-[#e7bd64]/40"
              >
                <span className="text-xs text-[#c8c0b4]">{t('صفحة فيسبوك', 'Facebook')}</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#f5f4f7]" dir="ltr">
                  <Globe className="h-3.5 w-3.5 text-[#e7bd64]" />
                  elredeny.cnc.2025
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[#fff0d7]/[0.08] pt-6 text-xs text-[#6B7280] sm:flex-row">
          <div>
            © {new Date().getFullYear()} {t(COMPANY_INFO.arabicName, 'El Redeny Company')}. {t('جميع الحقوق محفوظة.', 'All rights reserved.')}
          </div>
          <div className="font-mono" dir="ltr">
            {COMPANY_INFO.email} · {COMPANY_INFO.website}
          </div>
        </div>
      </div>
    </footer>
  );
}
