import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { AboutPage } from './components/AboutPage';
import { BrandMarquee } from './components/BrandMarquee';
import { ClientsSection } from './components/ClientsSection';
import { CncShowroomPage } from './components/CncShowroomPage';
import { DivisionsBento } from './components/DivisionsBento';
import { IndustrialFooter } from './components/IndustrialFooter';
import { InteractiveHero } from './components/InteractiveHero';
import { ProductCatalog } from './components/ProductCatalog';
import { TopBar } from './components/TopBar';
import { buildWhatsAppUrl, usePreferences } from './context/PreferencesContext';
import {
  COMPANY_INFO,
  MANUFACTURING_MATERIALS,
} from './data/catalog';
import { DivisionId, PageId } from './types';

function readInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'cnc' || hash === 'sectors' || hash === 'about') return hash;
  return 'home';
}

export default function App() {
  const { isEn, t } = usePreferences();
  const [activePage, setActivePage] = useState<PageId>(readInitialPage);
  const [activeDivision, setActiveDivision] = useState<DivisionId | 'all'>('all');
  const pendingScrollTargetRef = useRef<string | null>(null);

  const navigate = (page: PageId) => {
    setActivePage(page);
    const nextHash = page === 'home' ? '' : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash || window.location.pathname);
    }
  };

  useEffect(() => {
    const targetId = pendingScrollTargetRef.current;
    if (targetId) {
      pendingScrollTargetRef.current = null;
      window.requestAnimationFrame(() => {
        document
          .getElementById(targetId)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage]);

  const handleSelectDivisionFromBento = (division: DivisionId) => {
    if (division === 'cnc') {
      navigate('cnc');
      return;
    }
    setActiveDivision(division);
    pendingScrollTargetRef.current = 'catalog';
    navigate('sectors');
  };

  const ArrowIcon = isEn ? ArrowRight : ArrowLeft;

  return (
    <div className="min-h-screen bg-[#0e0904] text-[#f5f4f7]">
      <TopBar activePage={activePage} onNavigate={navigate} />

      <main>
        {activePage === 'home' && (
          <>
            <InteractiveHero onNavigate={navigate} />
            <BrandMarquee />
            <DivisionsBento onSelectDivision={handleSelectDivisionFromBento} />
            <ClientsSection />

            {/* Manufacturing & About Teaser Section */}
            <section className="border-b border-[#fff0d7]/[0.08] bg-[#120d08] py-12 sm:py-16">
              <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-6">
                    <div className="font-mono text-xs tracking-widest text-[#e7bd64] uppercase">
                      MANUFACTURING DEPARTMENT · EL REDENY COMPANY
                    </div>
                    <h2 className="font-display text-2xl font-extrabold text-[#f5f4f7] sm:text-3xl">
                      {t(
                        'قسم التصنيع الدقيق بالـ CNC حسب المواصفة',
                        'Custom CNC Machining Department'
                      )}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#c8c0b4] sm:text-base">
                      {t(
                        'نصنّع كافة قطع الغيار الهندسية بأقطار تبدأ من 0.0004" وحتى 1.25" من أصعب السبائك الصناعية، مع توريد نحاس البريليوم للاسطمبات وأحجار الألماظ لتجليخ الكربيد.',
                        'We machine precision spare parts from 0.0004" to 1.25" across industrial alloys, plus beryllium copper for molds and diamond wheels for carbide grinding.'
                      )}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => navigate('about')}
                        className="ambrel-btn-sec h-10 px-5 text-xs"
                      >
                        <span>{t('اعرف المزيد وتواصل معنا', 'About & Contact')}</span>
                        <ArrowIcon className="h-3.5 w-3.5" />
                      </button>
                      <a
                        href={buildWhatsAppUrl(t('السلام عليكم شركة الرديني، أرغب في تسعير تصنيع قطعة CNC.', 'Hello El Redeny Company, I would like a quote for custom CNC machining.'))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ambrel-wa-pill h-10 px-5 text-xs"
                      >
                        <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                        <MessageCircle className="h-3.5 w-3.5 text-[#e7bd64]" />
                        <span>{t('أرسل رسمك واتساب', 'Send Drawing on WhatsApp')}</span>
                      </a>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3 lg:col-span-6">
                    {MANUFACTURING_MATERIALS.map((mat) => (
                      <div
                        key={mat.name}
                        className="rounded-2xl border border-[#fff0d7]/[0.08] bg-[#151210] p-3.5 transition-colors hover:border-[#e7bd64]/35"
                      >
                        <div
                          className="font-mono text-xs font-semibold text-[#e7bd64]"
                          dir="ltr"
                        >
                          {mat.name}
                        </div>
                        <div className="mt-1 text-xs text-[#c8c0b4]">
                          {isEn ? mat.name : mat.arabic}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Quick Direct B2B Contact Strip */}
            <section className="bg-[#0e0904] py-10 sm:py-14">
              <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#e7bd64]/28 bg-[#151210] p-6 sm:p-8 lg:flex-row lg:items-center">
                  <div className="space-y-2 lg:max-w-md">
                    <div className="ambrel-eyebrow">
                      <span className="ambrel-eyebrow-ring" aria-hidden="true" />
                      <span className="font-mono text-[#e7bd64]">
                        DIRECT B2B QUOTATION DESK
                      </span>
                    </div>
                    <h2 className="font-display text-xl font-extrabold text-[#f5f4f7] sm:text-2xl">
                      {t('جاهز لتسعير احتياجات مصنعك؟', 'Ready to quote your factory order?')}
                    </h2>
                    <p className="text-sm text-[#c8c0b4]">
                      {t(
                        'تواصل مباشرة مع فريق المبيعات عبر واتساب أو البريد الرسمي أو الهاتف للحصول على عرض سعر سريع.',
                        'Reach our sales desk directly on WhatsApp, email, or phone for a fast quotation.'
                      )}
                    </p>
                  </div>

                  <div className="grid w-full grid-cols-1 gap-2.5 sm:grid-cols-3 lg:w-auto">
                    <a
                      href={buildWhatsAppUrl(t('السلام عليكم شركة الرديني، أرغب في طلب عرض سعر.', 'Hello El Redeny Company, I would like a quotation.'))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ambrel-wa-pill h-11 px-5 text-xs sm:text-sm"
                    >
                      <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                      <MessageCircle className="h-4 w-4 text-[#e7bd64]" />
                      <span>{t('واتساب المبيعات', 'WhatsApp Quote')}</span>
                    </a>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="ambrel-btn-sec h-11 px-4 font-mono text-xs text-[#e7bd64]"
                      dir="ltr"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#e7bd64]" />
                      <span className="truncate">{COMPANY_INFO.email}</span>
                    </a>
                    <a
                      href={`tel:${COMPANY_INFO.phones[0].international}`}
                      className="ambrel-btn-sec h-11 px-4 font-mono text-xs"
                      dir="ltr"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[#e7bd64]" />
                      <span>{COMPANY_INFO.phones[0].display}</span>
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {activePage === 'cnc' && (
          <>
            <CncShowroomPage onNavigate={navigate} />
            <BrandMarquee />
          </>
        )}

        {activePage === 'sectors' && (
          <>
            <DivisionsBento
              asH1
              onSelectDivision={(div) => {
                setActiveDivision(div);
                document
                  .getElementById('catalog')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              title={t('القطاعات الصناعية في شركة الرديني', 'Industrial Sectors at El Redeny')}
              subtitle={t(
                'اختر أي قطاع لعرض أصنافه ومواصفاته الفنية مباشرة داخل الكتالوج أسفل الصفحة.',
                'Select any sector to browse its products and technical specifications below.'
              )}
            />
            <ProductCatalog
              activeDivision={activeDivision}
              onDivisionChange={setActiveDivision}
            />
          </>
        )}

        {activePage === 'about' && <AboutPage onNavigate={navigate} />}
      </main>

      <IndustrialFooter onNavigate={navigate} />

      {/* Compact Circular Floating WhatsApp Quick Button (no footer/card overlap) */}
      <a
        href={buildWhatsAppUrl(t('السلام عليكم شركة الرديني، أرغب في الاستفسار.', 'Hello El Redeny Company, I have an inquiry.'))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('واتساب المبيعات', 'WhatsApp Sales')}
        title={t('واتساب المبيعات', 'WhatsApp Sales')}
        className="ambrel-wa-fab fixed end-4 bottom-4 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full transition-all"
      >
        <span className="absolute top-2 end-2 h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" aria-hidden="true" />
        <MessageCircle className="h-5 w-5 shrink-0 text-[#e7bd64]" />
      </a>
    </div>
  );
}
