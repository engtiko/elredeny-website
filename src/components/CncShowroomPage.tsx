import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  GitCompareArrows,
  Mail,
  Maximize2,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { buildProductWhatsAppUrl, usePreferences } from '../context/PreferencesContext';
import { COMPANY_INFO, PRODUCTS } from '../data/catalog';
import { PageId } from '../types';
import { CncTechnicalComparator } from './CncTechnicalComparator';
import { ImageLightbox } from './ImageLightbox';

interface CncShowroomPageProps {
  onNavigate: (page: PageId) => void;
}

type CncFilter = 'all' | 'milling' | 'lathe' | 'workholding';

const CNC_FILTERS: { id: CncFilter; label: string; labelEn: string }[] = [
  { id: 'all', label: 'جميع الماكينات والتجهيزات', labelEn: 'All Machines & Tooling' },
  { id: 'milling', label: 'فرايز CNC الرأسية', labelEn: 'Vertical Milling (VMC)' },
  { id: 'lathe', label: 'مخارط CNC', labelEn: 'CNC Lathes' },
  { id: 'workholding', label: 'تجهيزات ومناجل CNC', labelEn: 'Workholding & Vises' },
];

const COMPARISON_PRESETS: { id: string; label: string; labelEn: string; machineIds: string[] }[] = [
  {
    id: 'molds-vmc',
    label: 'فرايز الاسطمبات (YCM vs Taikan 1270 vs 1685)',
    labelEn: 'Mold Mills (YCM vs Taikan 1270 vs 1685)',
    machineIds: ['ycm-cv102a', 'taikan-tv1270s', 'taikan-tv1685s'],
  },
  {
    id: 'lathes',
    label: 'مقارنة المخارط (Ecoca SL-8 vs Mimoto CNC)',
    labelEn: 'Lathe Comparison (Ecoca SL-8 vs Mimoto CNC)',
    machineIds: ['ecoca-sl8', 'mimoto-cnc-lathe'],
  },
  {
    id: 'all-milling',
    label: 'جميع فرايز CNC (4 ماكينات)',
    labelEn: 'All CNC Mills (4 Machines)',
    machineIds: ['ycm-cv102a', 'qiao-hong-cnc', 'taikan-tv1270s', 'taikan-tv1685s'],
  },
];

