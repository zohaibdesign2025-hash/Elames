import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, Check, ClipboardList } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import {
  CATALOG_PRODUCTS,
  CATALOG_TABS,
  type CatalogProduct,
  type CategorySlug,
} from '../../data/elamesCatalog';
import type { Language } from '../../data/elamesData';

interface CatalogueSectionProps {
  language: Language;
  activeTab: 'all' | CategorySlug;
  onTabChange: (tab: 'all' | CategorySlug) => void;
}

export function Option1CatalogueSection({
  language,
  activeTab,
  onTabChange,
}: CatalogueSectionProps) {
  const {
    setQuickViewProduct,
    setSearchOpen,
    toggleWishlist,
    isWishlisted,
    addToCart,
    formatPrice,
  } = useShop();

  const [addedId, setAddedId] = useState<string | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const visibleProducts =
    activeTab === 'all'
      ? CATALOG_PRODUCTS
      : CATALOG_PRODUCTS.filter((p) => p.category === activeTab);

  const updateScrollButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 4) {
      setCanScrollPrev(false);
      setCanScrollNext(false);
      return;
    }
    const left = Math.abs(el.scrollLeft);
    setCanScrollPrev(left > 6);
    setCanScrollNext(left < maxScroll - 6);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: 'auto' });
    const raf = window.requestAnimationFrame(updateScrollButtons);
    window.addEventListener('resize', updateScrollButtons);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', updateScrollButtons);
    };
  }, [activeTab, visibleProducts.length, updateScrollButtons]);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.8, 630);
    const isRtl = language === 'ar';
    const delta =
      direction === 'next'
        ? isRtl
          ? -step
          : step
        : isRtl
          ? step
          : -step;
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const handleQuickAdd = (product: CatalogProduct) => {
    addToCart(product, product.finishes.en[0], 1);
    setAddedId(product.id);
    window.setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr));
    }, 1500);
  };

  return (
    <section
      id="catalogue"
      className="bg-[#18241E] text-[#FAF8F5] py-20 lg:py-24 border-t border-[#FAF8F5]/10"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
        {/* Top Kicker & Heading matching reference image_bd106e4c.png */}
        <div className="text-[10px] uppercase tracking-[0.22em] text-[#B69267]">
          {language === 'ar' ? '03 — منتجات مختارة' : '03 — FEATURED PRODUCTS'}
        </div>

        <h2 className="mt-4 text-[clamp(2rem,3.6vw,3.15rem)] font-light tracking-[-0.025em] leading-[1.08] text-[#FAF8F5] max-w-lg text-balance">
          {language === 'ar' ? (
            <>مختارات من الكتالوج</>
          ) : (
            <>
              Selected from
              <br />
              the catalogue
            </>
          )}
        </h2>

        {/* Subtitle + Right Underlined Link Row */}
        <div className="mt-4 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <p className="text-[13.5px] leading-[1.6] text-[#FAF8F5]/65 max-w-md font-light">
            {language === 'ar'
              ? 'نظرة أولى على التشطيبات والمواد المتوفرة في صالة عرض المعامير ومكتب الرياض.'
              : "A curated look at the finishing materials and partner collections stocked at our Ma'ameer showroom and Riyadh office."}
          </p>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="inline-flex items-center gap-2.5 pb-2 border-b border-[#FAF8F5]/65 text-[10px] uppercase tracking-[0.22em] text-[#FAF8F5] hover:text-[#B69267] hover:border-[#B69267] transition-colors whitespace-nowrap shrink-0 self-start md:self-end"
          >
            <span>{language === 'ar' ? 'عرض جميع المواد' : 'VIEW ALL MATERIALS'}</span>
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
          </button>
        </div>

        {/* Category Filter Tabs + Carousel Arrow Controls */}
        <div className="mt-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label={language === 'ar' ? 'تصنيفات الكتالوج' : 'Product categories'}
            className="flex flex-wrap items-center gap-2"
          >
            {CATALOG_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onTabChange(tab.id)}
                  className={`px-4 py-2 text-[10px] uppercase tracking-[0.18em] border transition-colors rounded-none whitespace-nowrap ${
                    isActive
                      ? 'bg-[#B69267] text-[#1A1E1C] border-[#B69267] font-medium'
                      : 'bg-transparent text-[#FAF8F5]/75 border-[#FAF8F5]/20 hover:border-[#FAF8F5]/55 hover:text-[#FAF8F5]'
                  }`}
                >
                  {tab.label[language]}
                </button>
              );
            })}
          </div>

          <div
            className="flex items-center gap-2 self-end lg:self-auto shrink-0"
            dir="ltr"
          >
            <button
              type="button"
              onClick={() => scrollTrack(language === 'ar' ? 'next' : 'prev')}
              disabled={language === 'ar' ? !canScrollNext : !canScrollPrev}
              aria-label={language === 'ar' ? 'التالي' : 'Previous products'}
              className="h-10 w-10 grid place-items-center border border-[#FAF8F5]/25 text-[#FAF8F5] hover:bg-[#B69267] hover:text-[#1A1E1C] hover:border-[#B69267] disabled:opacity-30 disabled:pointer-events-none transition-colors rounded-none"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(language === 'ar' ? 'prev' : 'next')}
              disabled={language === 'ar' ? !canScrollPrev : !canScrollNext}
              aria-label={language === 'ar' ? 'السابق' : 'Next products'}
              className="h-10 w-10 grid place-items-center border border-[#FAF8F5]/25 text-[#FAF8F5] hover:bg-[#B69267] hover:text-[#1A1E1C] hover:border-[#B69267] disabled:opacity-30 disabled:pointer-events-none transition-colors rounded-none"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Horizontal Catalogue Cards (native scrollbar hidden) */}
        <div
          ref={trackRef}
          onScroll={updateScrollButtons}
          className="no-scrollbar mt-10 flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory"
        >
          {visibleProducts.map((product) => {
            const saved = isWishlisted(product.id);
            const justAdded = addedId === product.id;

            return (
              <article
                key={product.id}
                className="w-[min(78vw,285px)] sm:w-[295px] shrink-0 snap-start flex flex-col"
              >
                {/* Portrait image with top-right square bookmark icon */}
                <div className="relative aspect-[3/3.45] w-full overflow-hidden bg-[#25372F]/40 group">
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(product)}
                    className="block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69267]"
                  >
                    <img
                      src={product.image}
                      alt={product.name[language]}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={saved ? 'Remove from saved' : 'Save material'}
                    className={`absolute top-3 end-3 h-9 w-9 grid place-items-center border transition-colors ${
                      saved
                        ? 'bg-[#B69267] text-[#1A1E1C] border-[#B69267]'
                        : 'bg-[#18241E]/85 text-[#FAF8F5] border-[#FAF8F5]/25 hover:bg-[#B69267] hover:text-[#1A1E1C] hover:border-[#B69267]'
                    }`}
                  >
                    <Bookmark className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} />
                  </button>
                </div>

                {/* Card footer matching reference layout */}
                <div className="pt-3.5 pb-3.5 border-b border-[#FAF8F5]/15 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => setQuickViewProduct(product)}
                      className="text-start max-w-full block group/title"
                    >
                      <h3 className="text-[15px] font-normal text-[#FAF8F5] group-hover/title:text-[#B69267] transition-colors leading-snug truncate">
                        {product.name[language]}
                      </h3>
                    </button>
                    <div className="mt-1 text-[9.5px] uppercase tracking-[0.16em] text-[#FAF8F5]/55 tabular-nums truncate">
                      {product.brand} · {formatPrice(product.priceBHD, language)}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(product)}
                    className="inline-flex items-center gap-1.5 text-[9.5px] uppercase tracking-[0.18em] text-[#FAF8F5]/85 hover:text-[#B69267] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{language === 'ar' ? 'معاينة' : 'QUICK VIEW'}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>

                {/* Direct Add to Quote button */}
                <button
                  type="button"
                  onClick={() => handleQuickAdd(product)}
                  className={`mt-2.5 w-full py-2 inline-flex items-center justify-center gap-2 border text-[10px] uppercase tracking-[0.18em] transition-colors rounded-none ${
                    justAdded
                      ? 'bg-[#B69267] text-[#1A1E1C] border-[#B69267] font-medium'
                      : 'border-[#FAF8F5]/20 text-[#FAF8F5]/85 hover:bg-[#B69267] hover:text-[#1A1E1C] hover:border-[#B69267]'
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>{language === 'ar' ? 'تمت الإضافة' : 'Added to Quote'}</span>
                    </>
                  ) : (
                    <>
                      <ClipboardList className="h-3.5 w-3.5" />
                      <span>{language === 'ar' ? 'أضف إلى عرض السعر' : 'Add to Quote'}</span>
                    </>
                  )}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
