import { useEffect, useState, type FormEvent } from 'react';
import { Check, ShieldCheck, X } from 'lucide-react';
import { useShop, type OrderRecord } from '../../context/ShopContext';
import type { Language } from '../../data/elamesData';

interface CheckoutModalProps {
  language: Language;
}

export function CheckoutModal({ language }: CheckoutModalProps) {
  const {
    cart,
    checkoutOpen,
    setCheckoutOpen,
    subtotalBHD,
    placeOrder,
    formatPrice,
    orders,
  } = useShop();

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState<'Bahrain' | 'Saudi Arabia'>('Bahrain');
  const [address, setAddress] = useState('');
  const [fulfillment, setFulfillment] = useState<'delivery' | 'pickup'>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'benefit' | 'bank' | 'corporate'>('card');
  const [includeBcon, setIncludeBcon] = useState(false);
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (checkoutOpen) {
      setError('');
      setConfirmedOrder(null);
    }
  }, [checkoutOpen]);

  useEffect(() => {
    if (!checkoutOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCheckoutOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [checkoutOpen, setCheckoutOpen]);

  if (!checkoutOpen) return null;

  const installationFeeBHD = includeBcon ? Math.round(subtotalBHD * 0.12) : 0;
  const totalBHD = subtotalBHD + installationFeeBHD;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      setError(
        language === 'ar'
          ? 'قائمة عرض السعر فارغة. أضف منتجاً واحداً على الأقل.'
          : 'Your quote list is empty. Please add at least one item before checking out.',
      );
      return;
    }
    if (!customerName.trim()) {
      setError(language === 'ar' ? 'يرجى إدخال الاسم الكامل.' : 'Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(language === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.');
      return;
    }
    if (!/^[+\d\s()-]{7,}$/.test(phone.trim())) {
      setError(language === 'ar' ? 'يرجى إدخال رقم هاتف صحيح.' : 'Please enter a valid phone number.');
      return;
    }
    if (fulfillment === 'delivery' && !address.trim()) {
      setError(language === 'ar' ? 'يرجى إدخال عنوان التوصيل.' : 'Please enter your delivery address.');
      return;
    }

    const order = placeOrder(
      {
        customerName: customerName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        country,
        address: fulfillment === 'pickup' ? "Ma'ameer Showroom, Bahrain" : address.trim(),
        fulfillment,
        paymentMethod,
      },
      includeBcon,
    );
    setError('');
    setConfirmedOrder(order);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#18241E]/80 backdrop-blur-sm p-4"
      onClick={() => setCheckoutOpen(false)}
    >
      <div
        className="relative w-full max-w-3xl bg-[#FAF8F5] text-[#1A1E1C] border border-[#E0DBD1] p-6 sm:p-8 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setCheckoutOpen(false)}
          aria-label={language === 'ar' ? 'إغلاق' : 'Close'}
          className="absolute top-5 end-5 h-10 w-10 grid place-items-center text-[#5D6460] hover:text-[#25372F]"
        >
          <X className="h-5 w-5" />
        </button>

        {confirmedOrder ? (
          <div className="py-4 space-y-6">
            <div className="flex items-center gap-3 text-[#25372F]">
              <div className="h-10 w-10 bg-[#25372F] text-[#FAF8F5] grid place-items-center">
                <Check className="h-5 w-5 text-[#B69267]" />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#755838]">
                  {language === 'ar' ? 'تأكيد الطلب' : 'Order Confirmed'}
                </div>
                <h2 id="checkout-title" className="text-2xl font-light text-[#25372F] tabular-nums">
                  {confirmedOrder.orderNumber}
                </h2>
              </div>
            </div>

            <p className="text-sm text-[#5D6460] leading-relaxed">
              {language === 'ar'
                ? 'تم استلام طلبك بنجاح. سيتواصل معك فريق إيلامس لتنسيق التوريد والتسليم.'
                : 'Thank you for your order with ELAMES. Our sales and logistics team will follow up with dispatch and specification confirmation.'}
            </p>

            <div className="border border-[#E0DBD1] bg-white p-5 space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-[#5D6460]">{language === 'ar' ? 'العميل' : 'Customer'}</span>
                <span className="font-medium text-[#25372F]">{confirmedOrder.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5D6460]">{language === 'ar' ? 'الاستلام' : 'Fulfillment'}</span>
                <span className="font-medium text-[#25372F]">{confirmedOrder.address}</span>
              </div>
              <div className="pt-2 border-t border-[#E0DBD1] space-y-1.5">
                {confirmedOrder.items.map((item) => (
                  <div key={`${item.sku}-${item.finish}`} className="flex justify-between">
                    <span>
                      {item.name} × {item.quantity} ({item.finish})
                    </span>
                    <span className="tabular-nums font-medium">
                      {formatPrice(item.priceBHD * item.quantity, language)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t border-[#E0DBD1] flex justify-between text-sm font-medium text-[#25372F]">
                <span>{language === 'ar' ? 'الإجمالي' : 'Total'}</span>
                <span className="tabular-nums">{formatPrice(confirmedOrder.totalBHD, language)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setCheckoutOpen(false)}
              className="px-7 py-3.5 bg-[#25372F] text-[#FAF8F5] text-[11px] uppercase tracking-[0.18em] rounded-none"
            >
              {language === 'ar' ? 'العودة إلى الموقع' : 'Return to Storefront'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-[#755838] font-medium">
                {language === 'ar' ? 'إتمام الشراء' : 'ELAMES Checkout'}
              </div>
              <h2
                id="checkout-title"
                className="mt-2 text-2xl font-light tracking-[-0.02em] text-[#25372F]"
              >
                {language === 'ar' ? 'تفاصيل الطلب والتسليم' : 'Order & Delivery Details'}
              </h2>
            </div>

            {error && (
              <div role="alert" className="border border-[#9e2a2b]/40 bg-[#9e2a2b]/5 px-4 py-3 text-xs text-[#9e2a2b]">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5D6460] mb-1">
                      {language === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full border border-[#E0DBD1] bg-white px-3 py-2.5 text-sm rounded-none focus:outline-none focus:border-[#25372F]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5D6460] mb-1">
                      {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      dir="ltr"
                      className="w-full border border-[#E0DBD1] bg-white px-3 py-2.5 text-sm rounded-none focus:outline-none focus:border-[#25372F]"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5D6460] mb-1">
                      {language === 'ar' ? 'رقم الهاتف' : 'Phone'}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      dir="ltr"
                      placeholder="+973"
                      className="w-full border border-[#E0DBD1] bg-white px-3 py-2.5 text-sm rounded-none focus:outline-none focus:border-[#25372F]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5D6460] mb-1">
                      {language === 'ar' ? 'الدولة' : 'Country'}
                    </label>
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value as 'Bahrain' | 'Saudi Arabia')}
                      className="w-full border border-[#E0DBD1] bg-white px-3 py-2.5 text-sm rounded-none focus:outline-none focus:border-[#25372F]"
                    >
                      <option value="Bahrain">{language === 'ar' ? 'مملكة البحرين' : 'Bahrain'}</option>
                      <option value="Saudi Arabia">{language === 'ar' ? 'المملكة العربية السعودية' : 'Saudi Arabia'}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-[#5D6460] mb-2">
                    {language === 'ar' ? 'طريقة الاستلام' : 'Fulfillment Method'}
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setFulfillment('delivery')}
                      className={`py-2.5 px-3 text-xs border text-start transition-colors ${
                        fulfillment === 'delivery'
                          ? 'border-[#25372F] bg-[#25372F] text-[#FAF8F5]'
                          : 'border-[#E0DBD1] bg-white text-[#25372F]'
                      }`}
                    >
                      {language === 'ar' ? 'توصيل للموقع' : 'Site / Home Delivery'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment('pickup')}
                      className={`py-2.5 px-3 text-xs border text-start transition-colors ${
                        fulfillment === 'pickup'
                          ? 'border-[#25372F] bg-[#25372F] text-[#FAF8F5]'
                          : 'border-[#E0DBD1] bg-white text-[#25372F]'
                      }`}
                    >
                      {language === 'ar' ? 'استلام من المعامير' : "Ma'ameer Showroom Pickup"}
                    </button>
                  </div>
                </div>

                {fulfillment === 'delivery' && (
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5D6460] mb-1">
                      {language === 'ar' ? 'العنوان التفصيلي' : 'Delivery Address (Block / Road / Building)'}
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full border border-[#E0DBD1] bg-white px-3 py-2.5 text-sm rounded-none focus:outline-none focus:border-[#25372F]"
                      required
                    />
                  </div>
                )}

                <div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-[#5D6460] mb-2">
                    {language === 'ar' ? 'طريقة الدفع' : 'Payment Method'}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        ['card', { en: 'Credit / Debit Card', ar: 'بطاقة ائتمان' }],
                        ['benefit', { en: 'BenefitPay (Bahrain)', ar: 'بنفت باي' }],
                        ['bank', { en: 'Bank Transfer', ar: 'تحويل بنكي' }],
                        ['corporate', { en: 'Corporate PO / Invoice', ar: 'فاتورة شركات' }],
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setPaymentMethod(id)}
                        className={`py-2.5 px-3 text-xs border text-start transition-colors ${
                          paymentMethod === id
                            ? 'border-[#25372F] bg-[#EFEBE3] text-[#25372F] font-medium'
                            : 'border-[#E0DBD1] bg-white text-[#5D6460]'
                        }`}
                      >
                        {label[language]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-5 bg-white border border-[#E0DBD1] p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <h3 className="text-xs uppercase tracking-[0.18em] text-[#25372F] font-medium pb-2 border-b border-[#E0DBD1]">
                    {language === 'ar' ? 'ملخص الطلب' : 'Order Summary'}
                  </h3>

                  <div className="space-y-2.5 max-h-44 overflow-y-auto text-xs">
                    {cart.map((item) => (
                      <div key={`${item.product.id}-${item.finish}`} className="flex justify-between gap-2">
                        <span className="text-[#5D6460] truncate">
                          {item.product.name[language]} × {item.quantity}
                        </span>
                        <span className="font-medium text-[#25372F] tabular-nums shrink-0">
                          {formatPrice(item.product.priceBHD * item.quantity, language)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <label className="flex items-start gap-2.5 pt-3 border-t border-[#E0DBD1] cursor-pointer text-xs">
                    <input
                      type="checkbox"
                      checked={includeBcon}
                      onChange={(e) => setIncludeBcon(e.target.checked)}
                      className="mt-0.5 accent-[#25372F]"
                    />
                    <span className="text-[#5D6460] leading-snug">
                      <strong className="text-[#25372F] font-medium">
                        {language === 'ar' ? 'إضافة التركيب بواسطة بي كون (+12%)' : 'Add Installation by BCON (+12%)'}
                      </strong>
                      <br />
                      {language === 'ar'
                        ? 'تثبيت وتشطيب وإشراف موقعي في البحرين.'
                        : 'Site fixing, finishing & supervision in Bahrain.'}
                    </span>
                  </label>
                </div>

                <div className="pt-3 border-t border-[#E0DBD1] space-y-2 text-xs">
                  <div className="flex justify-between text-[#5D6460]">
                    <span>{language === 'ar' ? 'المجموع الفرعي' : 'Subtotal'}</span>
                    <span className="tabular-nums">{formatPrice(subtotalBHD, language)}</span>
                  </div>
                  {includeBcon && (
                    <div className="flex justify-between text-[#5D6460]">
                      <span>{language === 'ar' ? 'تركيب بي كون' : 'BCON Installation'}</span>
                      <span className="tabular-nums">{formatPrice(installationFeeBHD, language)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-medium text-[#25372F] pt-2 border-t border-[#E0DBD1]">
                    <span>{language === 'ar' ? 'الإجمالي' : 'Total'}</span>
                    <span className="tabular-nums">{formatPrice(totalBHD, language)}</span>
                  </div>

                  <button
                    type="submit"
                    className="mt-3 w-full py-3.5 bg-[#25372F] text-[#FAF8F5] text-[11px] uppercase tracking-[0.18em] rounded-none hover:bg-[#18241E] transition-colors"
                  >
                    {language === 'ar' ? 'تأكيد وإرسال الطلب' : 'Place Order'}
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#5D6460] pt-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#755838]" />
                    <span>
                      {orders.length > 0
                        ? `${orders.length} ${language === 'ar' ? 'طلبات سابقة مسجلة' : 'previous order(s) saved'}`
                        : language === 'ar'
                        ? 'مباشر من شركة إيلامس البحرين'
                        : 'Direct from ELAMES Bahrain & K.S.A.'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
