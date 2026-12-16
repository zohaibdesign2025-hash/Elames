import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { CatalogProduct } from '../data/elamesCatalog';
import type { Language } from '../data/elamesData';

export type Currency = 'BHD' | 'SAR';

export interface CartItem {
  product: CatalogProduct;
  finish: string;
  quantity: number;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  email: string;
  phone: string;
  country: 'Bahrain' | 'Saudi Arabia';
  address: string;
  fulfillment: 'delivery' | 'pickup';
  paymentMethod: 'card' | 'benefit' | 'bank' | 'corporate';
  includeBconInstallation: boolean;
  currency: Currency;
  subtotalBHD: number;
  installationBHD: number;
  totalBHD: number;
  items: Array<{
    sku: string;
    name: string;
    finish: string;
    quantity: number;
    priceBHD: number;
  }>;
}

interface ShopContextValue {
  cart: CartItem[];
  wishlist: string[];
  orders: OrderRecord[];
  currency: Currency;
  cartOpen: boolean;
  wishlistOpen: boolean;
  checkoutOpen: boolean;
  searchOpen: boolean;
  quickViewProduct: CatalogProduct | null;
  cartCount: number;
  subtotalBHD: number;
  setCurrency: (c: Currency) => void;
  setCartOpen: (v: boolean) => void;
  setWishlistOpen: (v: boolean) => void;
  setCheckoutOpen: (v: boolean) => void;
  setSearchOpen: (v: boolean) => void;
  setQuickViewProduct: (p: CatalogProduct | null) => void;
  addToCart: (product: CatalogProduct, finish?: string, quantity?: number) => void;
  updateQuantity: (productId: string, finish: string, quantity: number) => void;
  removeFromCart: (productId: string, finish: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  placeOrder: (
    details: Omit<
      OrderRecord,
      | 'orderNumber'
      | 'createdAt'
      | 'items'
      | 'subtotalBHD'
      | 'installationBHD'
      | 'totalBHD'
      | 'currency'
      | 'includeBconInstallation'
    >,
    includeBconInstallation: boolean,
  ) => OrderRecord;
  formatPrice: (amountBHD: number, language?: Language) => string;
}

const ShopContext = createContext<ShopContextValue | null>(null);

const CART_STORAGE_KEY = 'elames_cart_v1';
const WISHLIST_STORAGE_KEY = 'elames_wishlist_v1';
const ORDERS_STORAGE_KEY = 'elames_orders_v1';

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [currency, setCurrency] = useState<Currency>('BHD');
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<CatalogProduct | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore storage errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore storage errors
    }
  }, [orders]);

  const addToCart = (product: CatalogProduct, finish?: string, quantity = 1) => {
    const selectedFinish = finish || product.finishes.en[0];
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.product.id === product.id && item.finish === selectedFinish,
      );
      if (idx !== -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { product, finish: selectedFinish, quantity }];
    });
  };

  const updateQuantity = (productId: string, finish: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, finish);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.finish === finish
          ? { ...item, quantity }
          : item,
      ),
    );
  };

  const removeFromCart = (productId: string, finish: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.finish === finish)),
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const subtotalBHD = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.priceBHD * item.quantity, 0),
    [cart],
  );

  const formatPrice = (amountBHD: number, language: Language = 'en') => {
    if (currency === 'SAR') {
      const sar = Math.round(amountBHD * 10);
      return language === 'ar'
        ? `${sar.toLocaleString()} ر.س`
        : `SAR ${sar.toLocaleString()}`;
    }
    return language === 'ar'
      ? `${amountBHD.toLocaleString()} د.ب`
      : `BHD ${amountBHD.toLocaleString()}`;
  };

  const placeOrder: ShopContextValue['placeOrder'] = (details, includeBconInstallation) => {
    const installationBHD = includeBconInstallation ? Math.round(subtotalBHD * 0.12) : 0;
    const totalBHD = subtotalBHD + installationBHD;
    const orderNumber = `ELM-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const record: OrderRecord = {
      ...details,
      orderNumber,
      createdAt: new Date().toISOString(),
      currency,
      includeBconInstallation,
      subtotalBHD,
      installationBHD,
      totalBHD,
      items: cart.map((item) => ({
        sku: item.product.sku,
        name: item.product.name.en,
        finish: item.finish,
        quantity: item.quantity,
        priceBHD: item.product.priceBHD,
      })),
    };
    setOrders((prev) => [record, ...prev]);
    setCart([]);
    return record;
  };

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        orders,
        currency,
        cartOpen,
        wishlistOpen,
        checkoutOpen,
        searchOpen,
        quickViewProduct,
        cartCount,
        subtotalBHD,
        setCurrency,
        setCartOpen,
        setWishlistOpen,
        setCheckoutOpen,
        setSearchOpen,
        setQuickViewProduct,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        placeOrder,
        formatPrice,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used inside ShopProvider');
  return ctx;
}
