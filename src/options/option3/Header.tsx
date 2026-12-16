import { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  Check,
  ChevronDown,
  ClipboardList,
  Globe,
  Menu,
  Search,
  X,
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { COPY, LOGOS, NAV_LINKS, type Language, type NavLinkItem } from '../../data/elamesData';

interface Option3HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (target: NavLinkItem['target']) => void;
  onOpenConsultation: (subject?: string) => void;
}

const LANGUAGE_OPTIONS: Array<{ code: Language; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'العربية' },
];

export function Option3Header({
  language,
  onLanguageChange,
  onNavigate,
  onOpenConsultation,
}: Option3HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);
  const { cartCount, wishlist, setCartOpen, setWishlistOpen, setSearchOpen } = useShop();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!langMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangMenuOpen(false);
    };
    window.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [langMenuOpen]);

  const handleLinkClick = (target: NavLinkItem['target']) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  const activeLanguageLabel =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language)?.code.toUpperCase() ?? 'EN';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 border-b border-white/20 ${
        scrolled ? 'bg-[#18241E]/95 backdrop-blur-md' : 'bg-transparent'
      } text-white`}
    >
      <div className="w-full h-[4.5rem] flex items-center justify-between">
        {/* Left Logo Zone (.header__l: px-10, full height, vertical 1px hairline border) */}
        <button
          type="button"
          onClick={() => handleLinkClick('top')}
          aria-label="ELAMES Home"
          className="h-full px-4 sm:px-6 xl:px-7 2xl:px-10 flex items-center border-e border-white/20 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B69267]"
        >
          <img
            src={LOGOS.light}
            alt="ELAMES"
            className="h-8 sm:h-9 lg:h-10 w-auto object-contain"
          />
        </button>

        {/* Center Primary Navigation Links (Inter 13.5px font-medium, center-aligned) */}
        <nav
          aria-label={language === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden xl:flex flex-1 items-center justify-center gap-7 xl:gap-8 2xl:gap-10 px-6"
        >
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.target)}
              className="text-[13.5px] font-medium tracking-[-0.015em] text-white hover:text-[#B69267] transition-colors whitespace-nowrap shrink-0"
            >
              {item.label[language]}
            </button>
          ))}
        </nav>

        {/* Right Utilities & Accent Block (.header__r) */}
        <div className="flex items-center h-full shrink-0">
          {/* Compact Minimal Utilities */}
          <div className="flex items-center gap-1 sm:gap-2 ms-2 sm:ms-4 xl:ms-2 shrink-0">
            <div ref={langDropdownRef} className="relative hidden sm:block shrink-0" dir="ltr">
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={langMenuOpen}
                aria-label="Select language / اختر اللغة"
                className="inline-flex items-center gap-1 text-[13px] font-medium tracking-[-0.01em] text-white/90 hover:text-[#B69267] transition-colors whitespace-nowrap"
              >
                <Globe className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
                <span>{activeLanguageLabel}</span>
                <ChevronDown
                  className={`h-3 w-3 shrink-0 transition-transform duration-200 ${
                    langMenuOpen ? 'rotate-180' : ''
                  }`}
                  strokeWidth={1.6}
                />
              </button>

              {langMenuOpen && (
                <div
                  role="listbox"
                  aria-label="Language options"
                  className="absolute end-0 top-full mt-3 min-w-[128px] bg-[#18241E] border border-white/20 shadow-lg z-50 text-white"
                >
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const selected = language === opt.code;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="option"
                        lang={opt.code}
                        aria-selected={selected}
                        onClick={() => {
                          onLanguageChange(opt.code);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs transition-colors text-start ${
                          selected
                            ? 'bg-[#25372F] text-[#B69267] font-medium'
                            : 'hover:bg-[#25372F]/60 text-white'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {selected && <Check className="h-3 w-3 text-[#B69267] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={language === 'ar' ? 'بحث' : 'Search catalog'}
              className="h-8 w-8 grid place-items-center text-white/90 hover:text-[#B69267] transition-colors"
            >
              <Search className="h-3.5 w-3.5" strokeWidth={1.7} />
            </button>

            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              aria-label={language === 'ar' ? 'المواد المحفوظة' : 'Saved items'}
              className="relative h-8 w-8 grid place-items-center text-white/90 hover:text-[#B69267] transition-colors"
            >
              <Bookmark className="h-3.5 w-3.5" strokeWidth={1.7} />
              {wishlist.length > 0 && (
                <span className="absolute top-0 end-0 h-3.5 min-w-3.5 px-1 bg-[#B69267] text-[#18241E] text-[9px] font-semibold grid place-items-center tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={language === 'ar' ? 'قائمة عرض السعر' : 'Quote list'}
              className="relative h-8 w-8 grid place-items-center text-white/90 hover:text-[#B69267] transition-colors"
            >
              <ClipboardList className="h-3.5 w-3.5" strokeWidth={1.7} />
              {cartCount > 0 && (
                <span className="absolute top-0 end-0 h-3.5 min-w-3.5 px-1 bg-[#B69267] text-[#18241E] text-[9px] font-semibold grid place-items-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="xl:hidden h-9 w-9 grid place-items-center text-white me-2"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Far-Right Accent Cell (.header__accent: transparent fill, ms-6 px-10, 1px hairline border) */}
          <button
            type="button"
            onClick={() => handleLinkClick('products')}
            className="hidden sm:flex h-full ms-3 xl:ms-4 2xl:ms-6 px-5 lg:px-7 2xl:px-10 items-center border-s border-white/20 bg-transparent hover:bg-white/10 text-[13.5px] font-medium tracking-[-0.015em] text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>{language === 'ar' ? 'استكشف' : 'Explore'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label={language === 'ar' ? 'القائمة' : 'Mobile navigation'}
          className="xl:hidden bg-[#18241E] border-t border-white/20 px-6 py-5 flex flex-col gap-1 max-h-[calc(100svh-4.5rem)] overflow-y-auto"
        >
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.target)}
              className="text-start py-2.5 text-sm font-medium text-white/90 hover:text-[#B69267] border-b border-white/10"
            >
              {item.label[language]}
            </button>
          ))}

          <div className="pt-4 mt-2 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2" dir="ltr">
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  lang={opt.code}
                  onClick={() => onLanguageChange(opt.code)}
                  className={`px-3 py-1.5 text-xs border ${
                    language === opt.code
                      ? 'bg-[#B69267] text-[#18241E] border-[#B69267] font-medium'
                      : 'border-white/20 text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleLinkClick('products')}
                className="sm:hidden px-3.5 py-2 border border-white/25 text-white text-xs font-medium"
              >
                {language === 'ar' ? 'استكشف' : 'Explore'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenConsultation();
                }}
                className="px-4 py-2 bg-[#25372F] text-white text-xs font-medium border border-white/20"
              >
                {COPY.cta.requestConsultation[language]}
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
