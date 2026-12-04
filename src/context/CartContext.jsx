import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';

export const CartContext = createContext(null);

const STORAGE_KEYS = {
  CART: 'tasteville_cart',
  COUPON: 'tasteville_coupon',
  ORDERS: 'tasteville_orders',
  FAVOURITES: 'tasteville_favourites',
  PROFILE: 'tasteville_profile',
};

export const AVAILABLE_COUPONS = {
  WELCOME10: {
    code: 'WELCOME10',
    type: 'percent',
    value: 10,
    description: '10% off on your order subtotal',
    minOrder: 0,
  },
  TASTE50: {
    code: 'TASTE50',
    type: 'flat',
    value: 50,
    description: 'Flat ₹50 off on orders ₹199 and above',
    minOrder: 199,
  },
};

export const ORDER_STEPS = [
  'Order placed',
  'Order confirmed',
  'Preparing food',
  'Ready for dispatch',
  'Out for delivery',
  'Delivered',
];

export const FREE_DELIVERY_THRESHOLD = 499;
export const STANDARD_DELIVERY_FEE = 40;
export const TAX_RATE = 0.05; // 5% GST

const DEFAULT_PROFILE = {
  name: 'Aarav Sharma',
  phone: '9876543210',
  email: 'aarav.sharma@tasteville.demo',
  savedAddresses: [
    {
      id: 'addr-home',
      label: 'Home',
      address: '42, Maple Residency, Indiranagar, Bengaluru - 560038',
      isDefault: true,
    },
    {
      id: 'addr-campus',
      label: 'Campus',
      address: 'Hostel Block C, Room 214, Tech University Campus',
      isDefault: false,
    },
  ],
};

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

/**
 * Normalizes a customization object/value into a deterministic string key
 * so identical food items with different customizations become separate cart entries.
 */
export function normalizeCustomizationKey(customization) {
  if (!customization || typeof customization !== 'object') {
    return 'default';
  }
  const sortValue = (val) => {
    if (Array.isArray(val)) {
      return val.map(sortValue).sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
    }
    if (val && typeof val === 'object') {
      return Object.keys(val)
        .sort()
        .reduce((acc, k) => {
          if (val[k] !== undefined && val[k] !== null && val[k] !== '') {
            acc[k] = sortValue(val[k]);
          }
          return acc;
        }, {});
    }
    return val;
  };
  const sorted = sortValue(customization);
  const keys = Object.keys(sorted);
  return keys.length === 0 ? 'default' : JSON.stringify(sorted);
}

/**
 * Computes total customization surcharge per unit from flexible Member 2 schemas.
 */
export function calculateCustomizationPrice(customization) {
  if (!customization || typeof customization !== 'object') return 0;

  // Explicit override if Member 2 passes total customization/extra price directly
  if (typeof customization.totalExtraPrice === 'number') {
    return Math.max(0, customization.totalExtraPrice);
  }
  if (typeof customization.extraPrice === 'number') {
    return Math.max(0, customization.extraPrice);
  }
  if (typeof customization.additionalPrice === 'number') {
    return Math.max(0, customization.additionalPrice);
  }

  let total = 0;

  if (typeof customization.sizePrice === 'number') total += customization.sizePrice;
  if (typeof customization.addonsPrice === 'number') total += customization.addonsPrice;

  // Inspect nested objects/arrays like { size: { name, price }, addons: [{ name, price }] }
  Object.entries(customization).forEach(([key, value]) => {
    if (key === 'sizePrice' || key === 'addonsPrice') return;
    if (Array.isArray(value)) {
      value.forEach((entry) => {
        if (entry && typeof entry === 'object' && typeof entry.price === 'number') {
          total += entry.price;
        }
      });
    } else if (value && typeof value === 'object' && typeof value.price === 'number') {
      total += value.price;
    }
  });

  return Math.max(0, total);
}

/**
 * Formats a customization object into readable labels for UI display.
 */
