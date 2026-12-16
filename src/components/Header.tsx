import { useState } from 'react';
import { Bookmark, ClipboardList, Globe, Menu, Search, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { COPY, LOGOS, NAV_LINKS, type Language, type NavLinkItem } from '../data/elamesData';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (target: NavLinkItem['target']) => void;
  onOpenConsultation: (subject?: string) => void;
  onOpenBrowse: () => void;
}

export function Header({
  language,
  onLanguageChange,
  onNavigate,
  onOpenConsultation,
  onOpenBrowse,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cartCount, wishlist, setCartOpen, setWishlistOpen, setSearchOpen } = useShop();

  const handleLinkClick = (target: NavLinkItem['target']) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-[#E0DBD1]">
      {/* 1. Top Announcement Bar matching Marble Trend */}
      <div className="bg-[#25372F] text-[#FAF8F5]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 h-9 flex items-center justify-between gap-2 sm:gap-4 text-[10px] sm:text-[11px] font-normal">
          <div className="hidden sm:block w-24" />
          <p className="truncate text-start sm:text-center flex-1">
            <span>{COPY.announcement.text[language]} </span>
            <button
              type="button"
              onClick={() => handleLinkClick('products')}
              className="underline underline-offset-4 hover:text-[#B69267] transition-colors ms-1"
            >
              {COPY.announcement.link[language]}
            </button>
          </p>

          <div
            role="group"
            aria-label="Language / اللغة"
            dir="ltr"
            className="flex items-center gap-2 shrink-0"
          >
            <Globe className="h-3.5 w-3.5 text-[#FAF8F5]/80" strokeWidth={1.5} />
            {(
              [
                ['en', 'EN', 'English'],
                ['ar', 'العربية', 'العربية'],
              ] as const
            ).map(([code, label, ariaLabel]) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-label={ariaLabel}
                aria-pressed={language === code}
                onClick={() => onLanguageChange(code)}
                className={`text-[11px] transition-colors whitespace-nowrap shrink-0 ${
                  language === code
                    ? 'font-semibold text-[#B69267]'
                    : 'font-normal text-[#FAF8F5]/75 hover:text-[#FAF8F5]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Logo + Utility Icons Row */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-3.5 pb-2.5 flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => handleLinkClick('top')}
          aria-label="ELAMES Home"
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25372F]"
        >
          <img
            src={LOGOS.dark}
            alt="ELAMES"
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              onOpenBrowse();
              setSearchOpen(true);
            }}
            aria-label={language === 'ar' ? 'بحث في الكتالوج' : 'Search catalog'}
            className="h-9 w-9 grid place-items-center text-[#1A1E1C] hover:text-[#755838] transition-colors"
          >
            <Search className="h-4 w-4" strokeWidth={1.6} />
          </button>

          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            aria-label={language === 'ar' ? 'العناصر المحفوظة' : 'Saved items'}
            className="relative h-9 w-9 grid place-items-center text-[#1A1E1C] hover:text-[#755838] transition-colors"
          >
            <Bookmark className="h-4 w-4" strokeWidth={1.6} />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -end-0.5 min-w-[16px] h-4 px-1 bg-[#B69267] text-[#1A1E1C] text-[9px] font-semibold grid place-items-center tabular-nums">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={language === 'ar' ? 'قائمة عرض السعر' : 'Quote list'}
            className="relative h-9 w-9 grid place-items-center text-[#1A1E1C] hover:text-[#755838] transition-colors"
          >
            <ClipboardList className="h-4 w-4" strokeWidth={1.6} />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -end-0.5 min-w-[16px] h-4 px-1 bg-[#25372F] text-[#FAF8F5] text-[9px] font-semibold grid place-items-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="xl:hidden h-9 w-9 grid place-items-center text-[#1A1E1C]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* 3. Navigation Links + Dual Rectangular Action Buttons Row */}
      <div className="hidden xl:block max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pb-3.5">
        <div className="flex items-center justify-between gap-6">
          <nav
            aria-label={language === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
            className="flex items-center gap-6"
          >
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.target)}
                className="text-[12.5px] font-normal text-[#1A1E1C] hover:text-[#755838] transition-colors whitespace-nowrap shrink-0 py-1"
              >
                {item.label[language]}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenConsultation()}
              className="px-4 py-2 bg-[#25372F] text-[#FAF8F5] text-[12px] font-normal rounded-none hover:bg-[#18241E] transition-colors whitespace-nowrap shrink-0"
            >
              {COPY.cta.requestConsultation[language]}
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('products')}
              className="px-4 py-2 bg-white border border-[#25372F]/35 text-[#25372F] text-[12px] font-normal rounded-none hover:bg-[#EFEBE3] transition-colors whitespace-nowrap shrink-0"
            >
              {COPY.cta.exploreProducts[language]}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label={language === 'ar' ? 'القائمة' : 'Mobile navigation'}
          className="xl:hidden border-t border-[#E0DBD1] bg-white text-[#1A1E1C] max-h-[calc(100svh-7rem)] overflow-y-auto"
        >
          <div className="px-6 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.target)}
                className="text-start py-2.5 text-sm font-normal text-[#1A1E1C] hover:text-[#755838] border-b border-[#E0DBD1]/60 last:border-b-0"
              >
                {item.label[language]}
              </button>
            ))}
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenConsultation();
                }}
                className="py-3 bg-[#25372F] text-[#FAF8F5] text-xs font-normal rounded-none"
              >
                {COPY.cta.requestConsultation[language]}
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('products')}
                className="py-3 border border-[#25372F]/40 text-[#25372F] text-xs font-normal rounded-none"
              >
                {COPY.cta.exploreProducts[language]}
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
