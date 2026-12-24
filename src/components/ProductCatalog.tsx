import { useMemo, useState } from 'react';
import {
  Download,
  Maximize2,
  MessageCircle,
  Search,
  Zap,
} from 'lucide-react';
import { buildProductWhatsAppUrl, buildWhatsAppUrl, usePreferences } from '../context/PreferencesContext';
import { COMPANY_INFO, PRODUCTS, QUICK_RFQ_BUNDLES } from '../data/catalog';
import { DivisionId } from '../types';
import { ImageLightbox } from './ImageLightbox';

interface ProductCatalogProps {
  activeDivision: DivisionId | 'all';
  onDivisionChange: (div: DivisionId | 'all') => void;
}

const FILTER_TABS: { id: DivisionId | 'all'; label: string; labelEn: string }[] = [
  { id: 'all', label: 'الكل', labelEn: 'All' },
  { id: 'cnc', label: 'ماكينات CNC', labelEn: 'CNC Machines' },
  { id: 'cnc_tools', label: 'تجهيزات CNC', labelEn: 'CNC Tooling' },
  { id: 'carbide', label: 'اللقم والكربيد', labelEn: 'Carbide & Inserts' },
  { id: 'molds', label: 'مستلزمات الاسطمبات', labelEn: 'Mold Supplies' },
  { id: 'polishing', label: 'التلميع والتشطيب', labelEn: 'Polishing' },
  { id: 'edm', label: 'سلك ومستهلكات EDM', labelEn: 'EDM Wire' },
  { id: 'metrology', label: 'أدوات القياس', labelEn: 'Metrology' },
  { id: 'manufacturing', label: 'قسم التصنيع', labelEn: 'Machining Dept.' },
];

