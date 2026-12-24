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
    <header className="sticky top-0 z-40 border-b border-[#fff0d7]/[0.08] bg-[#0e0904]/78 backdrop-blur-xl transition-colors">
      <div className="mx-auto flex h-[64px] max-w-[1440px] flex-nowrap items-center justify-between gap-2 px-3.5 sm:h-[78px] sm:gap-6 sm:px-7 lg:px-10">
        {/* Zone 1: Real Brand Logo & Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="group flex min-w-0 shrink items-center gap-2.5 text-start focus:outline-none sm:gap-3"
        >
          <img
            src={logoSrc}
            alt="El Redeny CNC"
            className="h-8 w-8 shrink-0 object-contain drop-shadow-[0_0_12px_rgba(231,189,100,0.35)] sm:h-10 sm:w-10"
          />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="font-display truncate text-sm font-extrabold tracking-tight text-[#f5f4f7] sm:text-lg">
              {t('شركة الرديني', 'El Redeny Co.')}
            </span>
            <span className="hidden truncate font-mono text-[10px] tracking-[0.2em] text-[#e7bd64] uppercase sm:block">
              EL REDENY CNC
            </span>
          </span>
        </button>

        {/* Zone 2: Desktop Single-Line Ambrel Navigation */}
        <nav
          aria-label={t('التنقل الرئيسي', 'Main navigation')}
          className="hidden items-center gap-1 rounded-full border border-[#fff0d7]/[0.08] bg-[#151210]/70 px-2 py-1.5 backdrop-blur-md lg:flex"
        >
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-1.5 text-[12px] font-semibold tracking-wide whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#e7bd64]/16 text-[#f7e6c4] shadow-[inset_0_0_0_1px_rgba(231,189,100,0.38)]'
                    : 'text-[#f5f4f7]/65 hover:text-[#f5f4f7]'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#e7bd64] shadow-[0_0_8px_#e7bd64]"
                  />
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Pill Theme + Language + WhatsApp CTA + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            title={isLight ? t('الوضع الداكن', 'Dark mode') : t('الوضع الفاتح', 'Light mode')}
            className="ambrel-nav-pill inline-flex h-9 w-9 shrink-0 items-center justify-center text-[#f5f4f7]"
          >
            {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-[#f7e6c4]" />}
          </button>

          <button
            type="button"
            onClick={toggleLang}
            aria-label={isEn ? 'Switch to Arabic' : 'Switch to English'}
            className="ambrel-nav-pill inline-flex h-9 shrink-0 items-center justify-center px-3.5 text-xs font-bold whitespace-nowrap text-[#f5f4f7]"
          >
            {isEn ? 'عربي' : 'EN'}
          </button>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="ambrel-nav-pill hidden h-9 shrink-0 items-center gap-2 px-4 text-[11px] font-semibold tracking-wider whitespace-nowrap text-[#f7e6c4] sm:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#e7bd64]" />
            <span>{t('واتساب المبيعات', 'WHATSAPP')}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t('إغلاق القائمة', 'Close menu') : t('فتح القائمة', 'Open menu')}
            aria-expanded={mobileMenuOpen}
            className="ambrel-nav-pill inline-flex h-9 w-9 shrink-0 items-center justify-center text-[#f5f4f7] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#fff0d7]/[0.08] bg-[#120d08]/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col divide-y divide-[#fff0d7]/[0.08]">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between py-3 text-start text-sm font-semibold transition-colors ${
                    isActive ? 'text-[#e7bd64]' : 'text-[#f5f4f7]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#e7bd64] shadow-[0_0_8px_#e7bd64]" />
                  )}
                </button>
              );
            })}
          </nav>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass-btn-wa mt-4 w-full"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{t('تواصل واتساب المبيعات', 'WhatsApp Sales')}</span>
          </a>
        </div>
      )}
    </header>
  );
}