export function formatCustomizationLabels(customization) {
  if (!customization || typeof customization !== 'object') return [];
  const labels = [];

  Object.entries(customization).forEach(([key, value]) => {
    if (
      value === null ||
      value === undefined ||
      value === '' ||
      key === 'extraPrice' ||
      key === 'totalExtraPrice' ||
      key === 'additionalPrice' ||
      key === 'sizePrice' ||
      key === 'addonsPrice'
    ) {
      return;
    }

    const prettyKey = key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (s) => s.toUpperCase())
      .trim();

    if (Array.isArray(value)) {
      if (value.length > 0) {
        const itemsText = value
          .map((item) => {
            if (item && typeof item === 'object') {
              const name = item.name || item.label || item.title || '';
              return item.price ? `${name} (+₹${item.price})` : name;
            }
            return String(item);
          })
          .filter(Boolean)
          .join(', ');
        if (itemsText) labels.push(`${prettyKey}: ${itemsText}`);
      }
    } else if (typeof value === 'object') {
      const name = value.name || value.label || value.title || '';
      if (name) {
        labels.push(value.price ? `${prettyKey}: ${name} (+₹${value.price})` : `${prettyKey}: ${name}`);
      }
    } else {
      labels.push(`${prettyKey}: ${value}`);
    }
  });

  return labels;
}