export function CncShowroomPage({ onNavigate }: CncShowroomPageProps) {
  const { isEn, lang, t } = usePreferences();
  const ArrowIcon = isEn ? ArrowRight : ArrowLeft;
  const [filter, setFilter] = useState<CncFilter>('all');
  const [compareIds, setCompareIds] = useState<string[]>([
    'ycm-cv102a',
    'taikan-tv1270s',
    'taikan-tv1685s',
  ]);
  const [compareLimitNotice, setCompareLimitNotice] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
  } | null>(null);

  const allCncMachines = useMemo(
    () => PRODUCTS.filter((p) => p.division === 'cnc'),
    []
  );

  const cncItems = useMemo(() => {
    const base = PRODUCTS.filter(
      (p) => p.division === 'cnc' || p.division === 'cnc_tools'
    );
    if (filter === 'all') return base;
    return base.filter((p) => p.cncSubCategory === filter);
  }, [filter]);

  const scrollToComparator = () => {
    if (compareIds.length === 0) {
      setCompareIds(['ycm-cv102a', 'taikan-tv1270s', 'taikan-tv1685s']);
    }
    window.setTimeout(() => {
      document
        .getElementById('cnc-comparator')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  const handleToggleCompare = (machineId: string) => {
    setCompareLimitNotice(false);
    setCompareIds((prev) => {
      if (prev.includes(machineId)) {
        return prev.filter((id) => id !== machineId);
      }
      if (prev.length >= 4) {
        setCompareLimitNotice(true);
        window.setTimeout(() => setCompareLimitNotice(false), 2600);
        return prev;
      }
      return [...prev, machineId];
    });
  };

  const handleApplyPreset = (machineIds: string[]) => {
    setCompareLimitNotice(false);
    setCompareIds(machineIds);
    scrollToComparator();
  };

  return (
    <div className="bg-[#0e0904]">
      {/* Showroom Page Header */}
      <section className="border-b border-[#fff0d7]/[0.08] bg-[#120d08] py-12 lg:py-16 industrial-grid-bg">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <div className="ambrel-eyebrow">
                <span className="ambrel-eyebrow-ring" aria-hidden="true" />
                <span className="font-mono text-[#e7bd64]">
                  EL REDENY CNC SHOWROOM · TECHNICAL COMPARISON
                </span>
              </div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#f5f4f7] sm:text-4xl lg:text-5xl">
                {t('معرض ماكينات وتجهيزات CNC', 'CNC Machines & Tooling Showroom')}
              </h1>
              <p className="text-sm leading-relaxed text-[#c8c0b4] sm:text-base">
                {t(
                  'صور حقيقية من كتالوج شركة الرديني لماكينات التفريز الرأسية والخراطة CNC (YCM · Taikan · Qiao Hong · Ecoca · Mimoto CNC). حدد حتى 4 ماكينات للمقارنة الفنية المتقدمة وتحديد الأنسب لخط إنتاجك.',
                  'Real catalog photos of El Redeny CNC vertical milling centers and lathes (YCM · Taikan · Qiao Hong · Ecoca · Mimoto CNC). Select up to 4 machines for side-by-side technical comparison.'
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToComparator}
                className="ambrel-btn-pri"
              >
                <span>{t(`المقارنة الفنية المتقدمة (${compareIds.length})`, `Technical Comparison (${compareIds.length})`)}</span>
                <span className="ambrel-btn-orb" aria-hidden="true">
                  <GitCompareArrows className="h-4 w-4" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="ambrel-btn-sec"
              >
                <span>{t('طلب عرض سعر', 'Request Quote')}</span>
                <ArrowIcon className="h-4 w-4" />
              </button>

              <a
                href={COMPANY_INFO.catalogPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ambrel-btn-sec"
              >
                <Download className="h-4 w-4 text-[#e7bd64]" />
                <span>{t('الكتالوج PDF', 'Catalog PDF')}</span>
              </a>
            </div>
          </div>

          {/* Filter Tabs + Quick Technical Comparison Presets */}
          <div className="mt-8 space-y-4 border-t border-[#fff0d7]/[0.08] pt-6">
            <div className="flex flex-wrap items-center gap-2">
              {CNC_FILTERS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#e7bd64] bg-[#e7bd64] text-[#0e0904]'
                        : 'border-[#fff0d7]/[0.08] bg-[#151210] text-[#c8c0b4] hover:border-[#fff0d7]/25 hover:text-[#f5f4f7]'
                    }`}
                  >
                    {isEn ? tab.labelEn : tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-medium text-[#c8c0b4]">
                {t('مقارنات جاهزة سريعة:', 'Quick compare presets:')}
              </span>
              {COMPARISON_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleApplyPreset(preset.machineIds)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e7bd64]/30 bg-[#151210] px-3.5 py-1.5 text-xs font-medium text-[#e7bd64] transition-colors hover:border-[#e7bd64] hover:bg-[#e7bd64]/10"
                >
                  <GitCompareArrows className="h-3.5 w-3.5" />
                  <span>{isEn ? preset.labelEn : preset.label}</span>
                </button>
              ))}
            </div>

            {compareLimitNotice && (
              <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200">
                الحد الأقصى للمقارنة المتزامنة هو 4 ماكينات. أزل ماكينة من جدول
                المقارنة لإضافة طراز آخر.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Showroom Grid */}
      <section className="border-b border-[#fff0d7]/[0.08] py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cncItems.map((machine) => {
              const isCncMachine = machine.division === 'cnc';
              const isCompared = compareIds.includes(machine.id);

              return (
                <article
                  key={machine.id}
                  className={`group flex flex-col overflow-hidden rounded-xl border bg-[#151210] transition-colors ${
                    isCompared
                      ? 'border-[#e7bd64]/70'
                      : 'border-[#fff0d7]/[0.08] hover:border-[#e7bd64]/50'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImage({
                        src: machine.image,
                        title: machine.name,
                      })
                    }
                    className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-[#fff0d7]/[0.08] bg-[#120d08] p-2.5 focus:outline-none"
                    aria-label={`تكبير صورة ${machine.name}`}
                  >
                    <img
                      src={machine.image}
                      alt={machine.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 left-3 flex h-8 w-8 items-center justify-center rounded-xl border border-[#fff0d7]/[0.14] bg-[#0e0904]/80 text-[#e7bd64] opacity-85 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-bold tracking-wider text-[#e7bd64]">
                        {machine.brand} · {machine.sku}
                      </span>
                      <span className="text-[#c8c0b4]">
                        {machine.categoryLabel}
                      </span>
                    </div>

                    <h2 className="mt-2 font-display text-lg font-bold leading-snug text-[#f5f4f7]">
                      {machine.name}
                    </h2>
                    <div className="mt-1 font-mono text-[11px] text-[#6B7280]">
                      {machine.englishName}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#c8c0b4]">
                      {machine.description}
                    </p>

                    <dl className="mt-5 grid grid-cols-3 gap-2 border-y border-[#fff0d7]/[0.06] py-3.5 text-xs">
                      {machine.specs.map((spec) => (
                        <div key={spec.label}>
                          <dt className="text-[11px] text-[#6B7280]">
                            {spec.label}
                          </dt>
                          <dd className="mt-0.5 font-mono text-[11px] font-semibold text-[#f5f4f7]">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-auto space-y-2.5 pt-5">
                      {isCncMachine && (
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => handleToggleCompare(machine.id)}
                            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                              isCompared
                                ? 'border-[#e7bd64] bg-[#e7bd64]/15 text-[#e7bd64]'
                                : 'border-[#fff0d7]/[0.12] bg-[#120d08] text-[#C4C9D4] hover:border-[#e7bd64]/50 hover:text-[#e7bd64]'
                            }`}
                          >
                            {isCompared ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                <span>محدد للمقارنة الفنية</span>
                              </>
                            ) : (
                              <>
                                <GitCompareArrows className="h-3.5 w-3.5" />
                                <span>أضف للمقارنة الفنية</span>
                              </>
                            )}
                          </button>

                          {isCompared && (
                            <button
                              type="button"
                              onClick={scrollToComparator}
                              className="shrink-0 rounded-xl border border-[#e7bd64]/40 bg-[#120d08] px-3 py-2 text-xs font-semibold text-[#e7bd64] hover:border-[#e7bd64]"
                            >
                              عرض الجدول
                            </button>
                          )}
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs text-[#c8c0b4]">
                          الوحدة:{' '}
                          <span className="font-medium text-[#f5f4f7]">
                            {machine.unit}
                          </span>
                        </span>

                        <a
                          href={buildProductWhatsAppUrl(machine, lang)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1a1510] border border-[#e7bd64]/45 text-[#f7e6c4] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:border-[#e7bd64] hover:bg-[#2a2117]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>{t('اطلب السعر واتساب', 'Ask price')}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Advanced CNC Technical Comparison Matrix */}
      <CncTechnicalComparator
        allCncMachines={allCncMachines}
        selectedIds={compareIds}
        onAddMachine={(id) => handleToggleCompare(id)}
        onRemoveMachine={(id) =>
          setCompareIds((prev) => prev.filter((item) => item !== id))
        }
        onClearAll={() => setCompareIds([])}
        onNavigate={onNavigate}
      />

      {/* Direct Engineering Consultation Banner */}
      <section className="py-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-xl border border-[#e7bd64]/30 bg-[#151210] p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="space-y-2">
              <div className="font-mono text-xs tracking-wider text-[#e7bd64] uppercase">
                TECHNICAL MACHINE CONSULTATION
              </div>
              <h3 className="font-display text-xl font-bold text-[#f5f4f7] sm:text-2xl">
                هل تحتاج ترشيحاً هندسياً لماكينة CNC تناسب خط إنتاجك؟
              </h3>
              <p className="max-w-2xl text-sm text-[#c8c0b4]">
                تواصل مباشرة مع مهندسي مبيعات الماكينات في شركة الرديني لتحديد
                المشوار المناسب ونوع الكنترول وتجهيزات التثبيت والعدد الملحقة.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`tel:${COMPANY_INFO.phones[1].international}`}
                className="inline-flex items-center gap-2 rounded-xl border border-[#fff0d7]/[0.12] bg-[#0e0904] px-4 py-2.5 font-mono text-xs font-semibold text-[#f5f4f7] transition-colors hover:border-[#e7bd64]/50 hover:text-[#e7bd64]"
                dir="ltr"
              >
                <Phone className="h-3.5 w-3.5 text-[#e7bd64]" />
                <span>{COMPANY_INFO.phones[1].display}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}?subject=استفسار عن ماكينات CNC - شركة الرديني`}
                className="inline-flex items-center gap-2 rounded-xl border border-[#fff0d7]/[0.12] bg-[#0e0904] px-4 py-2.5 font-mono text-xs font-semibold text-[#e7bd64] transition-colors hover:border-[#e7bd64]/50"
                dir="ltr"
              >
                <Mail className="h-3.5 w-3.5 text-[#e7bd64]" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>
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
