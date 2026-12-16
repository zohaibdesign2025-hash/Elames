import { useEffect, useState } from 'react';
import { Bookmark, Check, ClipboardList, Minus, Plus, X } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import type { Language } from '../../data/elamesData';

interface ProductQuickViewModalProps {
  language: Language;
}

export function ProductQuickViewModal({ language }: ProductQuickViewModalProps) {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    setCartOpen,
    toggleWishlist,
    isWishlisted,
    currency,
    setCurrency,
    formatPrice,
  } = useShop();

  const [selectedFinishIdx, setSelectedFinishIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedFinishIdx(0);
    setQuantity(1);
    setJustAdded(false);
  }, [quickViewProduct?.id]);

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickViewProduct(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quickViewProduct, setQuickViewProduct]);

  if (!quickViewProduct) return null;

  const finishes = quickViewProduct.finishes[language];
  const selectedFinish = finishes[selectedFinishIdx] ?? finishes[0];
  const saved = isWishlisted(quickViewProduct.id);

  const handleAdd = () => {
    addToCart(quickViewProduct, quickViewProduct.finishes.en[selectedFinishIdx] ?? quickViewProduct.finishes.en[0], quantity);
    setJustAdded(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#18241E]/80 backdrop-blur-sm p-4"
      onClick={() => setQuickViewProduct(null)}
    >
      <div
        className="relative w-full max-w-4xl bg-[#FAF8F5] text-[#1A1E1C] border border-[#E0DBD1] grid grid-cols-1 md:grid-cols-12 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label={language === 'ar' ? 'إغلاق' : 'Close'}
          className="absolute top-4 end-4 z-10 h-10 w-10 grid place-items-center bg-[#FAF8F5]/90 text-[#25372F] hover:text-[#755838] transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image */}
        <div className="md:col-span-6 bg-[#EAE5DC] aspect-square md:aspect-auto md:min-h-[480px] overflow-hidden">
          <img
            src={quickViewProduct.image}
            alt={quickViewProduct.name[language]}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Details */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#755838] font-medium">
                {quickViewProduct.brand} · {quickViewProduct.sku}
              </span>

              <div className="flex items-center gap-1 border border-[#E0DBD1] bg-white p-0.5" dir="ltr">
                {(['BHD', 'SAR'] as const).map((curr) => (
                  <button
                    key={curr}
                    type="button"
                    onClick={() => setCurrency(curr)}
                    className={`px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] transition-colors ${
                      currency === curr
                        ? 'bg-[#25372F] text-[#FAF8F5]'
                        : 'text-[#5D6460] hover:text-[#25372F]'
                    }`}
                  >
                    {curr}
                  </button>
                ))}
              </div>
            </div>

            <h2
              id="quick-view-title"
              className="mt-3 text-2xl sm:text-[1.75rem] font-light tracking-[-0.02em] text-[#25372F] leading-snug"
            >
              {quickViewProduct.name[language]}
            </h2>

            <div className="mt-2 flex items-baseline gap-2.5">
              <span className="text-xl font-medium text-[#25372F] tabular-nums">
                {formatPrice(quickViewProduct.priceBHD, language)}
              </span>
              <span className="text-xs text-[#5D6460]">
                / {quickViewProduct.unit[language]}
              </span>
            </div>

            <p className="mt-4 text-sm text-[#5D6460] leading-relaxed">
              {quickViewProduct.description[language]}
            </p>

            {/* Specs */}
            <div className="mt-5 pt-4 border-t border-[#E0DBD1] grid grid-cols-2 gap-3 text-xs">
              <div>
                <div className="text-[10px] uppercase tracking-[0.16em] text-[#5D6460]">
                  {language === 'ar' ? 'المصدر' : 'Origin'}
                </div>
                <div className="mt-1 text-[#25372F] font-medium">
                  {quickViewProduct.origin[language]}
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.16em] text-[#5D6460]">
                  {language === 'ar' ? 'الأبعاد' : 'Dimensions'}
                </div>
                <div className="mt-1 text-[#25372F] font-medium tabular-nums" dir="ltr">
                  {quickViewProduct.dimensions}
                </div>
              </div>
            </div>

            {/* Finish Selector */}
            <div className="mt-5">
              <div className="text-[10px] uppercase tracking-[0.18em] text-[#5D6460] mb-2">
                {language === 'ar' ? 'التشطيب المختار:' : 'Select Finish:'}{' '}
                <span className="text-[#25372F] font-medium">{selectedFinish}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {finishes.map((finish, idx) => (
                  <button
                    key={finish}
                    type="button"
                    onClick={() => setSelectedFinishIdx(idx)}
                    className={`px-3 py-2 text-xs border transition-colors rounded-none ${
                      selectedFinishIdx === idx
                        ? 'bg-[#25372F] text-[#FAF8F5] border-[#25372F]'
                        : 'bg-white text-[#25372F] border-[#E0DBD1] hover:border-[#25372F]'
                    }`}
                  >
                    {finish}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quantity + Actions */}
          <div className="mt-7 pt-5 border-t border-[#E0DBD1] space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-[#E0DBD1] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="h-11 w-10 grid place-items-center text-[#25372F] hover:bg-[#EFEBE3]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="h-11 w-10 grid place-items-center text-[#25372F] hover:bg-[#EFEBE3]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 h-11 inline-flex items-center justify-center gap-2 bg-[#25372F] text-[#FAF8F5] text-[11px] uppercase tracking-[0.18em] rounded-none hover:bg-[#18241E] transition-colors"
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4 text-[#B69267]" />
                    <span>{language === 'ar' ? 'تمت الإضافة' : 'Added to Quote'}</span>
                  </>
                ) : (
                  <>
                    <ClipboardList className="h-4 w-4" />
                    <span>{language === 'ar' ? 'أضف إلى عرض السعر' : 'Add to Quote'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(quickViewProduct.id)}
                aria-label={saved ? 'Remove from saved' : 'Save product'}
                className={`h-11 w-11 grid place-items-center border transition-colors ${
                  saved
                    ? 'bg-[#B69267] text-[#1A1E1C] border-[#B69267]'
                    : 'bg-white text-[#25372F] border-[#E0DBD1] hover:border-[#25372F]'
                }`}
              >
                <Bookmark className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} />
              </button>
            </div>

            {justAdded && (
              <button
                type="button"
                onClick={() => {
                  setQuickViewProduct(null);
                  setCartOpen(true);
                }}
                className="w-full py-2.5 border border-[#25372F] text-[#25372F] text-[11px] uppercase tracking-[0.18em] hover:bg-[#EFEBE3] transition-colors"
              >
                {language === 'ar' ? 'عرض قائمة التسعير وإتمام الطلب' : 'View Quote & Checkout'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