export function ProductCatalog({
  activeDivision,
  onDivisionChange,
}: ProductCatalogProps) {
  const { lang, isEn, t } = usePreferences();
  const [searchQuery, setSearchQuery] = useState('');
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
  } | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesDivision =
        activeDivision === 'all' || p.division === activeDivision;
      if (!matchesDivision) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.englishName.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    });
  }, [activeDivision, searchQuery]);

  const handleBundleWhatsApp = (bundleTitle: string, items: { productId: string; quantity: number }[]) => {
    const lines = items.map(({ productId, quantity }) => {
      const found = PRODUCTS.find((p) => p.id === productId);
      if (!found) return '';
      return `- ${isEn ? found.englishName : found.name} (${found.sku}) × ${quantity}`;
    }).filter(Boolean).join('\n');
    const msg = isEn
      ? `Hello El Redeny Company, I would like a quote for bundle "${bundleTitle}":\n${lines}`
      : `السلام عليكم شركة الرديني، أرغب في تسعير باقة "${bundleTitle}":\n${lines}`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="catalog"
      className="scroll-mt-20 border-b border-[#fff0d7]/[0.08] bg-[#120d08] py-14 lg:py-18"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Section Header + Search */}
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-2">
            <div className="font-mono text-xs tracking-widest text-[#e7bd64] uppercase">
              OFFICIAL PRODUCT CATALOG · REAL EXTRACTED PHOTOS
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#f5f4f7] sm:text-4xl">
              {t('كتالوج الأصناف والمنتجات المتوفرة', 'Available Product Catalog')}
            </h2>
            <p className="max-w-2xl text-sm text-[#c8c0b4]">
              {t(
                'اضغط على أي صورة منتج لتكبيرها ومراجعة كافة المقاسات والتفاصيل المذكورة في الكتالوج، أو اطلب عرض سعر مباشر عبر واتساب.',
                'Click any product image to enlarge and inspect catalog specifications, or request a direct quote on WhatsApp.'
              )}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute top-1/2 end-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('ابحث بالكود (APMT, IQK, YCM, Insize...)', 'Search SKU (APMT, IQK, YCM, Insize...)')}
                className="w-full rounded-full border border-[#fff0d7]/[0.12] bg-[#151210] py-2.5 pe-10 ps-4 text-sm text-[#f5f4f7] placeholder-[#6B7280] focus:border-[#e7bd64] focus:outline-none"
              />
            </div>
            <a
              href={COMPANY_INFO.catalogPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ambrel-btn-sec h-10 shrink-0 px-4 text-xs"
            >
              <Download className="h-3.5 w-3.5 text-[#e7bd64]" />
              <span>{t('تحميل PDF', 'Download PDF')}</span>
            </a>
          </div>
        </div>

        {/* Quick Engineer RFQ Bundles */}
        <div className="mb-8 grid grid-cols-1 gap-3 lg:grid-cols-2">
          {QUICK_RFQ_BUNDLES.map((bundle) => (
            <div
              key={bundle.id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-[#e7bd64]/25 bg-[#151210] p-4 sm:flex-row sm:items-center"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#e7bd64]">
                  <Zap className="h-3.5 w-3.5" />
                  <span>تجميع سريع لطلب عرض السعر</span>
                </div>
                <div className="font-display text-sm font-bold text-[#f5f4f7]">
                  {bundle.title}
                </div>
                <div className="text-xs text-[#c8c0b4]">{bundle.subtitle}</div>
              </div>
              <button
                type="button"
                onClick={() => handleBundleWhatsApp(bundle.title, bundle.items)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#1a1510] border border-[#e7bd64]/45 text-[#f7e6c4] px-4 py-2 text-xs font-bold text-white transition-colors hover:border-[#e7bd64] hover:bg-[#2a2117]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>{t('اطلب الباقة واتساب', 'Quote bundle')}</span>
              </button>
            </div>
          ))}
        </div>

        {/* Interactive Sector Filter Bar */}
        <div className="mb-8 flex flex-wrap items-center gap-2 border-b border-[#fff0d7]/[0.08] pb-5">
          {FILTER_TABS.map((tab) => {
            const isActive = activeDivision === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onDivisionChange(tab.id)}
                className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'border-[#e7bd64] bg-[#e7bd64] text-[#0e0904]'
                    : 'border-[#fff0d7]/[0.08] bg-[#151210] text-[#c8c0b4] hover:border-[#fff0d7]/25 hover:text-[#f5f4f7]'
                }`}
              >
                {isEn ? tab.labelEn : tab.label}
              </button>
            );
          })}
          <span className="ms-auto font-mono text-xs text-[#6B7280] tabular-nums">
            {filteredProducts.length} {t('صنف', 'items')}
          </span>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-[#fff0d7]/[0.08] bg-[#151210] p-12 text-center">
            <p className="text-sm text-[#c8c0b4]">
              لا توجد أصناف مطابقة لعبارة البحث الحالية. جرّب البحث برقم الموديل
              أو اختر قطاعاً آخر.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onDivisionChange('all');
              }}
              className="mt-4 rounded-xl border border-[#e7bd64]/50 px-4 py-2 text-xs font-semibold text-[#e7bd64] hover:bg-[#e7bd64]/10"
            >
              عرض جميع الأصناف
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
            {filteredProducts.map((product) => {
              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#fff0d7]/[0.08] bg-[#151210] transition-colors hover:border-[#e7bd64]/45"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImage({
                        src: product.image,
                        title: product.name,
                      })
                    }
                    className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-[#fff0d7]/[0.08] bg-[#120d08] p-2.5 focus:outline-none"
                    aria-label={`تكبير صورة ${product.name}`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 left-3 flex h-7 w-7 items-center justify-center rounded-xl border border-[#fff0d7]/[0.14] bg-[#0e0904]/80 text-[#e7bd64] opacity-85 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-2 flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-bold tracking-wider text-[#e7bd64]">
                        {product.brand} · {product.sku}
                      </span>
                      <span className="text-[#c8c0b4]">
                        {product.categoryLabel}
                      </span>
                    </div>

                    <h3 className="font-display text-base font-bold leading-snug text-[#f5f4f7]">
                      {product.name}
                    </h3>
                    <div className="mt-0.5 font-mono text-[11px] text-[#6B7280]">
                      {product.englishName}
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-[#c8c0b4]">
                      {product.description}
                    </p>

                    <dl className="mt-4 grid grid-cols-3 gap-2 border-y border-[#fff0d7]/[0.06] py-3 text-xs">
                      {product.specs.map((spec) => (
                        <div key={spec.label}>
                          <dt className="text-[10px] text-[#6B7280]">
                            {spec.label}
                          </dt>
                          <dd className="mt-0.5 font-mono text-[11px] font-medium text-[#f5f4f7]">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3 sm:pt-4">
                      <div className="text-[11px] text-[#c8c0b4] sm:text-xs">
                        {t('الوحدة:', 'Unit:')}{' '}
                        <span className="font-medium text-[#f5f4f7]">
                          {product.unit}
                        </span>
                      </div>

                      <a
                        href={buildProductWhatsAppUrl(product, lang)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#1a1510] border border-[#e7bd64]/45 text-[#f7e6c4] px-3 py-2 text-xs font-bold text-white transition-colors hover:border-[#e7bd64] hover:bg-[#2a2117] sm:w-auto"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>{t('اطلب السعر', 'Ask price')}</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <ImageLightbox
        src={lightboxImage?.src ?? null}
        title={lightboxImage?.title ?? ''}
        onClose={() => setLightboxImage(null)}
      />
    </section>
  );
}