export function buildCartItemId(product, customization) {
  const productId = product?.id ?? product?._id ?? product?.name ?? 'item';
  return `${productId}__${normalizeCustomizationKey(customization)}`;
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => readStorage(STORAGE_KEYS.CART, []));
  const [appliedCoupon, setAppliedCoupon] = useState(() => readStorage(STORAGE_KEYS.COUPON, null));
  const [couponError, setCouponError] = useState('');
  const [orders, setOrders] = useState(() => readStorage(STORAGE_KEYS.ORDERS, []));
  const [favourites, setFavourites] = useState(() => readStorage(STORAGE_KEYS.FAVOURITES, []));
  const [profile, setProfile] = useState(() => readStorage(STORAGE_KEYS.PROFILE, DEFAULT_PROFILE));

  useEffect(() => {
    writeStorage(STORAGE_KEYS.CART, cartItems);
  }, [cartItems]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.COUPON, appliedCoupon);
  }, [appliedCoupon]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.ORDERS, orders);
  }, [orders]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.FAVOURITES, favourites);
  }, [favourites]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.PROFILE, profile);
  }, [profile]);

  const addToCart = useCallback((product, customization = null, quantity = null) => {
    if (!product) return;
    const rawQty = quantity ?? product.quantity ?? 1;
    const qty = Math.max(1, Number(rawQty) || 1);
    const resolvedCustomization =
      customization && typeof customization === 'object'
        ? customization
        : product.selectedCustomization && typeof product.selectedCustomization === 'object'
          ? product.selectedCustomization
          : {};
    const cartItemId = buildCartItemId(product, resolvedCustomization);
    const basePrice = Number(product.basePrice ?? product.price ?? 0);
    const customizationPrice = calculateCustomizationPrice(resolvedCustomization);
    const unitPrice = basePrice + customizationPrice;

    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.cartItemId === cartItemId);
      if (existingIndex !== -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + qty,
        };
        return updated;
      }

      return [
        ...prev,
        {
          cartItemId,
          id: product.id ?? product._id ?? cartItemId,
          name: product.name || product.title || 'Food Item',
          image: product.image || product.img || '',
          category: product.category || '',
          isVeg: product.isVeg ?? product.veg,
          basePrice,
          customizationPrice,
          unitPrice,
          customization: resolvedCustomization,
          quantity: qty,
        },
      ];
    });
  }, []);

  const removeFromCart = useCallback((cartItemId) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  }, []);

  const updateQuantity = useCallback((cartItemId, quantity) => {
    const nextQty = Number(quantity);
    if (Number.isNaN(nextQty) || nextQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId ? { ...item, quantity: nextQty } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    setAppliedCoupon(null);
    setCouponError('');
  }, []);

  const applyCoupon = useCallback(
    (rawCode, currentSubtotal) => {
      const code = String(rawCode || '').trim().toUpperCase();
      if (!code) {
        setCouponError('Please enter a coupon code.');
        return { success: false, message: 'Please enter a coupon code.' };
      }

      const coupon = AVAILABLE_COUPONS[code];
      if (!coupon) {
        const msg = `Invalid coupon "${code}". Try WELCOME10 or TASTE50.`;
        setCouponError(msg);
        return { success: false, message: msg };
      }

      if (appliedCoupon && appliedCoupon.code === code) {
        const msg = `Coupon "${code}" is already applied.`;
        setCouponError(msg);
        return { success: false, message: msg };
      }

      if (appliedCoupon && appliedCoupon.code !== code) {
        const msg = `Remove "${appliedCoupon.code}" before applying "${code}".`;
        setCouponError(msg);
        return { success: false, message: msg };
      }

      const subtotalCheck =
        typeof currentSubtotal === 'number'
          ? currentSubtotal
          : cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

      if (subtotalCheck < coupon.minOrder) {
        const msg = `${code} requires a minimum order of ₹${coupon.minOrder}.`;
        setCouponError(msg);
        return { success: false, message: msg };
      }

      setAppliedCoupon(coupon);
      setCouponError('');
      return { success: true, message: `Coupon "${code}" applied!` };
    },
    [appliedCoupon, cartItems]
  );

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
    setCouponError('');
  }, []);

  const calculateTotals = useCallback(
    (orderType = 'delivery') => {
      const baseItemsTotal = cartItems.reduce(
        (sum, item) => sum + item.basePrice * item.quantity,
        0
      );
      const customizationTotal = cartItems.reduce(
        (sum, item) => sum + item.customizationPrice * item.quantity,
        0
      );
      const subtotal = baseItemsTotal + customizationTotal;

      let discountAmount = 0;
      if (appliedCoupon && subtotal > 0 && subtotal >= (appliedCoupon.minOrder || 0)) {
        if (appliedCoupon.type === 'percent') {
          discountAmount = Math.round((subtotal * appliedCoupon.value) / 100);
        } else if (appliedCoupon.type === 'flat') {
          discountAmount = Math.min(subtotal, appliedCoupon.value);
        }
      }

      const discountedSubtotal = Math.max(0, subtotal - discountAmount);
      const deliveryCharge =
        subtotal === 0 || orderType === 'takeaway' || subtotal >= FREE_DELIVERY_THRESHOLD
          ? 0
          : STANDARD_DELIVERY_FEE;
      const taxAmount = Math.round(discountedSubtotal * TAX_RATE);
      const finalTotal = discountedSubtotal + deliveryCharge + taxAmount;

      return {
        baseItemsTotal,
        customizationTotal,
        subtotal,
        discountAmount,
        discountedSubtotal,
        deliveryCharge,
        taxAmount,
        finalTotal,
      };
    },
    [cartItems, appliedCoupon]
  );

  const pricing = useMemo(() => calculateTotals('delivery'), [calculateTotals]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartTotal = pricing.finalTotal;

  const placeOrder = useCallback(
    (orderDetails) => {
      const totals = calculateTotals(orderDetails.orderType || 'delivery');
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const orderId = `TV-${new Date().getFullYear()}-${randomNum}`;

      const newOrder = {
        orderId,
        createdAt: new Date().toISOString(),
        customerName: orderDetails.customerName,
        phone: orderDetails.phone,
        orderType: orderDetails.orderType || 'delivery',
        deliveryAddress:
          orderDetails.orderType === 'takeaway' ? 'Store Pickup — TasteVille Kitchen' : orderDetails.deliveryAddress,
        instructions: orderDetails.instructions || '',
        paymentMethod: orderDetails.paymentMethod || 'Cash on Delivery',
        items: cartItems.map((item) => ({ ...item })),
        couponCode: appliedCoupon ? appliedCoupon.code : null,
        pricing: totals,
        statusIndex: 0,
        status: ORDER_STEPS[0],
      };

      setOrders((prev) => [newOrder, ...prev]);
      clearCart();
      return newOrder;
    },
    [cartItems, appliedCoupon, calculateTotals, clearCart]
  );

  const updateOrderStatus = useCallback((orderId, nextStepIndex) => {
    const clampedIndex = Math.min(ORDER_STEPS.length - 1, Math.max(0, nextStepIndex));
    setOrders((prev) =>
      prev.map((order) =>
        order.orderId === orderId
          ? { ...order, statusIndex: clampedIndex, status: ORDER_STEPS[clampedIndex] }
          : order
      )
    );
  }, []);

  const toggleFavourite = useCallback((product) => {
    if (!product) return;
    const targetId = product.id ?? product._id ?? product.name;
    setFavourites((prev) => {
      const exists = prev.some((item) => (item.id ?? item._id ?? item.name) === targetId);
      if (exists) {
        return prev.filter((item) => (item.id ?? item._id ?? item.name) !== targetId);
      }
      return [
        ...prev,
        {
          id: targetId,
          name: product.name || product.title || 'Food Item',
          price: Number(product.price ?? product.basePrice ?? 0),
          image: product.image || product.img || '',
          category: product.category || 'Specials',
          description: product.description || '',
          isVeg: product.isVeg,
        },
      ];
    });
  }, []);

  const isFavourite = useCallback(
    (productId) => favourites.some((item) => (item.id ?? item._id ?? item.name) === productId),
    [favourites]
  );

  const updateProfile = useCallback((updates) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  }, []);

  const addSavedAddress = useCallback((label, addressText) => {
    const trimmed = String(addressText || '').trim();
    if (!trimmed) return;
    setProfile((prev) => {
      const newAddr = {
        id: `addr-${Date.now()}`,
        label: String(label || 'Other').trim(),
        address: trimmed,
        isDefault: prev.savedAddresses.length === 0,
      };
      return {
        ...prev,
        savedAddresses: [...prev.savedAddresses, newAddr],
      };
    });
  }, []);

  const removeSavedAddress = useCallback((addressId) => {
    setProfile((prev) => {
      const filtered = prev.savedAddresses.filter((addr) => addr.id !== addressId);
      if (filtered.length > 0 && !filtered.some((a) => a.isDefault)) {
        filtered[0] = { ...filtered[0], isDefault: true };
      }
      return { ...prev, savedAddresses: filtered };
    });
  }, []);

  const setDefaultAddress = useCallback((addressId) => {
    setProfile((prev) => ({
      ...prev,
      savedAddresses: prev.savedAddresses.map((addr) => ({
        ...addr,
        isDefault: addr.id === addressId,
      })),
    }));
  }, []);

  const value = useMemo(
    () => ({
      cartItems,
      cartTotal,
      cartCount,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      appliedCoupon,
      couponError,
      applyCoupon,
      removeCoupon,
      pricing,
      calculateTotals,
      orders,
      placeOrder,
      updateOrderStatus,
      favourites,
      toggleFavourite,
      isFavourite,
      profile,
      updateProfile,
      addSavedAddress,
      removeSavedAddress,
      setDefaultAddress,
    }),
    [
      cartItems,
      cartTotal,
      cartCount,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      appliedCoupon,
      couponError,
      applyCoupon,
      removeCoupon,
      pricing,
      calculateTotals,
      orders,
      placeOrder,
      updateOrderStatus,
      favourites,
      toggleFavourite,
      isFavourite,
      profile,
      updateProfile,
      addSavedAddress,
      removeSavedAddress,
      setDefaultAddress,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
