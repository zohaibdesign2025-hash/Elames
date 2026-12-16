import { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  Check,
  ChevronDown,
  ClipboardList,
  Globe,
  Menu,
  Phone,
  Search,
  X,
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { COPY, LOGOS, NAV_LINKS, type Language, type NavLinkItem } from '../../data/elamesData';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (target: NavLinkItem['target']) => void;
  onOpenConsultation: (subject?: string) => void;
}

const LANGUAGE_OPTIONS: Array<{ code: Language; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'العربية' },
];

export function Option1Header({
  language,
  onLanguageChange,
  onNavigate,
  onOpenConsultation,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);
  const { cartCount, wishlist, setCartOpen, setWishlistOpen, setSearchOpen } = useShop();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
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
    LANGUAGE_OPTIONS.find((opt) => opt.code === language)?.label ?? 'English';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E0DBD1] text-[#25372F]'
          : 'bg-gradient-to-b from-[#18241E]/80 via-[#18241E]/40 to-transparent text-[#FAF8F5]'
      }`}
    >
      {/* Top utility hairline bar */}
      <div
        className={`hidden md:block border-b transition-colors duration-300 ${
          scrolled ? 'border-[#E0DBD1]/80 text-[#5D6460]' : 'border-[#FAF8F5]/15 text-[#FAF8F5]/75'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 h-8 flex items-center justify-between text-[10px] tracking-[0.2em] uppercase">
          <span className="truncate">
            {language === 'ar'
              ? 'منذ 1973 · المعامير، البحرين · الرياض، المملكة العربية السعودية'
              : "ESTABLISHED 1973 · MA'AMEER, BAHRAIN · RIYADH, K.S.A."}
          </span>

          {/* Phone number before English / Arabic Language Dropdown */}
          <div className="flex items-center gap-4 shrink-0" dir="ltr">
            <a
              href="tel:+97317701166"
              className={`inline-flex items-center gap-1.5 h-8 text-[10px] tracking-[0.16em] tabular-nums whitespace-nowrap transition-colors ${
                scrolled
                  ? 'text-[#25372F] hover:text-[#755838]'
                  : 'text-[#FAF8F5]/90 hover:text-[#B69267]'
              }`}
            >
              <Phone className="h-3 w-3 shrink-0" strokeWidth={1.5} />
              <span>+973 1770 1166</span>
            </a>

            <span
              className={`h-3 w-px ${scrolled ? 'bg-[#E0DBD1]' : 'bg-[#FAF8F5]/20'}`}
              aria-hidden="true"
            />

            <div ref={langDropdownRef} className="relative shrink-0">
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={langMenuOpen}
                aria-label="Select language / اختر اللغة"
                className={`inline-flex items-center gap-1.5 h-8 text-[10px] tracking-[0.16em] uppercase transition-colors whitespace-nowrap ${
                  scrolled
                    ? 'text-[#25372F] hover:text-[#755838]'
                    : 'text-[#FAF8F5]/90 hover:text-[#B69267]'
                }`}
              >
                <Globe className="h-3 w-3 shrink-0" strokeWidth={1.6} />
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
                  className={`absolute end-0 top-full mt-px min-w-[132px] border shadow-lg z-50 ${
                    scrolled
                      ? 'bg-[#FAF8F5] border-[#E0DBD1] text-[#25372F]'
                      : 'bg-[#18241E] border-[#FAF8F5]/20 text-[#FAF8F5]'
                  }`}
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
                        className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-[11px] tracking-[0.1em] transition-colors text-start ${
                          scrolled
                            ? selected
                              ? 'bg-[#EFEBE3] text-[#25372F] font-medium'
                              : 'hover:bg-[#EFEBE3]/60 text-[#25372F]'
                            : selected
                              ? 'bg-[#25372F] text-[#B69267] font-medium'
                              : 'hover:bg-[#25372F]/60 text-[#FAF8F5]'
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
          </div>
        </div>
      </div>

      {/* Main 3-zone header bar */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12 h-[64px] sm:h-[68px] flex items-center justify-between gap-2 sm:gap-4">
        <button
          type="button"
          onClick={() => handleLinkClick('top')}
          aria-label="ELAMES Home"
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B69267]"
        >
          <img
            src={scrolled ? LOGOS.dark : LOGOS.light}
            alt="ELAMES"
            className="h-8 sm:h-10 w-auto object-contain"
          />
        </button>

        <nav
          aria-label={language === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden xl:flex items-center gap-5 2xl:gap-7"
        >
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.target)}
              className={`text-[11px] uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors py-1 border-b border-transparent hover:border-[#B69267] ${
                scrolled
                  ? 'text-[#25372F]/85 hover:text-[#25372F]'
                  : 'text-[#FAF8F5]/85 hover:text-[#FAF8F5]'
              }`}
            >
              {item.label[language]}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label={language === 'ar' ? 'بحث' : 'Search products'}
            className={`h-9 w-9 grid place-items-center transition-colors ${
              scrolled ? 'text-[#25372F] hover:text-[#755838]' : 'text-[#FAF8F5] hover:text-[#B69267]'
            }`}
          >
            <Search className="h-4 w-4" strokeWidth={1.6} />
          </button>

          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            aria-label={language === 'ar' ? 'المواد المحفوظة' : 'Saved materials'}
            className={`relative h-9 w-9 grid place-items-center transition-colors ${
              scrolled ? 'text-[#25372F] hover:text-[#755838]' : 'text-[#FAF8F5] hover:text-[#B69267]'
            }`}
          >
            <Bookmark className="h-4 w-4" strokeWidth={1.6} />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -end-0.5 h-4 min-w-4 px-1 bg-[#B69267] text-[#1A1E1C] text-[9px] font-semibold grid place-items-center tabular-nums">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={language === 'ar' ? 'قائمة عرض السعر' : 'Quote list'}
            className={`relative h-9 w-9 grid place-items-center transition-colors ${
              scrolled ? 'text-[#25372F] hover:text-[#755838]' : 'text-[#FAF8F5] hover:text-[#B69267]'
            }`}
          >
            <ClipboardList className="h-4 w-4" strokeWidth={1.6} />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -end-0.5 h-4 min-w-4 px-1 bg-[#B69267] text-[#1A1E1C] text-[9px] font-semibold grid place-items-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onOpenConsultation()}
            className={`hidden sm:inline-flex items-center justify-center px-3.5 py-2 text-[10px] uppercase tracking-[0.16em] border transition-colors whitespace-nowrap shrink-0 rounded-none ${
              scrolled
                ? 'border-[#25372F]/40 text-[#25372F] hover:bg-[#25372F] hover:text-[#FAF8F5]'
                : 'border-[#FAF8F5]/45 text-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#25372F]'
            }`}
          >
            {COPY.cta.requestConsultation[language]}
          </button>

          <a
            href="tel:+97317701166"
            aria-label={language === 'ar' ? 'اتصل بإيلامس' : 'Call ELAMES'}
            className={`md:hidden h-9 w-9 grid place-items-center transition-colors ${
              scrolled ? 'text-[#25372F]' : 'text-[#FAF8F5]'
            }`}
          >
            <Phone className="h-4 w-4" strokeWidth={1.5} />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className={`xl:hidden h-9 w-9 grid place-items-center transition-colors ${
              scrolled ? 'text-[#25372F]' : 'text-[#FAF8F5]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label={language === 'ar' ? 'القائمة' : 'Mobile navigation'}
          className="xl:hidden border-t border-[#E0DBD1] bg-[#FAF8F5] text-[#25372F] max-h-[calc(100svh-4rem)] overflow-y-auto"
        >
          <div className="max-w-[1360px] mx-auto px-6 py-6 flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.target)}
                className="text-start py-2.5 text-xs uppercase tracking-[0.18em] text-[#25372F]/85 hover:text-[#755838] border-b border-[#E0DBD1]/60 last:border-b-0"
              >
                {item.label[language]}
              </button>
            ))}

            <div className="pt-4 mt-2 border-t border-[#E0DBD1] flex flex-wrap items-center justify-between gap-3">
              <a
                href="tel:+97317701166"
                dir="ltr"
                className="inline-flex items-center gap-1.5 text-xs text-[#25372F] font-medium tabular-nums"
              >
                <Phone className="h-3.5 w-3.5 text-[#755838]" strokeWidth={1.5} />
                <span>+973 1770 1166</span>
              </a>

              <div className="flex items-center gap-2" dir="ltr">
                {LANGUAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    lang={opt.code}
                    onClick={() => onLanguageChange(opt.code)}
                    className={`px-3 py-1.5 text-[11px] border transition-colors ${
                      language === opt.code
                        ? 'bg-[#25372F] text-[#FAF8F5] border-[#25372F]'
                        : 'bg-white text-[#25372F] border-[#E0DBD1]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenConsultation();
              }}
              className="mt-4 w-full py-3.5 bg-[#25372F] text-[#FAF8F5] text-[11px] uppercase tracking-[0.18em] rounded-none"
            >
              {COPY.cta.requestConsultation[language]}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
