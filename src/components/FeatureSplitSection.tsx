import { useState } from 'react';
import { Bookmark, Check, ClipboardList } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { CATALOG_PRODUCTS, type CatalogProduct } from '../data/elamesCatalog';
import { COPY, PRODUCT_CATEGORIES, type Language } from '../data/elamesData';

interface FeatureSplitSectionProps {
  language: Language;
  onDiscoverAll: () => void;
}

const FEATURED_PRODUCT_IDS = [
  'elames-walkin-wardrobe',
  'florim-large-porcelain',
  'slamp-amber-pendant',
  'euroart-architectural-handle',
];

export function FeatureSplitSection({
  language,
  onDiscoverAll,
}: FeatureSplitSectionProps) {
  const { setQuickViewProduct, addToCart, toggleWishlist, isWishlisted, formatPrice } =
    useShop();
  const [addedId, setAddedId] = useState<string | null>(null);

  const featuredProducts = FEATURED_PRODUCT_IDS.map((id) =>
    CATALOG_PRODUCTS.find((p) => p.id === id),
  ).filter((p): p is CatalogProduct => Boolean(p));

  const handleQuickAdd = (product: CatalogProduct) => {
    addToCart(product, product.finishes.en[0], 1);
    setAddedId(product.id);
    window.setTimeout(() => {
      setAddedId((prev) => (prev === product.id ? null : prev));
    }, 1400);
  };

  return (
    <section className="bg-[#EFEBE3] mb-16 lg:mb-20">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left full-bleed architectural stone showcase */}
        <div className="relative min-h-[340px] lg:min-h-[760px] bg-[#EAE5DC] overflow-hidden">
          <img
            src="/assets/elames/cat-marble.jpg"
            alt={PRODUCT_CATEGORIES[2].title[language]}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Right centered 2x2 white shoppable product card grid matching Marble Trend */}
        <div className="py-12 lg:py-16 px-6 sm:px-10 flex flex-col justify-center items-center text-center">
          <div className="max-w-xl mx-auto">
            <div className="text-xs lg:text-sm font-medium uppercase tracking-[-0.01em] text-[#755838] mb-3">
              {COPY.feature.eyebrow[language]}
            </div>

            <h2 className="text-2xl lg:text-[2.25rem] font-medium leading-[1.2] tracking-[-0.01em] text-[#25372F] mb-3 text-balance">
              {COPY.feature.heading[language]}
            </h2>

            <p className="text-xs lg:text-sm leading-[1.6] text-[#5D6460] mb-10 px-2">
              {COPY.feature.description[language]}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[550px] w-full mb-10">
            {featuredProducts.map((product) => {
              const saved = isWishlisted(product.id);
              const isAdded = addedId === product.id;

              return (
                <div
                  key={product.id}
                  className="group relative bg-white p-3.5 pb-4 text-start transition-transform duration-300 hover:-translate-y-1 rounded-none flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-square w-full overflow-hidden bg-[#FAF8F5] mb-3">
                      <button
                        type="button"
                        onClick={() => setQuickViewProduct(product)}
                        aria-label={`${product.name[language]} Quick View`}
                        className="block h-full w-full"
                      >
                        <img
                          src={product.image}
                          alt={product.name[language]}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        aria-label={saved ? 'Remove from saved' : 'Save product'}
                        className={`absolute top-2.5 end-2.5 h-8 w-8 grid place-items-center border transition-colors ${
                          saved
                            ? 'bg-[#B69267] text-[#1A1E1C] border-[#B69267]'
                            : 'bg-white/90 text-[#25372F] border-[#E0DBD1] hover:border-[#25372F]'
                        }`}
                      >
                        <Bookmark className="h-3.5 w-3.5" fill={saved ? 'currentColor' : 'none'} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setQuickViewProduct(product)}
                      className="text-start w-full"
                    >
                      <div className="text-sm font-medium text-[#25372F] line-clamp-1">
                        {product.name[language]}
                      </div>
                      <div className="text-xs font-normal tracking-[0.03em] text-[#5D6460] mt-0.5 line-clamp-1">
                        {product.subtitle[language]}
                      </div>
                    </button>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-[#E0DBD1] flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#25372F] tabular-nums">
                      {formatPrice(product.priceBHD, language)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#25372F] text-[#FAF8F5] text-[10px] font-medium uppercase tracking-[0.12em] rounded-none hover:bg-[#18241E] transition-colors whitespace-nowrap"
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3 w-3 text-[#B69267]" />
                          <span>{language === 'ar' ? 'تم' : 'Added'}</span>
                        </>
                      ) : (
                        <>
                          <ClipboardList className="h-3 w-3" />
                          <span>{language === 'ar' ? 'أضف للعرض' : 'Add to Quote'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onDiscoverAll}
            className="text-xs font-medium text-[#25372F] pb-1 border-b border-[#25372F] hover:opacity-70 transition-opacity"
          >
            {COPY.cta.discoverCollection[language]}
          </button>
        </div>
      </div>
    </section>
  );
}
