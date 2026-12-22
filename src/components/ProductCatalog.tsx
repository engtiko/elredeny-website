import { useMemo, useState } from 'react';
import {
  Check,
  Download,
  Maximize2,
  Minus,
  Plus,
  Search,
  Zap,
} from 'lucide-react';
import { COMPANY_INFO, PRODUCTS, QUICK_RFQ_BUNDLES } from '../data/catalog';
import { DivisionId, ProductItem, RfqCartItem } from '../types';
import { ImageLightbox } from './ImageLightbox';

interface ProductCatalogProps {
  activeDivision: DivisionId | 'all';
  onDivisionChange: (div: DivisionId | 'all') => void;
  cart: RfqCartItem[];
  onAddToCart: (product: ProductItem, quantity?: number) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onAddBundle: (items: { productId: string; quantity: number }[]) => void;
}

const FILTER_TABS: { id: DivisionId | 'all'; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'cnc', label: 'ماكينات CNC' },
  { id: 'cnc_tools', label: 'تجهيزات CNC' },
  { id: 'carbide', label: 'اللقم والكربيد' },
  { id: 'molds', label: 'مستلزمات الاسطمبات' },
  { id: 'polishing', label: 'التلميع والتشطيب' },
  { id: 'edm', label: 'سلك ومستهلكات EDM' },
  { id: 'metrology', label: 'أدوات القياس' },
  { id: 'manufacturing', label: 'قسم التصنيع' },
];

