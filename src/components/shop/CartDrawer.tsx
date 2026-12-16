import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, ClipboardList, Minus, Plus, Trash2, X } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import type { Language } from '../../data/elamesData';

interface CartDrawerProps {
  language: Language;
}

export function CartDrawer({ language }: CartDrawerProps) {
  const {
    cart,
    orders,
    cartOpen,
    setCartOpen,
    setCheckoutOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotalBHD,
    currency,
    setCurrency,
    formatPrice,
    setQuickViewProduct,
  } = useShop();

  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCartOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cartOpen, setCartOpen]);

  if (!cartOpen) return null;

  const getLocalizedFinish = (
    finishes: Record<Language, string[]>,
    finishEn: string,
  ) => {
    const idx = finishes.en.indexOf(finishEn);
    if (idx === -1) return finishEn;
    return finishes[language][idx] ?? finishEn;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#18241E]/75 backdrop-blur-sm"
      onClick={() => setCartOpen(false)}
    >
      <div
        className="w-full max-w-md bg-[#FAF8F5] text-[#1A1E1C] h-full flex flex-col border-s border-[#E0DBD1]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E0DBD1] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ClipboardList className="h-4 w-4 text-[#25372F]" />
            <h2
              id="cart-drawer-title"
              className="text-sm font-medium uppercase tracking-[0.16em] text-[#25372F]"
            >
              {language === 'ar' ? 'قائمة عرض السعر' : 'Quote & Order'} ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center border border-[#E0DBD1] bg-white p-0.5" dir="ltr">
              {(['BHD', 'SAR'] as const).map((curr) => (
                <button
                  key={curr}
                  type="button"
                  onClick={() => setCurrency(curr)}
                  className={`px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] ${
                    currency === curr
                      ? 'bg-[#25372F] text-[#FAF8F5]'
                      : 'text-[#5D6460]'
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setCartOpen(false)}
              aria-label={language === 'ar' ? 'إغلاق' : 'Close'}
              className="h-9 w-9 grid place-items-center text-[#5D6460] hover:text-[#25372F]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Cart Items & Recent Orders */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-12">
              <ClipboardList className="h-10 w-10 text-[#B69267] mb-4" strokeWidth={1.25} />
              <p className="text-base font-normal text-[#25372F]">
                {language === 'ar' ? 'قائمة عرض السعر فارغة.' : 'Your ELAMES quote list is empty.'}
              </p>
              <p className="mt-2 text-xs text-[#5D6460] max-w-xs leading-relaxed">
                {language === 'ar'
                  ? 'استكشف مجموعات الحمامات والمطابخ والرخام لإضافتها إلى طلب عرض السعر.'
                  : 'Explore our marble, bathroom, kitchen, and architectural collections to build your quote or order.'}
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-[#5D6460]">
                <span>
                  {language === 'ar' ? 'المواد المختارة' : 'Selected Materials'}
                </span>
                <button
                  type="button"
                  onClick={clearCart}
                  className="hover:text-[#9e2a2b] transition-colors underline underline-offset-4"
                >
                  {language === 'ar' ? 'مسح الكل' : 'Clear All'}
                </button>
              </div>

              {cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.finish}`}
                  className="flex gap-4 pb-5 border-b border-[#E0DBD1]"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      setQuickViewProduct(item.product);
                    }}
                    className="h-24 w-20 shrink-0 overflow-hidden bg-[#EAE5DC]"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name[language]}
                      className="h-full w-full object-cover"
                    />
                  </button>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setCartOpen(false);
                            setQuickViewProduct(item.product);
                          }}
                          className="text-start min-w-0"
                        >
                          <h3 className="text-sm font-medium text-[#25372F] hover:text-[#755838] leading-snug truncate">
                            {item.product.name[language]}
                          </h3>
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.product.id, item.finish)}
                          aria-label="Remove item"
                          className="text-[#5D6460] hover:text-[#9e2a2b] transition-colors shrink-0"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#5D6460]">
                        {item.product.brand} · {getLocalizedFinish(item.product.finishes, item.finish)}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="flex items-center border border-[#E0DBD1] bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.finish, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="h-8 w-8 grid place-items-center text-[#25372F] hover:bg-[#EFEBE3]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.finish, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="h-8 w-8 grid place-items-center text-[#25372F] hover:bg-[#EFEBE3]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="text-sm font-medium text-[#25372F] tabular-nums">
                        {formatPrice(item.product.priceBHD * item.quantity, language)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}

          {orders.length > 0 && (
            <div className="pt-4 border-t border-[#E0DBD1] space-y-3">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[#755838] font-medium">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>
                  {language === 'ar'
                    ? `الطلبات المرسلة (${orders.length})`
                    : `Recent Orders & Quotes (${orders.length})`}
                </span>
              </div>

              <div className="space-y-2.5">
                {orders.slice(0, 3).map((ord) => (
                  <div
                    key={ord.orderNumber}
                    className="bg-white border border-[#E0DBD1] p-3 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between font-medium text-[#25372F]">
                      <span className="tabular-nums">{ord.orderNumber}</span>
                      <span className="tabular-nums">{formatPrice(ord.totalBHD, language)}</span>
                    </div>
                    <div className="text-[11px] text-[#5D6460] flex items-center justify-between gap-2">
                      <span className="truncate">
                        {ord.items.length}{' '}
                        {language === 'ar' ? 'منتج' : ord.items.length === 1 ? 'item' : 'items'} ·{' '}
                        {ord.fulfillment === 'pickup'
                          ? language === 'ar'
                            ? 'المعامير'
                            : "Ma'ameer Pickup"
                          : ord.country}
                      </span>
                      {ord.includeBconInstallation && (
                        <span className="text-[10px] text-[#755838] shrink-0">
                          {language === 'ar' ? '+ بي كون' : '+BCON'}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-[#E0DBD1] bg-white space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#5D6460]">
                {language === 'ar' ? 'المجموع الفرعي' : 'Subtotal'}
              </span>
              <span className="text-lg font-medium text-[#25372F] tabular-nums">
                {formatPrice(subtotalBHD, language)}
              </span>
            </div>

            <p className="text-[11px] text-[#5D6460]">
              {language === 'ar'
                ? 'التوصيل متاح في البحرين والسعودية أو الاستلام من معرض المعامير.'
                : "Delivery across Bahrain & K.S.A. or pickup from Ma'ameer Showroom calculated at checkout."}
            </p>

            <button
              type="button"
              onClick={() => {
                setCartOpen(false);
                setCheckoutOpen(true);
              }}
              className="w-full py-4 inline-flex items-center justify-center gap-3 bg-[#25372F] text-[#FAF8F5] text-[11px] uppercase tracking-[0.18em] rounded-none hover:bg-[#18241E] transition-colors"
            >
              <span>{language === 'ar' ? 'إتمام الطلب' : 'Proceed to Checkout'}</span>
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
