import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  ClipboardList,
  MapPin,
  Ruler,
  Star,
  Tag,
} from 'lucide-react';
import type { DrawerSection } from '../../components/DetailDrawer';
import { useShop } from '../../context/ShopContext';
import {
  CATALOG_PRODUCTS,
  CATALOG_TABS,
  type CatalogProduct,
  type CategorySlug,
} from '../../data/elamesCatalog';
import {
  CAPABILITY_STATS,
  COPY,
  FEATURED_PROJECTS,
  PARTNER_BRANDS,
  PRODUCT_CATEGORIES,
  type FeaturedProject,
  type Language,
  type NavLinkItem,
  type ProductCategory,
} from '../../data/elamesData';
import { Option3Footer } from './Footer';
import { Option3Header } from './Header';

interface Option3AppProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenConsultation: (subject?: string) => void;
  onSelectCategory: (category: ProductCategory) => void;
  onOpenSection: (section: DrawerSection) => void;
}

export function Option3App({
  language,
  onLanguageChange,
  onOpenConsultation,
  onSelectCategory,
  onOpenSection,
}: Option3AppProps) {
  const {
    setQuickViewProduct,
    setSearchOpen,
    addToCart,
    toggleWishlist,
    isWishlisted,
    formatPrice,
  } = useShop();
  const [addedId, setAddedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | CategorySlug>('all');
  const [productOffset, setProductOffset] = useState(0);

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigate = (target: NavLinkItem['target']) => {
    if (target === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (target === 'about') {
      scrollToElement('opt3-about');
      return;
    }
    if (target === 'products') {
      scrollToElement('opt3-featured');
      return;
    }
    if (target === 'projects') {
      scrollToElement('opt3-projects');
      return;
    }
    if (target === 'design-support') {
      scrollToElement('opt3-design-support');
      return;
    }
    if (target === 'contact') {
      onOpenConsultation('');
      return;
    }
    onOpenSection(target);
  };

  const handleQuickAdd = (product: CatalogProduct) => {
    addToCart(product, product.finishes.en[0], 1);
    setAddedId(product.id);
    window.setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr));
    }, 1500);
  };

  const handleSelectProject = (project: FeaturedProject) => {
    onSelectCategory({
      slug: project.slug,
      title: project.title,
      blurb: project.meta,
      description: project.description,
      image: project.image,
    });
  };

  const topThreeCategories = [
    PRODUCT_CATEGORIES[2], // Marble
    PRODUCT_CATEGORIES[0], // Bathroom
    PRODUCT_CATEGORIES[1], // Kitchen
  ];

  const filteredProducts =
    activeTab === 'all'
      ? CATALOG_PRODUCTS
      : CATALOG_PRODUCTS.filter((p) => p.category === activeTab);

  const PAGE_SIZE = 6;
  const maxOffset = Math.max(0, filteredProducts.length - PAGE_SIZE);
  const visibleProducts = filteredProducts.slice(productOffset, productOffset + PAGE_SIZE);
  const canStepPrev = productOffset > 0;
  const canStepNext = productOffset < maxOffset;

  return (
    <div className="theme-option-3 min-h-screen flex flex-col bg-[#18241E] text-[#FAF8F5]">
      <Option3Header
        language={language}
        onLanguageChange={onLanguageChange}
        onNavigate={handleNavigate}
        onOpenConsultation={onOpenConsultation}
      />

      <main className="flex-1">
        {/* 1. Intro Hero Section */}
        <section className="relative min-h-[78svh] sm:min-h-[86vh] lg:min-h-screen flex items-center justify-center overflow-hidden bg-[#18241E]">
          <img
            src="/assets/elames/hero-marble.jpg"
            alt={COPY.about.imageAlt[language]}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#18241E]/65 via-[#18241E]/35 to-[#18241E]"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6 text-center pt-16">
            <h1 className="text-[clamp(3.25rem,15vw,11.5rem)] font-semibold tracking-[-0.055em] leading-[0.95] text-[#FAF8F5]">
              {language === 'ar' ? 'إيلامس' : 'ELAMES'}
            </h1>
            <p className="mt-4 text-sm sm:text-base font-medium text-[#FAF8F5]/90 max-w-md mx-auto leading-snug">
              {language === 'ar'
                ? 'منذ عام 1973. الحمامات والمطابخ والرخام والتشطيبات المعمارية في وجهة واحدة.'
                : 'With heritage since 1973. Bath, kitchen, marble & architectural finishes in one place.'}
            </p>
            <button
              type="button"
              onClick={() => scrollToElement('opt3-featured')}
              className="mt-7 inline-flex items-center gap-3 bg-[#FAF8F5] text-[#18241E] px-6 py-3 rounded-full text-xs font-medium hover:bg-[#EFEBE3] transition-colors"
            >
              <span>{COPY.cta.exploreProducts[language]}</span>
              <span className="h-1.5 w-1.5 bg-[#B69267] inline-block" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* 2. Statistic / Category 3-Card Section */}
        <section className="bg-[#18241E] py-14 sm:py-20 lg:py-24">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-3 inline-flex items-center gap-2.5 text-xs text-[#FAF8F5]/85">
                <span className="h-2.5 w-2.5 bg-[#B69267] rotate-45 inline-block" aria-hidden="true" />
                <span>{COPY.sections.exploreSurfaces[language]}</span>
              </div>

              <div className="lg:col-span-9">
                <h2 className="text-3xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.04em] leading-[1.08] text-[#FAF8F5] max-w-4xl">
                  {language === 'ar'
                    ? 'اخترنا أجود مواد التشطيب من أكثر من 100 علامة تجارية عالمية'
                    : "We've curated architectural finishes across 100+ global brands. See for yourself"}
                </h2>
              </div>
            </div>

            <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
              {topThreeCategories.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className="group border border-[#FAF8F5]/12 bg-[#25372F]/35 p-5 hover:border-[#B69267]/50 transition-colors text-start"
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="text-sm font-medium text-[#FAF8F5]">
                      {cat.title[language]}
                    </span>
                    <span className="text-xs text-[#FAF8F5]/55 truncate">
                      / {cat.slug === 'marble'
                        ? language === 'ar' ? 'تصنيع داخلي' : 'In-House Fabricated'
                        : cat.slug === 'bathrooms'
                          ? language === 'ar' ? 'مجموعات أوروبية' : 'European Systems'
                          : language === 'ar' ? 'تفصيل ومعياري' : 'Custom & Modular'}
                    </span>
                  </div>
                  <div className="aspect-[4/4.3] w-full overflow-hidden bg-[#25372F]">
                    <img
                      src={cat.image}
                      alt={cat.title[language]}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 3. About Section with Showroom Image, 2 Big Stats & Brand Strip */}
        <section id="opt3-about" className="bg-[#18241E] py-14 sm:py-20 lg:py-24">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-3 inline-flex items-center gap-2.5 text-xs text-[#FAF8F5]/85">
                <span className="h-2.5 w-2.5 bg-[#B69267] rotate-45 inline-block" aria-hidden="true" />
                <span>{language === 'ar' ? 'نبذة عنا' : 'About Us'}</span>
              </div>

              <div className="lg:col-span-9">
                <h2 className="text-3xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.04em] leading-[1.08] text-[#FAF8F5] max-w-4xl">
                  {language === 'ar'
                    ? 'أكثر من مجرد مواد تشطيب — مساحات متقنة منذ 1973'
                    : 'Not just finishing materials, spaces crafted since 1973'}
                </h2>
              </div>
            </div>

            <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-6">
                <div className="aspect-[4/3.6] w-full overflow-hidden bg-[#25372F]">
                  <img
                    src="/assets/elames/showroom-front.png"
                    alt={COPY.about.imageAlt[language]}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <p className="text-base sm:text-lg leading-[1.6] text-[#FAF8F5]/90 font-normal">
                    {COPY.about.p1Lead[language]}
                    {COPY.about.p1Rest[language]}
                  </p>

                  <div className="mt-10 grid grid-cols-2 gap-8">
                    <div>
                      <div className="text-4xl sm:text-6xl font-semibold tracking-[-0.04em] text-[#FAF8F5] tabular-nums">
                        {CAPABILITY_STATS[1].value}
                      </div>
                      <div className="mt-2 text-xs text-[#FAF8F5]/65">
                        {CAPABILITY_STATS[1].title[language]}
                      </div>
                    </div>
                    <div>
                      <div className="text-4xl sm:text-6xl font-semibold tracking-[-0.04em] text-[#FAF8F5] tabular-nums">
                        {CAPABILITY_STATS[2].value}
                      </div>
                      <div className="mt-2 text-xs text-[#FAF8F5]/65">
                        {CAPABILITY_STATS[2].title[language]}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-10 pt-6 border-t border-[#FAF8F5]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-xs text-[#FAF8F5]/65">
                    {COPY.sections.curatedBrands[language]}
                  </span>
                  <div className="flex flex-wrap items-center gap-5 text-[#FAF8F5]/75">
                    {PARTNER_BRANDS.slice(0, 4).map((b) => (
                      <span
                        key={b.name}
                        className="text-xs font-semibold tracking-[0.14em] uppercase"
                      >
                        {b.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Featured Products 2-Column Bento Grid with Category Tabs */}
        <section id="opt3-featured" className="bg-[#18241E] py-14 sm:py-20 lg:py-24">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2.5 text-xs text-[#FAF8F5]/85 mb-4">
                  <span className="h-2.5 w-2.5 bg-[#B69267] rotate-45 inline-block" aria-hidden="true" />
                  <span>{language === 'ar' ? 'منتجات مختارة' : 'Featured Products'}</span>
                </div>
                <h2 className="text-3xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.04em] leading-[1.08] text-[#FAF8F5]">
                  {language === 'ar' ? 'مختارات من الكتالوج' : 'Selected from the Catalogue'}
                </h2>
                <p className="mt-4 text-xs sm:text-sm text-[#FAF8F5]/70 max-w-xl leading-relaxed">
                  {language === 'ar'
                    ? 'نظرة أولى على التشطيبات والمواد المتوفرة في صالة عرض المعامير ومكتب الرياض.'
                    : "A curated look at the finishing materials and partner collections stocked at our Ma'ameer showroom and Riyadh office."}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="inline-flex items-center gap-2.5 pb-2 border-b border-[#FAF8F5]/65 text-[10px] uppercase tracking-[0.22em] text-[#FAF8F5] hover:text-[#B69267] hover:border-[#B69267] transition-colors whitespace-nowrap shrink-0 self-start lg:self-end"
              >
                <span>{language === 'ar' ? 'عرض جميع المواد' : 'VIEW ALL MATERIALS'}</span>
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
              </button>
            </div>

            {/* Category Tabs + Arrow Controls */}
            <div className="mt-8 mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label={language === 'ar' ? 'تصنيفات المنتجات' : 'Product categories'}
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
                      onClick={() => {
                        setActiveTab(tab.id);
                        setProductOffset(0);
                      }}
                      className={`px-4 py-2 text-[10px] uppercase tracking-[0.18em] border transition-colors rounded-none whitespace-nowrap ${
                        isActive
                          ? 'bg-[#B69267] text-[#18241E] border-[#B69267] font-semibold'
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
                  onClick={() =>
                    setProductOffset((curr) =>
                      language === 'ar'
                        ? Math.min(maxOffset, curr + 2)
                        : Math.max(0, curr - 2),
                    )
                  }
                  disabled={language === 'ar' ? !canStepNext : !canStepPrev}
                  aria-label={language === 'ar' ? 'التالي' : 'Previous products'}
                  className="h-10 w-10 grid place-items-center border border-[#FAF8F5]/25 text-[#FAF8F5] hover:bg-[#B69267] hover:text-[#18241E] hover:border-[#B69267] disabled:opacity-30 disabled:pointer-events-none transition-colors rounded-none"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setProductOffset((curr) =>
                      language === 'ar'
                        ? Math.max(0, curr - 2)
                        : Math.min(maxOffset, curr + 2),
                    )
                  }
                  disabled={language === 'ar' ? !canStepPrev : !canStepNext}
                  aria-label={language === 'ar' ? 'السابق' : 'Next products'}
                  className="h-10 w-10 grid place-items-center border border-[#FAF8F5]/25 text-[#FAF8F5] hover:bg-[#B69267] hover:text-[#18241E] hover:border-[#B69267] disabled:opacity-30 disabled:pointer-events-none transition-colors rounded-none"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {visibleProducts.map((product) => {
                const saved = isWishlisted(product.id);
                const justAdded = addedId === product.id;

                return (
                  <article
                    key={product.id}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 p-5 sm:p-6 lg:p-8 border border-[#FAF8F5]/12 bg-[#25372F]/35 hover:border-[#B69267]/50 transition-colors"
                  >
                    <div className="flex flex-col justify-between">
                      <div>
                        <button
                          type="button"
                          onClick={() => setQuickViewProduct(product)}
                          className="text-start group"
                        >
                          <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#FAF8F5] group-hover:text-[#B69267] transition-colors leading-snug">
                            {product.name[language]}
                          </h3>
                        </button>
                        <div className="mt-1.5 text-sm text-[#FAF8F5]/80 tabular-nums">
                          {language === 'ar' ? 'ابتداءً من' : 'from'}{' '}
                          <span className="font-semibold text-[#FAF8F5]">
                            {formatPrice(product.priceBHD, language)}
                          </span>
                        </div>

                        {/* 4 Spec Rows matching Vita Travel card details */}
                        <div className="mt-6 space-y-2 text-[11px] text-[#FAF8F5]/65">
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate">{product.origin[language]}</span>
                            <MapPin className="h-3.5 w-3.5 text-[#FAF8F5]/45 shrink-0" />
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate tabular-nums" dir="ltr">
                              {product.dimensions}
                            </span>
                            <Ruler className="h-3.5 w-3.5 text-[#FAF8F5]/45 shrink-0" />
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate">
                              {product.brand} · {product.sku}
                            </span>
                            <Tag className="h-3.5 w-3.5 text-[#FAF8F5]/45 shrink-0" />
                          </div>
                          <div className="flex items-center justify-between gap-2 pt-1">
                            <span>
                              {language === 'ar' ? 'متوفر · البحرين والسعودية' : 'Stocked · Bahrain & K.S.A.'}
                            </span>
                            <span className="inline-flex items-center gap-0.5 text-[#B69267]" aria-hidden="true">
                              <Star className="h-3 w-3 fill-current" />
                              <Star className="h-3 w-3 fill-current" />
                              <Star className="h-3 w-3 fill-current" />
                              <Star className="h-3 w-3 fill-current" />
                              <Star className="h-3 w-3 fill-current" />
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleQuickAdd(product)}
                          className={`flex-1 px-4 py-2.5 text-xs font-medium flex items-center justify-between transition-colors ${
                            justAdded
                              ? 'bg-[#B69267] text-[#18241E]'
                              : 'bg-[#25372F] text-[#FAF8F5] hover:bg-[#B69267] hover:text-[#18241E]'
                          }`}
                        >
                          <span className="inline-flex items-center gap-2">
                            {justAdded ? (
                              <Check className="h-3.5 w-3.5" />
                            ) : (
                              <ClipboardList className="h-3.5 w-3.5" />
                            )}
                            <span>
                              {justAdded
                                ? language === 'ar'
                                  ? 'تمت الإضافة'
                                  : 'Added to Quote'
                                : language === 'ar'
                                  ? 'أضف إلى عرض السعر'
                                  : 'Add to Quote'}
                            </span>
                          </span>
                          <span className="h-1.5 w-1.5 bg-current inline-block" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleWishlist(product.id)}
                          aria-label={saved ? 'Remove from saved' : 'Save item'}
                          className={`h-[38px] w-[38px] grid place-items-center border transition-colors ${
                            saved
                              ? 'bg-[#B69267] text-[#18241E] border-[#B69267]'
                              : 'border-[#FAF8F5]/20 text-[#FAF8F5]/80 hover:border-[#B69267]'
                          }`}
                        >
                          <Bookmark className="h-3.5 w-3.5" fill={saved ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setQuickViewProduct(product)}
                      className="order-first sm:order-last aspect-[4/3.6] sm:aspect-[4/4.2] w-full overflow-hidden bg-[#18241E] group"
                    >
                      <img
                        src={product.image}
                        alt={product.name[language]}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Design Support / Work with a Designer */}
        <section
          id="opt3-design-support"
          aria-labelledby="opt3-designer-heading"
          className="bg-[#18241E] py-14 sm:py-20 lg:py-24 border-t border-[#FAF8F5]/10"
        >
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6">
                <div className="aspect-[16/10] w-full overflow-hidden border border-[#FAF8F5]/12 bg-[#25372F]/35">
                  <img
                    src="/assets/elames/hero-kitchen.jpg"
                    alt={COPY.designSupport.imageAlt[language]}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 lg:ps-4">
                <div className="inline-flex items-center gap-2.5 text-xs text-[#FAF8F5]/85 mb-4">
                  <span className="h-2.5 w-2.5 bg-[#B69267] rotate-45 inline-block" aria-hidden="true" />
                  <span>{COPY.designSupport.eyebrow[language]}</span>
                </div>

                <h2
                  id="opt3-designer-heading"
                  className="text-3xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.04em] leading-[1.08] text-[#FAF8F5] text-balance"
                >
                  {COPY.designSupport.heading[language]}
                </h2>

                <p className="mt-5 max-w-xl text-sm sm:text-base text-[#FAF8F5]/75 leading-relaxed">
                  {COPY.designSupport.description[language]}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    onOpenConsultation(language === 'ar' ? 'استشارة تصميم' : 'Design support')
                  }
                  className="mt-8 inline-flex items-center gap-3 bg-[#FAF8F5] text-[#18241E] px-6 py-3.5 rounded-full text-xs font-medium hover:bg-[#EFEBE3] transition-colors whitespace-nowrap"
                >
                  <span>{COPY.cta.workWithDesigner[language]}</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Featured Projects 2x2 Grid + Right Text Block */}
        <section id="opt3-projects" className="bg-[#18241E] py-14 sm:py-20 lg:py-24">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {FEATURED_PROJECTS.map((project) => (
                  <button
                    key={project.slug}
                    type="button"
                    onClick={() => handleSelectProject(project)}
                    className="group relative aspect-[4/4.3] w-full overflow-hidden bg-[#25372F] text-start border border-[#FAF8F5]/10 hover:border-[#B69267]/50 transition-colors"
                  >
                    <img
                      src={project.image}
                      alt={project.title[language]}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#18241E] via-[#18241E]/25 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-x-4 bottom-4">
                      <div className="text-sm font-semibold text-[#FAF8F5]">
                        {project.title[language]}
                      </div>
                      <div className="text-[11px] text-[#FAF8F5]/75 mt-0.5">
                        {project.meta[language]}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between space-y-12">
                <div>
                  <div className="inline-flex items-center gap-2.5 text-xs text-[#FAF8F5]/85 mb-4">
                    <span className="h-2.5 w-2.5 bg-[#B69267] rotate-45 inline-block" aria-hidden="true" />
                    <span>{COPY.sections.featuredProjects[language]}</span>
                  </div>
                  <h2 className="text-3xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.04em] leading-[1.06] text-[#FAF8F5]">
                    {language === 'ar'
                      ? '228+ مشروعاً معلماً في البحرين والسعودية'
                      : '228+ landmark projects behind ELAMES'}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#FAF8F5]/12">
                  <div>
                    <h3 className="text-sm font-semibold text-[#FAF8F5]">
                      {language === 'ar' ? 'الضيافة والفلل الخاصة' : 'Hospitality & Residences'}
                    </h3>
                    <p className="mt-2 text-xs text-[#FAF8F5]/70 leading-relaxed">
                      {language === 'ar'
                        ? 'من منتجعات البحر الأحمر إلى الفنادق الفاخرة والفلل الخاصة، نوفر كل تفاصيل التشطيب بدقة.'
                        : 'Every material package is curated to deliver enduring quality across luxury hotels, towers, and private villas.'}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#FAF8F5]">
                      {language === 'ar' ? 'خبرة إيلامس وبي كون' : 'ELAMES & BCON Execution'}
                    </h3>
                    <p className="mt-2 text-xs text-[#FAF8F5]/70 leading-relaxed">
                      {language === 'ar'
                        ? 'مدعومون بأكثر من 50 عاماً من الخبرة ومصنع الرخام والمطابخ في المعامير وتركيب بي كون.'
                        : "Backed by over 50 years of heritage, Ma'ameer in-house marble & kitchen fabrication, and installation by BCON."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Begin a Project / Consultation CTA */}
        <section
          id="opt3-consultation"
          aria-labelledby="opt3-consultation-heading"
          className="bg-[#18241E] py-14 sm:py-20 lg:py-24 border-t border-[#FAF8F5]/10"
        >
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center justify-center gap-2.5 text-xs text-[#FAF8F5]/85 mb-4">
                <span className="h-2.5 w-2.5 bg-[#B69267] rotate-45 inline-block" aria-hidden="true" />
                <span>{COPY.beginProject.eyebrow[language]}</span>
              </div>

              <h2
                id="opt3-consultation-heading"
                className="text-3xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.04em] leading-[1.08] text-[#FAF8F5] text-balance"
              >
                {COPY.beginProject.heading[language]}
              </h2>

              <p className="mt-5 max-w-xl mx-auto text-sm sm:text-base text-[#FAF8F5]/75 leading-relaxed">
                {COPY.beginProject.description[language]}
              </p>

              <button
                type="button"
                onClick={() => onOpenConsultation('')}
                className="mt-8 inline-flex items-center gap-3 bg-[#FAF8F5] text-[#18241E] px-7 py-3.5 rounded-full text-xs font-medium hover:bg-[#EFEBE3] transition-colors whitespace-nowrap"
              >
                <span>{COPY.cta.requestConsultation[language]}</span>
                <span className="h-1.5 w-1.5 bg-[#B69267] inline-block" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </main>

      <Option3Footer
        language={language}
        onNavigate={handleNavigate}
        onSelectCategory={onSelectCategory}
      />
    </div>
  );
}
