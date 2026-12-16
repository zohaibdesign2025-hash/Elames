import { useEffect } from 'react';
import { Bookmark, ClipboardList, Trash2, X } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { CATALOG_PRODUCTS } from '../../data/elamesCatalog';
import type { Language } from '../../data/elamesData';

interface WishlistDrawerProps {
  language: Language;
}

export function WishlistDrawer({ language }: WishlistDrawerProps) {
  const {
    wishlist,
    wishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    addToCart,
    setCartOpen,
    setQuickViewProduct,
    formatPrice,
  } = useShop();

  useEffect(() => {
    if (!wishlistOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setWishlistOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [wishlistOpen, setWishlistOpen]);

  if (!wishlistOpen) return null;

  const savedProducts = CATALOG_PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wishlist-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#18241E]/75 backdrop-blur-sm"
      onClick={() => setWishlistOpen(false)}
    >
      <div
        className="w-full max-w-md bg-[#FAF8F5] text-[#1A1E1C] h-full flex flex-col border-s border-[#E0DBD1]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#E0DBD1] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bookmark className="h-4 w-4 text-[#755838]" />
            <h2
              id="wishlist-drawer-title"
              className="text-sm font-medium uppercase tracking-[0.16em] text-[#25372F]"
            >
              {language === 'ar' ? 'المواد المحفوظة' : 'Saved Materials'} ({savedProducts.length})
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setWishlistOpen(false)}
            aria-label={language === 'ar' ? 'إغلاق' : 'Close'}
            className="h-9 w-9 grid place-items-center text-[#5D6460] hover:text-[#25372F]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {savedProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <Bookmark className="h-10 w-10 text-[#B69267] mb-4" strokeWidth={1.25} />
              <p className="text-base font-normal text-[#25372F]">
                {language === 'ar' ? 'لا توجد مواد محفوظة بعد.' : 'No saved materials yet.'}
              </p>
              <p className="mt-2 text-xs text-[#5D6460] max-w-xs leading-relaxed">
                {language === 'ar'
                  ? 'اضغط على أيقونة الحفظ في أي منتج لإنشاء قائمة المواد الخاصة بمشروعك.'
                  : 'Select the bookmark icon on any product to build your project specification list.'}
              </p>
            </div>
          ) : (
            savedProducts.map((product) => (
              <div
                key={product.id}
                className="flex gap-4 pb-5 border-b border-[#E0DBD1]"
              >
                <button
                  type="button"
                  onClick={() => {
                    setWishlistOpen(false);
                    setQuickViewProduct(product);
                  }}
                  className="h-24 w-20 shrink-0 overflow-hidden bg-[#EAE5DC]"
                >
                  <img
                    src={product.image}
                    alt={product.name[language]}
                    className="h-full w-full object-cover"
                  />
                </button>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setWishlistOpen(false);
                          setQuickViewProduct(product);
                        }}
                        className="text-start min-w-0"
                      >
                        <h3 className="text-sm font-medium text-[#25372F] hover:text-[#755838] truncate">
                          {product.name[language]}
                        </h3>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        aria-label="Remove saved item"
                        className="text-[#5D6460] hover:text-[#9e2a2b] shrink-0"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs text-[#5D6460] tabular-nums">
                      {product.brand} · {formatPrice(product.priceBHD, language)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      addToCart(product, product.finishes.en[0], 1);
                      setWishlistOpen(false);
                      setCartOpen(true);
                    }}
                    className="mt-3 inline-flex items-center justify-center gap-2 py-2 px-3 bg-[#25372F] text-[#FAF8F5] text-[10px] uppercase tracking-[0.16em] hover:bg-[#18241E] transition-colors self-start"
                  >
                    <ClipboardList className="h-3 w-3" />
                    <span>{language === 'ar' ? 'نقل إلى عرض السعر' : 'Move to Quote'}</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
