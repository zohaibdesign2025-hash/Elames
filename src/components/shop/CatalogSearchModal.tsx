import { useEffect, useState } from 'react';
import { Bookmark, Check, ClipboardList, Search, X } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import {
  CATALOG_PRODUCTS,
  CATALOG_TABS,
  type CatalogProduct,
  type CategorySlug,
} from '../../data/elamesCatalog';
import type { Language } from '../../data/elamesData';

interface CatalogSearchModalProps {
  language: Language;
}

export function CatalogSearchModal({ language }: CatalogSearchModalProps) {
  const {
    searchOpen,
    setSearchOpen,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
    currency,
    setCurrency,
    formatPrice,
  } = useShop();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | CategorySlug>('all');
  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen, setSearchOpen]);

  if (!searchOpen) return null;

  const normalized = query.trim().toLowerCase();
  const filtered = CATALOG_PRODUCTS.filter((p) => {
    const matchesCat = activeCategory === 'all' || p.category === activeCategory;
    if (!matchesCat) return false;
    if (!normalized) return true;
    return (
      p.name.en.toLowerCase().includes(normalized) ||
      p.name.ar.includes(normalized) ||
      p.brand.toLowerCase().includes(normalized) ||
      p.sku.toLowerCase().includes(normalized)
    );
  });

  const handleQuickAdd = (product: CatalogProduct) => {
    addToCart(product, product.finishes.en[0], 1);
    setAddedId(product.id);
    window.setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr));
    }, 1400);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={language === 'ar' ? 'بحث في الكتالوج' : 'Catalog search'}
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#18241E]/80 backdrop-blur-sm p-4 pt-10 sm:pt-16"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-4xl bg-[#FAF8F5] text-[#1A1E1C] border border-[#E0DBD1] p-6 sm:p-8 max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 pb-4 border-b border-[#E0DBD1]">
          <Search className="h-4 w-4 text-[#5D6460] shrink-0" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              language === 'ar'
                ? 'ابحث باسم المنتج أو العلامة التجارية (مثلاً: Salvatori, SieMatic, VitrA)...'
                : 'Search products, brands, or SKUs (e.g. Salvatori, SieMatic, VitrA)...'
            }
            className="flex-1 bg-transparent text-sm text-[#1A1E1C] placeholder:text-[#5D6460] focus:outline-none"
          />

          <div className="flex items-center border border-[#E0DBD1] bg-white p-0.5 shrink-0" dir="ltr">
            {(['BHD', 'SAR'] as const).map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => setCurrency(curr)}
                className={`px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] transition-colors ${
                  currency === curr
                    ? 'bg-[#25372F] text-[#FAF8F5]'
                    : 'text-[#5D6460] hover:text-[#25372F]'
                }`}
              >
                {curr}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label={language === 'ar' ? 'إغلاق' : 'Close'}
            className="h-9 w-9 grid place-items-center text-[#5D6460] hover:text-[#25372F]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 pb-4 border-b border-[#E0DBD1]">
          {CATALOG_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategory(tab.id)}
              className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] border transition-colors ${
                activeCategory === tab.id
                  ? 'bg-[#25372F] text-[#FAF8F5] border-[#25372F]'
                  : 'bg-white text-[#5D6460] border-[#E0DBD1] hover:border-[#25372F] hover:text-[#25372F]'
              }`}
            >
              {tab.label[language]}
            </button>
          ))}
        </div>

        <div className="mt-5 flex-1 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.length === 0 ? (
            <div className="col-span-full py-12 text-center text-sm text-[#5D6460]">
              {language === 'ar' ? 'لم يتم العثور على منتجات مطابقة.' : 'No matching products found.'}
            </div>
          ) : (
            filtered.map((product) => {
              const saved = isWishlisted(product.id);
              const isAdded = addedId === product.id;

              return (
                <div
                  key={product.id}
                  className="bg-white border border-[#E0DBD1] p-3 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE5DC] mb-3 group">
                      <button
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          setQuickViewProduct(product);
                        }}
                        className="block h-full w-full"
                      >
                        <img
                          src={product.image}
                          alt={product.name[language]}
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        aria-label={saved ? 'Remove from saved' : 'Save material'}
                        className={`absolute top-2 end-2 h-8 w-8 grid place-items-center border transition-colors ${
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
                      onClick={() => {
                        setSearchOpen(false);
                        setQuickViewProduct(product);
                      }}
                      className="text-start w-full"
                    >
                      <div className="text-[10px] uppercase tracking-[0.16em] text-[#755838]">
                        {product.brand}
                      </div>
                      <div className="mt-1 text-sm font-medium text-[#25372F] line-clamp-1">
                        {product.name[language]}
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
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] uppercase tracking-[0.14em] transition-colors ${
                        isAdded
                          ? 'bg-[#B69267] text-[#1A1E1C]'
                          : 'bg-[#25372F] text-[#FAF8F5] hover:bg-[#18241E]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>{language === 'ar' ? 'تمت الإضافة' : 'Added'}</span>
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
            })
          )}
        </div>
      </div>
    </div>
  );
}
