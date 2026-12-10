import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_MEMBERS,
  INITIAL_PRODUCTS,
  getDefaultProductImage,
} from '../data/initialCatalog';
import type {
  BagSize,
  CartItem,
  CoffeeProduct,
  FulfillmentMethod,
  GrindOption,
  MemberAccount,
  ProductCategory,
  RoastLevel,
  RoasteryOrder,
  SizeVariant,
  ToastMessage,
} from '../types/roastery';
import {
  getEffectivePrice,
  getNextOrderStatus,
  processOrderCheckout,
  validateIndonesianPhone,
} from '../utils/roasteryLogic';
import {
  STORAGE_KEYS,
  broadcastKeyUpdate,
  createSyncChannel,
  readFromStorage,
  writeToStorage,
} from './storageSync';

const ADMIN_EMAIL = (import.meta.env.VITE_ADMIN_EMAIL || 'admin@patawicoffee.id').trim().toLowerCase();
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'PatawiAdmin2026!';

interface AddProductPayload {
  name: string;
  category: ProductCategory;
  roastLevel: RoastLevel;
  bagColor: 'espresso' | 'cream' | 'kraft';
  variants: Partial<Record<BagSize, SizeVariant>>;
}

interface RoasteryContextValue {
  products: CoffeeProduct[];
  isStoreOpen: boolean;
  orders: RoasteryOrder[];
  cart: CartItem[];
  activeMember: MemberAccount | null;
  isAdmin: boolean;
  toasts: ToastMessage[];
  totalCartCount: number;
  cartSubtotal: number;
  newOrdersCount: number;
  showToast: (message: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;

  // Customer & Cart actions
  addToCart: (productId: string, size: BagSize, grind: GrindOption) => void;
  updateCartQuantity: (key: string, delta: number) => void;
  removeCartItem: (key: string) => void;
  clearCart: () => void;
  submitCheckout: (payload: {
    customerName: string;
    customerPhone: string;
    customerEmail?: string;
    customerAddress: string;
    city?: string;
    postalCode?: string;
    fulfillmentMethod: FulfillmentMethod;
    courierBatch?: RoasteryOrder['courierBatch'];
    notes: string;
  }) => { ok: true; order: RoasteryOrder } | { ok: false; error: string };
  favoriteIds: string[];
  toggleFavorite: (productId: string) => void;

  // Member Auth
  loginMember: (email: string, password: string) => { ok: boolean; error?: string };
  registerMember: (payload: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
  }) => { ok: boolean; error?: string };
  logoutMember: () => void;

  // Admin Auth & Actions (guarded)
  loginAdmin: (email: string, password: string) => { ok: boolean; error?: string };
  logoutAdmin: () => void;
  toggleStoreOpen: () => void;
  advanceOrderStatus: (orderId: string) => void;
  updateVariantStock: (productId: string, size: BagSize, nextStock: number) => void;
  updateVariantPrices: (
    productId: string,
    size: BagSize,
    regularPrice: number,
    memberPrice: number
  ) => void;
  deleteProduct: (productId: string) => void;
  addProduct: (payload: AddProductPayload) => { ok: boolean; error?: string };
}

const RoasteryContext = createContext<RoasteryContextValue | null>(null);

const LEGACY_PLACEHOLDER_IMG = '/src/assets/images/beans_single_origin_1796868464580.jpg';

function migrateProductImages(list: CoffeeProduct[]): {
  items: CoffeeProduct[];
  changed: boolean;
} {
  let changed = false;
  const items = list.map((p) => {
    const expected = getDefaultProductImage(p.category);
    if (!p.imageUrl || p.imageUrl === LEGACY_PLACEHOLDER_IMG) {
      changed = true;
      return { ...p, imageUrl: expected };
    }
    return p;
  });
  return { items, changed };
}

