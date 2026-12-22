import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Download,
  GitCompareArrows,
  Mail,
  Maximize2,
  Minus,
  Phone,
  Plus,
} from 'lucide-react';
import { COMPANY_INFO, PRODUCTS } from '../data/catalog';
import { PageId, ProductItem, RfqCartItem } from '../types';
import { CncTechnicalComparator } from './CncTechnicalComparator';
import { ImageLightbox } from './ImageLightbox';

interface CncShowroomPageProps {
  cart: RfqCartItem[];
  onAddToCart: (product: ProductItem, quantity?: number) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onNavigate: (page: PageId) => void;
}

type CncFilter = 'all' | 'milling' | 'lathe' | 'workholding';

const CNC_FILTERS: { id: CncFilter; label: string }[] = [
  { id: 'all', label: 'جميع الماكينات والتجهيزات' },
  { id: 'milling', label: 'فرايز CNC الرأسية' },
  { id: 'lathe', label: 'مخارط CNC' },
  { id: 'workholding', label: 'تجهيزات ومناجل CNC' },
];

const COMPARISON_PRESETS: { id: string; label: string; machineIds: string[] }[] = [
  {
    id: 'molds-vmc',
    label: 'فرايز الاسطمبات (YCM vs Taikan 1270 vs 1685)',
    machineIds: ['ycm-cv102a', 'taikan-tv1270s', 'taikan-tv1685s'],
  },
  {
    id: 'lathes',
    label: 'مقارنة المخارط (Ecoca SL-8 vs Mimoto CNC)',
    machineIds: ['ecoca-sl8', 'mimoto-cnc-lathe'],
  },
  {
    id: 'all-milling',
    label: 'جميع فرايز CNC (4 ماكينات)',
    machineIds: ['ycm-cv102a', 'qiao-hong-cnc', 'taikan-tv1270s', 'taikan-tv1685s'],
  },
];

