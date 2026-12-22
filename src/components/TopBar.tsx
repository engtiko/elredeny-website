import { useState } from 'react';
import { Menu, MessageCircle, Moon, Sun, X } from 'lucide-react';
import { buildWhatsAppUrl, usePreferences } from '../context/PreferencesContext';
import { PageId } from '../types';

interface TopBarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function TopBar({ activePage, onNavigate }: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isEn, isLight, logoSrc, toggleLang, toggleTheme, t } = usePreferences();

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: t('الرئيسية', 'Home') },
    { id: 'cnc', label: t('معرض CNC', 'CNC Showroom') },
    { id: 'sectors', label: t('القطاعات والكتالوج', 'Catalog') },
    { id: 'about', label: t('من نحن والتواصل', 'About & Contact') },
  ];

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  const waHref = buildWhatsAppUrl(
    t('السلام عليكم شركة الرديني، أرغب في الاستفسار عن عرض سعر.', 'Hello El Redeny Company, I would like to request a quote.')
  );

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#090A0C]/92 backdrop-blur-md">
      <div className="mx-auto flex h-[62px] max-w-[1440px] flex-nowrap items-center justify-between gap-2 px-3 sm:h-[72px] sm:gap-6 sm:px-6 lg:px-8">
        {/* Zone 1: Real Brand Logo & Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="group flex min-w-0 shrink items-center gap-2 text-start focus:outline-none sm:gap-3"
        >
          <img
            src={logoSrc}
            alt="El Redeny CNC"
            className="h-8 w-8 shrink-0 object-contain sm:h-10 sm:w-10"
          />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="font-display truncate text-sm font-extrabold tracking-tight text-[#F2F3F5] sm:text-lg">
              {t('شركة الرديني', 'El Redeny Co.')}
            </span>
            <span className="hidden truncate font-mono text-[10px] tracking-widest text-[#E5C158] uppercase sm:block">
              EL REDENY CNC
            </span>
          </span>
        </button>

        {/* Zone 2: Desktop Single-Line Navigation */}
        <nav
          aria-label={t('التنقل الرئيسي', 'Main navigation')}
          className="hidden items-center gap-7 lg:flex"
        >
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative shrink-0 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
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

        {/* Zone 3: Theme + Language + WhatsApp (Desktop) + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            title={isLight ? t('الوضع الداكن', 'Dark mode') : t('الوضع الفاتح', 'Light mode')}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-white/[0.14] bg-[#13161B] text-[#F2F3F5] transition-colors hover:border-[#D4AF37]/60 hover:text-[#E5C158]"
          >
            {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={toggleLang}
            aria-label={isEn ? 'Switch to Arabic' : 'Switch to English'}
            className="inline-flex h-9 shrink-0 items-center justify-center rounded-sm border border-white/[0.14] bg-[#13161B] px-2.5 text-xs font-bold whitespace-nowrap text-[#F2F3F5] transition-colors hover:border-[#D4AF37]/60 hover:text-[#E5C158]"
          >
            {isEn ? 'عربي' : 'EN'}
          </button>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 shrink-0 items-center gap-2 rounded-sm bg-[#168049] px-4 text-xs font-bold whitespace-nowrap text-white transition-colors hover:bg-[#106338] sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>{t('واتساب المبيعات', 'WhatsApp')}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t('إغلاق القائمة', 'Close menu') : t('فتح القائمة', 'Open menu')}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-white/[0.14] bg-[#13161B] text-[#F2F3F5] transition-colors hover:border-[#D4AF37]/50 lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/[0.08] bg-[#0D0F13] px-4 py-3 lg:hidden">
          <nav className="flex flex-col divide-y divide-white/[0.08]">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`py-3 text-start text-sm font-semibold transition-colors ${
                    isActive ? 'text-[#E5C158]' : 'text-[#F2F3F5]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-sm bg-[#168049] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#106338]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{t('تواصل واتساب المبيعات', 'WhatsApp Sales')}</span>
          </a>
        </div>
      )}
    </header>
  );
}