export function ProductCatalog({
  activeDivision,
  onDivisionChange,
  cart,
  onAddToCart,
  onUpdateQuantity,
  onAddBundle,
}: ProductCatalogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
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

  const handleAdd = (product: ProductItem) => {
    onAddToCart(product, 1);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  return (
    <section
      id="catalog"
      className="scroll-mt-20 border-b border-white/[0.08] bg-[#0D0F13] py-14 lg:py-18"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Section Header + Search */}
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-2">
            <div className="font-mono text-xs tracking-widest text-[#E5C158] uppercase">
              OFFICIAL PRODUCT CATALOG · REAL EXTRACTED PHOTOS
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#F2F3F5] sm:text-4xl">
              كتالوج الأصناف والمنتجات المتوفرة
            </h2>
            <p className="max-w-2xl text-sm text-[#9DA3AE]">
              اضغط على أي صورة منتج لتكبيرها ومراجعة كافة المقاسات والتفاصيل
              المذكورة في الكتالوج، ثم أضف الكميات المطلوبة لسلة التسعير.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث بالكود (APMT, IQK, YCM, Insize...)"
                className="w-full rounded-sm border border-white/[0.12] bg-[#13161B] py-2.5 pr-10 pl-4 text-sm text-[#F2F3F5] placeholder-[#6B7280] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
            <a
              href={COMPANY_INFO.catalogPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm border border-[#D4AF37]/40 bg-[#13161B] px-4 py-2.5 text-xs font-semibold text-[#E5C158] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/10"
            >
              <Download className="h-3.5 w-3.5" />
              <span>تحميل PDF</span>
            </a>
          </div>
        </div>

        {/* Quick Engineer RFQ Bundles */}
        <div className="mb-8 grid grid-cols-1 gap-3 lg:grid-cols-2">
          {QUICK_RFQ_BUNDLES.map((bundle) => (
            <div
              key={bundle.id}
              className="flex flex-col justify-between gap-4 rounded-sm border border-[#D4AF37]/25 bg-[#13161B] p-4 sm:flex-row sm:items-center"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#E5C158]">
                  <Zap className="h-3.5 w-3.5" />
                  <span>تجميع سريع لطلب عرض السعر</span>
                </div>
                <div className="font-display text-sm font-bold text-[#F2F3F5]">
                  {bundle.title}
                </div>
                <div className="text-xs text-[#9DA3AE]">{bundle.subtitle}</div>
              </div>
              <button
                type="button"
                onClick={() => onAddBundle(bundle.items)}
                className="shrink-0 rounded-sm border border-[#D4AF37]/60 bg-[#D4AF37]/10 px-4 py-2 text-xs font-bold text-[#E5C158] transition-colors hover:bg-[#D4AF37] hover:text-[#090A0C]"
              >
                + أضف الباقة للسلة
              </button>
            </div>
          ))}
        </div>

        {/* Interactive Sector Filter Bar */}
        <div className="mb-8 flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-5">
          {FILTER_TABS.map((tab) => {
            const isActive = activeDivision === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onDivisionChange(tab.id)}
                className={`rounded-sm border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'border-[#D4AF37] bg-[#D4AF37] text-[#090A0C]'
                    : 'border-white/[0.08] bg-[#13161B] text-[#9DA3AE] hover:border-white/20 hover:text-[#F2F3F5]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
          <span className="mr-auto font-mono text-xs text-[#6B7280] tabular-nums">
            {filteredProducts.length} صنف
          </span>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-sm border border-white/[0.08] bg-[#13161B] p-12 text-center">
            <p className="text-sm text-[#9DA3AE]">
              لا توجد أصناف مطابقة لعبارة البحث الحالية. جرّب البحث برقم الموديل
              أو اختر قطاعاً آخر.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onDivisionChange('all');
              }}
              className="mt-4 rounded-sm border border-[#D4AF37]/50 px-4 py-2 text-xs font-semibold text-[#E5C158] hover:bg-[#D4AF37]/10"
            >
              عرض جميع الأصناف
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => {
              const cartEntry = cart.find((c) => c.product.id === product.id);
              const isJustAdded = justAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-sm border border-white/[0.08] bg-[#13161B] transition-colors hover:border-[#D4AF37]/45"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImage({
                        src: product.image,
                        title: product.name,
                      })
                    }
                    className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-white/[0.08] bg-[#0B0D11] p-2.5 focus:outline-none"
                    aria-label={`تكبير صورة ${product.name}`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 left-3 flex h-7 w-7 items-center justify-center rounded-sm border border-white/[0.14] bg-[#090A0C]/80 text-[#E5C158] opacity-85 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-2 flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-bold tracking-wider text-[#E5C158]">
                        {product.brand} · {product.sku}
                      </span>
                      <span className="text-[#9DA3AE]">
                        {product.categoryLabel}
                      </span>
                    </div>

                    <h3 className="font-display text-base font-bold leading-snug text-[#F2F3F5]">
                      {product.name}
                    </h3>
                    <div className="mt-0.5 font-mono text-[11px] text-[#6B7280]">
                      {product.englishName}
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-[#9DA3AE]">
                      {product.description}
                    </p>

                    <dl className="mt-4 grid grid-cols-3 gap-2 border-y border-white/[0.06] py-3 text-xs">
                      {product.specs.map((spec) => (
                        <div key={spec.label}>
                          <dt className="text-[10px] text-[#6B7280]">
                            {spec.label}
                          </dt>
                          <dd className="mt-0.5 font-mono text-[11px] font-medium text-[#F2F3F5]">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                      <div className="text-xs text-[#9DA3AE]">
                        الوحدة:{' '}
                        <span className="font-medium text-[#F2F3F5]">
                          {product.unit}
                        </span>
                      </div>

                      {cartEntry ? (
                        <div className="flex items-center gap-1.5 rounded-sm border border-[#D4AF37]/50 bg-[#090A0C] p-1">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(
                                product.id,
                                cartEntry.quantity - 1
                              )
                            }
                            aria-label="تقليل الكمية"
                            className="flex h-7 w-7 items-center justify-center rounded-sm text-[#F2F3F5] hover:bg-white/10"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[28px] text-center font-mono text-xs font-bold text-[#E5C158] tabular-nums">
                            {cartEntry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(
                                product.id,
                                cartEntry.quantity + 1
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
                          onClick={() => handleAdd(product)}
                          className={`inline-flex items-center gap-1.5 rounded-sm px-3.5 py-2 text-xs font-bold transition-colors ${
                            isJustAdded
                              ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                              : 'bg-[#D4AF37] text-[#090A0C] hover:bg-[#E5C158]'
                          }`}
                        >
                          {isJustAdded ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>أُضيف للسلة</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" />
                              <span>أضف لطلب السعر</span>
                            </>
                          )}
                        </button>
                      )}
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