export function RoasteryProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<CoffeeProduct[]>(() => {
    const stored = readFromStorage<CoffeeProduct[] | null>(STORAGE_KEYS.PRODUCTS, null);
    if (stored && Array.isArray(stored) && stored.length > 0) {
      const migrated = migrateProductImages(stored);
      if (migrated.changed) {
        writeToStorage(STORAGE_KEYS.PRODUCTS, migrated.items);
      }
      return migrated.items;
    }
    writeToStorage(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
    return INITIAL_PRODUCTS;
  });

  const [isStoreOpen, setIsStoreOpen] = useState<boolean>(() => {
    const stored = readFromStorage<boolean | null>(STORAGE_KEYS.STORE_OPEN, null);
    if (typeof stored === 'boolean') return stored;
    writeToStorage(STORAGE_KEYS.STORE_OPEN, true);
    return true;
  });

  const [orders, setOrders] = useState<RoasteryOrder[]>(() =>
    readFromStorage<RoasteryOrder[]>(STORAGE_KEYS.ORDERS, [])
  );

  const [cart, setCart] = useState<CartItem[]>(() =>
    readFromStorage<CartItem[]>(STORAGE_KEYS.CART, [])
  );

  const [members, setMembers] = useState<MemberAccount[]>(() => {
    const stored = readFromStorage<MemberAccount[] | null>(STORAGE_KEYS.MEMBERS, null);
    if (stored && Array.isArray(stored) && stored.length > 0) return stored;
    writeToStorage(STORAGE_KEYS.MEMBERS, INITIAL_MEMBERS);
    return INITIAL_MEMBERS;
  });

  const [memberEmail, setMemberEmail] = useState<string | null>(() =>
    readFromStorage<string | null>(STORAGE_KEYS.MEMBER_SESSION, null)
  );

  const [isAdmin, setIsAdmin] = useState<boolean>(() =>
    readFromStorage<boolean>(STORAGE_KEYS.ADMIN_SESSION, false)
  );

  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    readFromStorage<string[]>(STORAGE_KEYS.FAVORITES, [])
  );

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message: string, type: ToastMessage['type'] = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, type, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  // Sync changes across open browser tabs in real time
  useEffect(() => {
    return createSyncChannel((changedKey) => {
      if (changedKey === STORAGE_KEYS.PRODUCTS) {
        const synced = readFromStorage<CoffeeProduct[]>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
        setProducts(migrateProductImages(synced).items);
      } else if (changedKey === STORAGE_KEYS.STORE_OPEN) {
        setIsStoreOpen(readFromStorage<boolean>(STORAGE_KEYS.STORE_OPEN, true));
      } else if (changedKey === STORAGE_KEYS.ORDERS) {
        setOrders(readFromStorage<RoasteryOrder[]>(STORAGE_KEYS.ORDERS, []));
      } else if (changedKey === STORAGE_KEYS.CART) {
        setCart(readFromStorage<CartItem[]>(STORAGE_KEYS.CART, []));
      } else if (changedKey === STORAGE_KEYS.MEMBERS) {
        setMembers(readFromStorage<MemberAccount[]>(STORAGE_KEYS.MEMBERS, INITIAL_MEMBERS));
      } else if (changedKey === STORAGE_KEYS.MEMBER_SESSION) {
        setMemberEmail(readFromStorage<string | null>(STORAGE_KEYS.MEMBER_SESSION, null));
      } else if (changedKey === STORAGE_KEYS.ADMIN_SESSION) {
        setIsAdmin(readFromStorage<boolean>(STORAGE_KEYS.ADMIN_SESSION, false));
      } else if (changedKey === STORAGE_KEYS.FAVORITES) {
        setFavoriteIds(readFromStorage<string[]>(STORAGE_KEYS.FAVORITES, []));
      }
    });
  }, []);

  const activeMember = useMemo(() => {
    if (!memberEmail) return null;
    return members.find((m) => m.email.toLowerCase() === memberEmail.toLowerCase()) ?? null;
  }, [members, memberEmail]);

  const isMember = Boolean(activeMember);

  const persistProducts = useCallback((next: CoffeeProduct[]) => {
    setProducts(next);
    writeToStorage(STORAGE_KEYS.PRODUCTS, next);
    broadcastKeyUpdate(STORAGE_KEYS.PRODUCTS);
  }, []);

  const persistOrders = useCallback((next: RoasteryOrder[]) => {
    setOrders(next);
    writeToStorage(STORAGE_KEYS.ORDERS, next);
    broadcastKeyUpdate(STORAGE_KEYS.ORDERS);
  }, []);

  const persistCart = useCallback((next: CartItem[]) => {
    setCart(next);
    writeToStorage(STORAGE_KEYS.CART, next);
    broadcastKeyUpdate(STORAGE_KEYS.CART);
  }, []);

  const addToCart = useCallback(
    (productId: string, size: BagSize, grind: GrindOption) => {
      if (!isStoreOpen) {
        showToast('Toko sedang tutup sementara.', 'error');
        return;
      }
      const product = products.find((p) => p.id === productId);
      const variant = product?.variants[size];
      if (!product || !variant) {
        showToast('Varian ukuran tidak tersedia.', 'error');
        return;
      }
      if (variant.stock <= 0) {
        showToast(`Stok ${product.name} (${size} gr) sedang habis.`, 'error');
        return;
      }

      const key = `${productId}__${size}__${grind}`;
      const existing = cart.find((item) => item.key === key);
      const totalSelectedForVariant = cart
        .filter((item) => item.productId === productId && item.size === size)
        .reduce((acc, item) => acc + item.quantity, 0);

      if (totalSelectedForVariant + 1 > variant.stock) {
        showToast(`Stok ${product.name} (${size} gr) hanya tersisa ${variant.stock}.`, 'error');
        return;
      }

      const nextCart = existing
        ? cart.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + 1 } : item
          )
        : [...cart, { key, productId, size, grind, quantity: 1 }];

      persistCart(nextCart);
      showToast(`${product.name} (${size} gr) ditambahkan ke keranjang.`, 'success');
    },
    [cart, isStoreOpen, persistCart, products, showToast]
  );

  const updateCartQuantity = useCallback(
    (key: string, delta: number) => {
      const target = cart.find((item) => item.key === key);
      if (!target) return;
      const product = products.find((p) => p.id === target.productId);
      const variant = product?.variants[target.size];

      if (delta > 0 && variant) {
        const totalForVariant = cart
          .filter((item) => item.productId === target.productId && item.size === target.size)
          .reduce((acc, item) => acc + item.quantity, 0);
        if (totalForVariant + delta > variant.stock) {
          showToast(
            `Jumlah tidak boleh melebihi stok tersisa (${variant.stock}).`,
            'error'
          );
          return;
        }
      }

      const nextQty = target.quantity + delta;
      const nextCart =
        nextQty <= 0
          ? cart.filter((item) => item.key !== key)
          : cart.map((item) => (item.key === key ? { ...item, quantity: nextQty } : item));
      persistCart(nextCart);
    },
    [cart, persistCart, products, showToast]
  );

  const removeCartItem = useCallback(
    (key: string) => {
      persistCart(cart.filter((item) => item.key !== key));
    },
    [cart, persistCart]
  );

  const clearCart = useCallback(() => {
    persistCart([]);
  }, [persistCart]);

  const toggleFavorite = useCallback(
    (productId: string) => {
      const exists = favoriteIds.includes(productId);
      const next = exists
        ? favoriteIds.filter((id) => id !== productId)
        : [...favoriteIds, productId];
      setFavoriteIds(next);
      writeToStorage(STORAGE_KEYS.FAVORITES, next);
      broadcastKeyUpdate(STORAGE_KEYS.FAVORITES);
    },
    [favoriteIds]
  );

  const submitCheckout = useCallback(
    (payload: {
      customerName: string;
      customerPhone: string;
      customerEmail?: string;
      customerAddress: string;
      city?: string;
      postalCode?: string;
      fulfillmentMethod: FulfillmentMethod;
      courierBatch?: RoasteryOrder['courierBatch'];
      notes: string;
    }): { ok: true; order: RoasteryOrder } | { ok: false; error: string } => {
      const result = processOrderCheckout({
        products,
        cart,
        isStoreOpen,
        isMember,
        memberEmail: activeMember?.email ?? null,
        ...payload,
      });

      if (!result.ok) {
        return { ok: false, error: result.error };
      }

      persistProducts(result.updatedProducts);
      persistOrders([result.order, ...orders]);
      persistCart([]);
      showToast(`Pesanan ${result.order.orderNumber} berhasil dibuat!`, 'success');
      return { ok: true, order: result.order };
    },
    [activeMember, cart, isMember, isStoreOpen, orders, persistCart, persistOrders, persistProducts, products, showToast]
  );

  const loginMember = useCallback(
    (email: string, password: string): { ok: boolean; error?: string } => {
      const normalized = email.trim().toLowerCase();
      if (!normalized || !password) {
        return { ok: false, error: 'Masukkan email dan password member.' };
      }
      const found = members.find(
        (m) => m.email.toLowerCase() === normalized && m.password === password
      );
      if (!found) {
        return { ok: false, error: 'Email atau password member tidak cocok.' };
      }
      setMemberEmail(found.email);
      writeToStorage(STORAGE_KEYS.MEMBER_SESSION, found.email);
      broadcastKeyUpdate(STORAGE_KEYS.MEMBER_SESSION);
      showToast(`Selamat datang kembali, ${found.fullName}! Harga Member aktif.`, 'success');
      return { ok: true };
    },
    [members, showToast]
  );

  const registerMember = useCallback(
    (payload: {
      fullName: string;
      email: string;
      phone: string;
      password: string;
    }): { ok: boolean; error?: string } => {
      const fullName = payload.fullName.trim();
      const email = payload.email.trim().toLowerCase();
      const phoneCheck = validateIndonesianPhone(payload.phone);

      if (!fullName) return { ok: false, error: 'Nama lengkap wajib diisi.' };
      if (!email || !email.includes('@')) {
        return { ok: false, error: 'Masukkan alamat email yang valid.' };
      }
      if (!phoneCheck.valid) {
        return { ok: false, error: phoneCheck.error };
      }
      if (payload.password.length < 6) {
        return { ok: false, error: 'Password minimal 6 karakter.' };
      }
      if (members.some((m) => m.email.toLowerCase() === email)) {
        return { ok: false, error: 'Email sudah terdaftar sebagai member.' };
      }

      const created: MemberAccount = {
        id: `member-${Date.now()}`,
        fullName,
        email,
        phone: payload.phone.trim(),
        password: payload.password,
        joinedAt: new Date().toISOString(),
      };
      const nextMembers = [...members, created];
      setMembers(nextMembers);
      writeToStorage(STORAGE_KEYS.MEMBERS, nextMembers);
      broadcastKeyUpdate(STORAGE_KEYS.MEMBERS);

      setMemberEmail(created.email);
      writeToStorage(STORAGE_KEYS.MEMBER_SESSION, created.email);
      broadcastKeyUpdate(STORAGE_KEYS.MEMBER_SESSION);
      showToast(`Pendaftaran member berhasil! Harga Member langsung aktif.`, 'success');
      return { ok: true };
    },
    [members, showToast]
  );

  const logoutMember = useCallback(() => {
    setMemberEmail(null);
    writeToStorage(STORAGE_KEYS.MEMBER_SESSION, null);
    broadcastKeyUpdate(STORAGE_KEYS.MEMBER_SESSION);
    showToast('Anda keluar dari akun Member. Harga kembali ke Regular.', 'info');
  }, [showToast]);

  const loginAdmin = useCallback(
    (email: string, password: string): { ok: boolean; error?: string } => {
      const normalized = email.trim().toLowerCase();
      if (!normalized || !password) {
        return { ok: false, error: 'Email dan password admin wajib diisi.' };
      }
      if (normalized !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
        return { ok: false, error: 'Email atau password admin salah.' };
      }
      setIsAdmin(true);
      writeToStorage(STORAGE_KEYS.ADMIN_SESSION, true);
      broadcastKeyUpdate(STORAGE_KEYS.ADMIN_SESSION);
      showToast('Berhasil masuk ke Mode Admin.', 'success');
      return { ok: true };
    },
    [showToast]
  );

  const logoutAdmin = useCallback(() => {
    setIsAdmin(false);
    writeToStorage(STORAGE_KEYS.ADMIN_SESSION, false);
    broadcastKeyUpdate(STORAGE_KEYS.ADMIN_SESSION);
    showToast('Berhasil keluar dari Mode Admin.', 'info');
  }, [showToast]);

  const toggleStoreOpen = useCallback(() => {
    if (!isAdmin) return;
    const next = !isStoreOpen;
    setIsStoreOpen(next);
    writeToStorage(STORAGE_KEYS.STORE_OPEN, next);
    broadcastKeyUpdate(STORAGE_KEYS.STORE_OPEN);
    showToast(
      next ? 'Status toko diubah menjadi BUKA.' : 'Status toko diubah menjadi TUTUP.',
      next ? 'success' : 'info'
    );
  }, [isAdmin, isStoreOpen, showToast]);

  const advanceOrderStatus = useCallback(
    (orderId: string) => {
      if (!isAdmin) return;
      const target = orders.find((o) => o.id === orderId);
      if (!target) return;
      const nextStatus = getNextOrderStatus(target.status);
      if (!nextStatus) return;

      const updated = orders.map((o) =>
        o.id === orderId
          ? { ...o, status: nextStatus, updatedAt: new Date().toISOString() }
          : o
      );
      persistOrders(updated);
      showToast(`Pesanan ${target.orderNumber} diperbarui ke "${nextStatus}".`, 'success');
    },
    [isAdmin, orders, persistOrders, showToast]
  );

  const updateVariantStock = useCallback(
    (productId: string, size: BagSize, nextStock: number) => {
      if (!isAdmin) return;
      const safeStock = Math.max(0, Math.floor(Number.isFinite(nextStock) ? nextStock : 0));
      const updated = products.map((p) => {
        if (p.id !== productId) return p;
        const variant = p.variants[size];
        if (!variant) return p;
        return {
          ...p,
          variants: {
            ...p.variants,
            [size]: { ...variant, stock: safeStock },
          },
        };
      });
      persistProducts(updated);
    },
    [isAdmin, persistProducts, products]
  );

  const updateVariantPrices = useCallback(
    (productId: string, size: BagSize, regularPrice: number, memberPrice: number) => {
      if (!isAdmin) return;
      const safeReg = Math.max(0, Math.round(regularPrice));
      const safeMem = Math.max(0, Math.round(memberPrice));
      const updated = products.map((p) => {
        if (p.id !== productId) return p;
        const variant = p.variants[size];
        if (!variant) return p;
        return {
          ...p,
          variants: {
            ...p.variants,
            [size]: { ...variant, regularPrice: safeReg, memberPrice: safeMem },
          },
        };
      });
      persistProducts(updated);
      showToast('Harga varian berhasil disimpan.', 'success');
    },
    [isAdmin, persistProducts, products, showToast]
  );

  const deleteProduct = useCallback(
    (productId: string) => {
      if (!isAdmin) return;
      const target = products.find((p) => p.id === productId);
      persistProducts(products.filter((p) => p.id !== productId));
      const nextCart = cart.filter((c) => c.productId !== productId);
      if (nextCart.length !== cart.length) {
        persistCart(nextCart);
      }
      if (target) {
        showToast(`${target.name} dihapus dari katalog.`, 'info');
      }
    },
    [cart, isAdmin, persistCart, persistProducts, products, showToast]
  );

  const addProduct = useCallback(
    (payload: AddProductPayload): { ok: boolean; error?: string } => {
      if (!isAdmin) return { ok: false, error: 'Akses ditolak.' };
      const cleanName = payload.name.trim();
      if (!cleanName) {
        return { ok: false, error: 'Nama produk wajib diisi.' };
      }
      const sizes = Object.keys(payload.variants);
      if (sizes.length === 0) {
        return { ok: false, error: 'Pilih minimal satu ukuran kemasan.' };
      }
      for (const s of sizes) {
        const v = payload.variants[Number(s) as BagSize];
        if (!v || v.regularPrice <= 0 || v.memberPrice <= 0 || v.stock < 0) {
          return {
            ok: false,
            error: `Harga Regular, Member, dan Stok untuk ${s} gr harus bernilai valid.`,
          };
        }
      }

      const id = `${cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString(36)}`;
      const newProduct: CoffeeProduct = {
        id,
        name: cleanName,
        category: payload.category,
        roastLevel: payload.roastLevel,
        bagColor: payload.bagColor,
        imageUrl: getDefaultProductImage(payload.category),
        variants: payload.variants,
      };
      persistProducts([newProduct, ...products]);
      showToast(`${cleanName} berhasil ditambahkan ke katalog.`, 'success');
      return { ok: true };
    },
    [isAdmin, persistProducts, products, showToast]
  );

  const totalCartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const prod = products.find((p) => p.id === item.productId);
      const variant = prod?.variants[item.size];
      if (!variant) return sum;
      return sum + getEffectivePrice(variant, isMember) * item.quantity;
    }, 0);
  }, [cart, isMember, products]);

  const newOrdersCount = useMemo(
    () => orders.filter((o) => o.status === 'Baru').length,
    [orders]
  );

  const value: RoasteryContextValue = {
    products,
    isStoreOpen,
    orders,
    cart,
    activeMember,
    isAdmin,
    toasts,
    totalCartCount,
    cartSubtotal,
    newOrdersCount,
    showToast,
    dismissToast,
    addToCart,
    updateCartQuantity,
    removeCartItem,
    clearCart,
    submitCheckout,
    favoriteIds,
    toggleFavorite,
    loginMember,
    registerMember,
    logoutMember,
    loginAdmin,
    logoutAdmin,
    toggleStoreOpen,
    advanceOrderStatus,
    updateVariantStock,
    updateVariantPrices,
    deleteProduct,
    addProduct,
  };

  return <RoasteryContext.Provider value={value}>{children}</RoasteryContext.Provider>;
}

export function useRoastery() {
  const ctx = useContext(RoasteryContext);
  if (!ctx) {
    throw new Error('useRoastery harus digunakan di dalam RoasteryProvider');
  }
  return ctx;
}