export function CncShowroomPage({
  cart,
  onAddToCart,
  onUpdateQuantity,
  onNavigate,
}: CncShowroomPageProps) {
  const [filter, setFilter] = useState<CncFilter>('all');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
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

  const handleAdd = (product: ProductItem) => {
    onAddToCart(product, 1);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1400);
  };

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
    <div className="bg-[#090A0C]">
      {/* Showroom Page Header */}
      <section className="border-b border-white/[0.08] bg-[#0D0F13] py-12 lg:py-16 industrial-grid-bg">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <div className="font-mono text-xs tracking-widest text-[#E5C158] uppercase">
                EL REDENY CNC SHOWROOM · TECHNICAL COMPARISON
              </div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#F2F3F5] sm:text-4xl lg:text-5xl">
                معرض ماكينات وتجهيزات CNC
              </h1>
              <p className="text-sm leading-relaxed text-[#9DA3AE] sm:text-base">
                صور حقيقية من كتالوج شركة الرديني لماكينات التفريز الرأسية
                والخراطة CNC (YCM · Taikan · Qiao Hong · Ecoca · Mimoto CNC).
                حدد حتى 4 ماكينات للمقارنة الفنية المتقدمة وتحديد الأنسب لخط
                إنتاجك.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToComparator}
                className="inline-flex items-center gap-2 rounded-sm bg-[#D4AF37] px-5 py-3 text-sm font-bold text-[#090A0C] transition-colors hover:bg-[#E5C158]"
              >
                <GitCompareArrows className="h-4 w-4" />
                <span>المقارنة الفنية المتقدمة ({compareIds.length})</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('rfq')}
                className="inline-flex items-center gap-2 rounded-sm border border-white/[0.15] bg-[#13161B] px-4 py-3 text-sm font-semibold text-[#F2F3F5] transition-colors hover:border-[#D4AF37]/60 hover:text-[#E5C158]"
              >
                <span>طلب عرض سعر</span>
                <ArrowLeft className="h-4 w-4" />
              </button>

              <a
                href={COMPANY_INFO.catalogPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-white/[0.12] bg-[#13161B] px-4 py-3 text-sm font-semibold text-[#F2F3F5] transition-colors hover:border-[#D4AF37]/50 hover:text-[#E5C158]"
              >
                <Download className="h-4 w-4 text-[#D4AF37]" />
                <span>الكتالوج PDF</span>
              </a>
            </div>
          </div>

          {/* Filter Tabs + Quick Technical Comparison Presets */}
          <div className="mt-8 space-y-4 border-t border-white/[0.08] pt-6">
            <div className="flex flex-wrap items-center gap-2">
              {CNC_FILTERS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`rounded-sm border px-4 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#D4AF37] bg-[#D4AF37] text-[#090A0C]'
                        : 'border-white/[0.08] bg-[#13161B] text-[#9DA3AE] hover:border-white/20 hover:text-[#F2F3F5]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-medium text-[#9DA3AE]">
                مقارنات جاهزة سريعة:
              </span>
              {COMPARISON_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleApplyPreset(preset.machineIds)}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#D4AF37]/30 bg-[#13161B] px-3 py-1.5 text-xs font-medium text-[#E5C158] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/10"
                >
                  <GitCompareArrows className="h-3.5 w-3.5" />
                  <span>{preset.label}</span>
                </button>
              ))}
            </div>

            {compareLimitNotice && (
              <div className="rounded-sm border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200">
                الحد الأقصى للمقارنة المتزامنة هو 4 ماكينات. أزل ماكينة من جدول
                المقارنة لإضافة طراز آخر.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Showroom Grid */}
      <section className="border-b border-white/[0.08] py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cncItems.map((machine) => {
              const inCart = cart.find((c) => c.product.id === machine.id);
              const isAdded = justAddedId === machine.id;
              const isCncMachine = machine.division === 'cnc';
              const isCompared = compareIds.includes(machine.id);

              return (
                <article
                  key={machine.id}
                  className={`group flex flex-col overflow-hidden rounded-sm border bg-[#13161B] transition-colors ${
                    isCompared
                      ? 'border-[#D4AF37]/70'
                      : 'border-white/[0.08] hover:border-[#D4AF37]/50'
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
                    className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-white/[0.08] bg-[#0B0D11] p-2.5 focus:outline-none"
                    aria-label={`تكبير صورة ${machine.name}`}
                  >
                    <img
                      src={machine.image}
                      alt={machine.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 left-3 flex h-8 w-8 items-center justify-center rounded-sm border border-white/[0.14] bg-[#090A0C]/80 text-[#E5C158] opacity-85 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-bold tracking-wider text-[#E5C158]">
                        {machine.brand} · {machine.sku}
                      </span>
                      <span className="text-[#9DA3AE]">
                        {machine.categoryLabel}
                      </span>
                    </div>

                    <h2 className="mt-2 font-display text-lg font-bold leading-snug text-[#F2F3F5]">
                      {machine.name}
                    </h2>
                    <div className="mt-1 font-mono text-[11px] text-[#6B7280]">
                      {machine.englishName}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#9DA3AE]">
                      {machine.description}
                    </p>

                    <dl className="mt-5 grid grid-cols-3 gap-2 border-y border-white/[0.06] py-3.5 text-xs">
                      {machine.specs.map((spec) => (
                        <div key={spec.label}>
                          <dt className="text-[11px] text-[#6B7280]">
                            {spec.label}
                          </dt>
                          <dd className="mt-0.5 font-mono text-[11px] font-semibold text-[#F2F3F5]">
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
                            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm border px-3 py-2 text-xs font-semibold transition-colors ${
                              isCompared
                                ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#E5C158]'
                                : 'border-white/[0.12] bg-[#0D0F13] text-[#C4C9D4] hover:border-[#D4AF37]/50 hover:text-[#E5C158]'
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
                              className="shrink-0 rounded-sm border border-[#D4AF37]/40 bg-[#0D0F13] px-3 py-2 text-xs font-semibold text-[#E5C158] hover:border-[#D4AF37]"
                            >
                              عرض الجدول
                            </button>
                          )}
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs text-[#9DA3AE]">
                          الوحدة:{' '}
                          <span className="font-medium text-[#F2F3F5]">
                            {machine.unit}
                          </span>
                        </span>

                        {inCart ? (
                          <div className="flex items-center gap-1.5 rounded-sm border border-[#D4AF37]/50 bg-[#090A0C] p-1">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(
                                  machine.id,
                                  inCart.quantity - 1
                                )
                              }
                              aria-label="تقليل الكمية"
                              className="flex h-7 w-7 items-center justify-center rounded-sm text-[#F2F3F5] hover:bg-white/10"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[28px] text-center font-mono text-xs font-bold text-[#E5C158] tabular-nums">
                              {inCart.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(
                                  machine.id,
                                  inCart.quantity + 1
                                )
                              }
                              aria-label="زيادة الكمية"
                              className="flex h-7 w-7 items-center justify-center rounded-sm text-[#F2F3F5] hover:bg-white/10"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleAdd(machine)}
                            className={`inline-flex items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-xs font-bold transition-colors ${
                              isAdded
                                ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                                : 'bg-[#D4AF37] text-[#090A0C] hover:bg-[#E5C158]'
                            }`}
                          >
                            {isAdded ? (
                              <>
                                <Check className="h-4 w-4" />
                                <span>تمت الإضافة</span>
                              </>
                            ) : (
                              <>
                                <Plus className="h-4 w-4" />
                                <span>أضف لطلب السعر</span>
                              </>
                            )}
                          </button>
                        )}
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
        cart={cart}
        onAddToCart={onAddToCart}
        onNavigate={onNavigate}
      />

      {/* Direct Engineering Consultation Banner */}
      <section className="py-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-sm border border-[#D4AF37]/30 bg-[#13161B] p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="space-y-2">
              <div className="font-mono text-xs tracking-wider text-[#E5C158] uppercase">
                TECHNICAL MACHINE CONSULTATION
              </div>
              <h3 className="font-display text-xl font-bold text-[#F2F3F5] sm:text-2xl">
                هل تحتاج ترشيحاً هندسياً لماكينة CNC تناسب خط إنتاجك؟
              </h3>
              <p className="max-w-2xl text-sm text-[#9DA3AE]">
                تواصل مباشرة مع مهندسي مبيعات الماكينات في شركة الرديني لتحديد
                المشوار المناسب ونوع الكنترول وتجهيزات التثبيت والعدد الملحقة.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`tel:${COMPANY_INFO.phones[1].international}`}
                className="inline-flex items-center gap-2 rounded-sm border border-white/[0.12] bg-[#090A0C] px-4 py-2.5 font-mono text-xs font-semibold text-[#F2F3F5] transition-colors hover:border-[#D4AF37]/50 hover:text-[#E5C158]"
                dir="ltr"
              >
                <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>{COMPANY_INFO.phones[1].display}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}?subject=استفسار عن ماكينات CNC - شركة الرديني`}
                className="inline-flex items-center gap-2 rounded-sm border border-white/[0.12] bg-[#090A0C] px-4 py-2.5 font-mono text-xs font-semibold text-[#E5C158] transition-colors hover:border-[#D4AF37]/50"
                dir="ltr"
              >
                <Mail className="h-3.5 w-3.5 text-[#D4AF37]" />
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
