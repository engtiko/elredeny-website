import { useState } from 'react';
import { ClipboardList, Menu, X } from 'lucide-react';
import { PageId } from '../types';

interface TopBarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'cnc', label: 'معرض CNC' },
  { id: 'sectors', label: 'القطاعات' },
  { id: 'about', label: 'من نحن' },
  { id: 'rfq', label: 'طلب عرض سعر' },
];

export function TopBar({
  activePage,
  onNavigate,
  cartCount,
  onOpenCart,
}: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#090A0C]/92 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="group flex shrink-0 items-center gap-3 text-right focus:outline-none"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#D4AF37]/50 bg-[#13161B] text-[#E5C158] transition-colors group-hover:border-[#E5C158]">
            <svg
              width="20"
              height="20"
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
          <span className="font-display text-lg font-extrabold tracking-tight text-[#F2F3F5] whitespace-nowrap">
            شركة الرديني
          </span>
        </button>

        {/* Zone 2: Primary Single-Line Navigation */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#E5C158]'
                    : 'text-[#9DA3AE] hover:text-[#F2F3F5]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#D4AF37]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2.5 rounded-sm bg-[#D4AF37] px-4 py-2.5 text-sm font-bold text-[#090A0C] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E5C158]"
          >
            <ClipboardList className="h-4 w-4 shrink-0" />
            <span>سلة التسعير</span>
            <span className="font-mono text-xs font-bold tabular-nums opacity-85">
              ({cartCount})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/[0.1] bg-[#13161B] text-[#F2F3F5] transition-colors hover:border-[#D4AF37]/50 lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/[0.08] bg-[#0D0F13] px-4 py-3 lg:hidden">
          <nav aria-label="تنقل الهاتف" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between rounded-sm px-3 py-2.5 text-right text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#D4AF37]/15 text-[#E5C158]'
                      : 'text-[#9DA3AE] hover:bg-white/[0.04] hover:text-[#F2F3F5]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
