import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Mail, Phone } from 'lucide-react';
import { AboutPage } from './components/AboutPage';
import { BrandMarquee } from './components/BrandMarquee';
import { CncShowroomPage } from './components/CncShowroomPage';
import { DivisionsBento } from './components/DivisionsBento';
import { IndustrialFooter } from './components/IndustrialFooter';
import { InteractiveHero } from './components/InteractiveHero';
import { ProductCatalog } from './components/ProductCatalog';
import { RequestQuotePage } from './components/RequestQuotePage';
import { RfqCartDrawer } from './components/RfqCartDrawer';
import { TopBar } from './components/TopBar';
import {
  COMPANY_INFO,
  MANUFACTURING_MATERIALS,
  PRODUCTS,
} from './data/catalog';
import { DivisionId, PageId, ProductItem, RfqCartItem } from './types';

const CART_STORAGE_KEY = 'elredeny_rfq_cart_v1';

function loadInitialCart(): RfqCartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const restored: RfqCartItem[] = [];
    for (const entry of parsed) {
      if (!entry || typeof entry.productId !== 'string') continue;
      const product = PRODUCTS.find((p) => p.id === entry.productId);
      const qty = Math.max(1, Math.min(10000, Math.floor(Number(entry.quantity) || 1)));
      if (product) {
        restored.push({ product, quantity: qty });
      }
    }
    return restored;
  } catch {
    return [];
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [activeDivision, setActiveDivision] = useState<DivisionId | 'all'>(
    'all'
  );
  const [cart, setCart] = useState<RfqCartItem[]>(loadInitialCart);
  const [cartOpen, setCartOpen] = useState(false);
  const pendingScrollTargetRef = useRef<string | null>(null);

  useEffect(() => {
    try {
      const compact = cart.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
      }));
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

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

  const handleAddToCart = (product: ProductItem, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleAddBundle = (
    bundleItems: { productId: string; quantity: number }[]
  ) => {
    bundleItems.forEach(({ productId, quantity }) => {
      const found = PRODUCTS.find((p) => p.id === productId);
      if (found) {
        handleAddToCart(found, quantity);
      }
    });
    setCartOpen(true);
  };

  const handleAddFeaturedMachine = (productId: string) => {
    const machine = PRODUCTS.find((p) => p.id === productId);
    if (machine) {
      handleAddToCart(machine, 1);
      setCartOpen(true);
    }
  };

  const handleSelectDivisionFromBento = (division: DivisionId) => {
    if (division === 'cnc') {
      setActivePage('cnc');
      return;
    }
    setActiveDivision(division);
    pendingScrollTargetRef.current = 'catalog';
    setActivePage('sectors');
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#090A0C] text-[#F2F3F5]">
      <TopBar
        activePage={activePage}
        onNavigate={setActivePage}
        cartCount={totalCartItems}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        {activePage === 'home' && (
          <>
            <InteractiveHero
              onNavigate={setActivePage}
              onAddFeaturedMachine={handleAddFeaturedMachine}
            />
            <BrandMarquee />
            <DivisionsBento onSelectDivision={handleSelectDivisionFromBento} />

            {/* Manufacturing & About Teaser Section */}
            <section className="border-b border-white/[0.08] bg-[#0D0F13] py-16">
              <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-6">
                    <div className="font-mono text-xs tracking-widest text-[#E5C158] uppercase">
                      MANUFACTURING DEPARTMENT · EL REDENY COMPANY
                    </div>
                    <h2 className="font-display text-3xl font-extrabold text-[#F2F3F5]">
                      قسم التصنيع الدقيق بالـ CNC حسب المواصفة
                    </h2>
                    <p className="text-sm leading-relaxed text-[#9DA3AE] sm:text-base">
                      نصنّع كافة قطع الغيار الهندسية بأقطار تبدأ من{' '}
                      <span
                        className="font-mono font-semibold text-[#E5C158]"
                        dir="ltr"
                      >
                        0.0004&quot;
                      </span>{' '}
                      وحتى{' '}
                      <span
                        className="font-mono font-semibold text-[#E5C158]"
                        dir="ltr"
                      >
                        1.25&quot;
                      </span>{' '}
                      من أصعب السبائك الصناعية، مع توريد نحاس البريليوم للاسطمبات
                      وأحجار الألماظ لتجليخ الكربيد.
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setActivePage('about')}
                        className="inline-flex items-center gap-2 rounded-sm border border-white/[0.15] bg-[#13161B] px-5 py-2.5 text-xs font-bold text-[#F2F3F5] transition-colors hover:border-[#D4AF37]/60 hover:text-[#E5C158]"
                      >
                        <span>اعرف المزيد عن شركة الرديني</span>
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActivePage('rfq')}
                        className="inline-flex items-center gap-2 rounded-sm bg-[#D4AF37] px-5 py-2.5 text-xs font-bold text-[#090A0C] transition-colors hover:bg-[#E5C158]"
                      >
                        <span>اطلب عرض سعر الآن</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-6">
                    {MANUFACTURING_MATERIALS.map((mat) => (
                      <div
                        key={mat.name}
                        className="rounded-sm border border-white/[0.08] bg-[#13161B] p-3.5"
                      >
                        <div
                          className="font-mono text-xs font-semibold text-[#E5C158]"
                          dir="ltr"
                        >
                          {mat.name}
                        </div>
                        <div className="mt-1 text-xs text-[#9DA3AE]">
                          {mat.arabic}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Quick RFQ & Contact CTA Strip */}
            <section className="bg-[#090A0C] py-14">
              <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col justify-between gap-6 rounded-sm border border-[#D4AF37]/30 bg-[#13161B] p-6 sm:p-8 lg:flex-row lg:items-center">
                  <div className="space-y-2">
                    <div className="font-mono text-xs tracking-widest text-[#E5C158] uppercase">
                      DIRECT B2B QUOTATION DESK
                    </div>
                    <h2 className="font-display text-2xl font-extrabold text-[#F2F3F5]">
                      جاهز لتسعير احتياجات مصنعك؟
                    </h2>
                    <p className="max-w-xl text-sm text-[#9DA3AE]">
                      أرسل قائمة الأصناف عبر صفحة طلب عرض السعر أو تواصل مباشرة
                      مع فريق المبيعات عبر البريد الرسمي أو الهاتف.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActivePage('rfq')}
                      className="inline-flex items-center gap-2 rounded-sm bg-[#D4AF37] px-5 py-3 text-sm font-bold text-[#090A0C] transition-colors hover:bg-[#E5C158]"
                    >
                      <span>انتقل لصفحة طلب عرض السعر</span>
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="inline-flex items-center gap-2 rounded-sm border border-white/[0.12] bg-[#090A0C] px-4 py-3 font-mono text-xs font-semibold text-[#E5C158] transition-colors hover:border-[#D4AF37]/60"
                      dir="ltr"
                    >
                      <Mail className="h-4 w-4" />
                      <span>{COMPANY_INFO.email}</span>
                    </a>
                    <a
                      href={`tel:${COMPANY_INFO.phones[0].international}`}
                      className="inline-flex items-center gap-2 rounded-sm border border-white/[0.12] bg-[#090A0C] px-4 py-3 font-mono text-xs font-semibold text-[#F2F3F5] transition-colors hover:border-[#D4AF37]/60"
                      dir="ltr"
                    >
                      <Phone className="h-4 w-4 text-[#D4AF37]" />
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
            <CncShowroomPage
              cart={cart}
              onAddToCart={handleAddToCart}
              onUpdateQuantity={handleUpdateQuantity}
              onNavigate={setActivePage}
            />
            <BrandMarquee />
          </>
        )}

        {activePage === 'sectors' && (
          <>
            <DivisionsBento
              onSelectDivision={(div) => {
                setActiveDivision(div);
                document
                  .getElementById('catalog')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              title="القطاعات الصناعية في شركة الرديني"
              subtitle="اختر أي قطاع لعرض أصنافه ومواصفاته الفنية مباشرة داخل الكتالوج أسفل الصفحة."
            />
            <ProductCatalog
              activeDivision={activeDivision}
              onDivisionChange={setActiveDivision}
              cart={cart}
              onAddToCart={handleAddToCart}
              onUpdateQuantity={handleUpdateQuantity}
              onAddBundle={handleAddBundle}
            />
          </>
        )}

        {activePage === 'about' && <AboutPage onNavigate={setActivePage} />}

        {activePage === 'rfq' && (
          <RequestQuotePage
            cart={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            onNavigate={setActivePage}
          />
        )}
      </main>

      <IndustrialFooter
        onNavigate={setActivePage}
        onOpenCart={() => setCartOpen(true)}
      />

      <RfqCartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onNavigate={setActivePage}
      />
    </div>
  );
}
