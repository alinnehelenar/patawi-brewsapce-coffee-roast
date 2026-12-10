import type {
  BagSize,
  CartItem,
  CoffeeProduct,
  FulfillmentMethod,
  OrderItemSnapshot,
  OrderStatus,
  RoasteryOrder,
  SizeVariant,
  StockBadgeLevel,
} from '../types/roastery';

export function formatRupiah(amount: number): string {
  const safe = Math.max(0, Math.round(amount));
  return `Rp ${safe.toLocaleString('id-ID')}`;
}

export function getAvailableSizes(product: CoffeeProduct): BagSize[] {
  const order: BagSize[] = [200, 500, 1000];
  return order.filter((size) => Boolean(product.variants[size]));
}

export function getEffectivePrice(variant: SizeVariant, isMember: boolean): number {
  return isMember ? variant.memberPrice : variant.regularPrice;
}

export function getStockLevel(stock: number): StockBadgeLevel {
  if (stock <= 0) return 'Habis';
  if (stock <= 10) return 'Menipis';
  return 'Aman';
}

export function validateIndonesianPhone(raw: string): { valid: boolean; error?: string } {
  const cleaned = raw.replace(/[\s\-().]/g, '');
  if (!cleaned) {
    return { valid: false, error: 'Nomor WhatsApp/HP wajib diisi.' };
  }
  const normalized = cleaned.startsWith('+') ? cleaned.slice(1) : cleaned;
  if (!/^\d+$/.test(normalized)) {
    return { valid: false, error: 'Nomor WhatsApp/HP hanya boleh berisi angka.' };
  }
  if (!normalized.startsWith('08') && !normalized.startsWith('628')) {
    return {
      valid: false,
      error: 'Gunakan nomor Indonesia yang valid (diawali 08 atau +628).',
    };
  }
  if (normalized.length < 10 || normalized.length > 15) {
    return {
      valid: false,
      error: 'Panjang nomor WhatsApp/HP harus antara 10 hingga 15 digit.',
    };
  }
  return { valid: true };
}

export function normalizeWhatsappNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith('62')) {
    return digits;
  }
  return digits;
}

export function getNextOrderStatus(current: OrderStatus): OrderStatus | null {
  switch (current) {
    case 'Baru':
      return 'Diproses';
    case 'Diproses':
      return 'Siap Kirim/Ambil';
    case 'Siap Kirim/Ambil':
      return 'Selesai';
    case 'Selesai':
    default:
      return null;
  }
}

export function generateOrderNumber(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `PTW-${y}${m}${d}-${rand}`;
}

export interface PlaceOrderInput {
  products: CoffeeProduct[];
  cart: CartItem[];
  isStoreOpen: boolean;
  isMember: boolean;
  memberEmail: string | null;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  customerAddress: string;
  city?: string;
  postalCode?: string;
  fulfillmentMethod: FulfillmentMethod;
  courierBatch?: RoasteryOrder['courierBatch'];
  notes: string;
}

export type PlaceOrderOutcome =
  | { ok: true; order: RoasteryOrder; updatedProducts: CoffeeProduct[] }
  | { ok: false; error: string };

export function processOrderCheckout(input: PlaceOrderInput): PlaceOrderOutcome {
  if (!input.isStoreOpen) {
    return {
      ok: false,
      error: 'Maaf, toko sedang tutup sementara dan belum menerima pesanan.',
    };
  }

  if (input.cart.length === 0) {
    return { ok: false, error: 'Keranjang belanja masih kosong.' };
  }

  const trimmedName = input.customerName.trim();
  if (!trimmedName) {
    return { ok: false, error: 'Nama lengkap wajib diisi.' };
  }

  const phoneCheck = validateIndonesianPhone(input.customerPhone);
  if (!phoneCheck.valid) {
    return { ok: false, error: phoneCheck.error || 'Nomor HP tidak valid.' };
  }

  const trimmedAddress = input.customerAddress.trim();
  if (input.fulfillmentMethod === 'kurir' && trimmedAddress.length < 8) {
    return {
      ok: false,
      error: 'Alamat pengantaran wajib diisi lengkap untuk kurir in-house.',
    };
  }

  const updatedProducts: CoffeeProduct[] = input.products.map((p) => ({
    ...p,
    variants: { ...p.variants },
  }));

  const snapshots: OrderItemSnapshot[] = [];
  let totalAmount = 0;

  for (const item of input.cart) {
    const productIndex = updatedProducts.findIndex((p) => p.id === item.productId);
    if (productIndex === -1) {
      return { ok: false, error: 'Salah satu produk di keranjang sudah tidak tersedia.' };
    }

    const product = updatedProducts[productIndex];
    const variant = product.variants[item.size];
    if (!variant) {
      return {
        ok: false,
        error: `Ukuran ${item.size} gr untuk ${product.name} tidak tersedia.`,
      };
    }

    if (item.quantity <= 0 || !Number.isInteger(item.quantity)) {
      return { ok: false, error: `Jumlah untuk ${product.name} tidak valid.` };
    }

    if (variant.stock < item.quantity) {
      return {
        ok: false,
        error: `Stok ${product.name} (${item.size} gr) tersisa ${variant.stock}. Kurangi jumlah pesanan.`,
      };
    }

    const unitPrice = getEffectivePrice(variant, input.isMember);
    const subtotal = unitPrice * item.quantity;
    totalAmount += subtotal;

    updatedProducts[productIndex] = {
      ...product,
      variants: {
        ...product.variants,
        [item.size]: {
          ...variant,
          stock: variant.stock - item.quantity,
        },
      },
    };

    snapshots.push({
      productId: product.id,
      productName: product.name,
      category: product.category,
      roastLevel: product.roastLevel,
      size: item.size,
      grind: item.grind,
      quantity: item.quantity,
      unitPrice,
      subtotal,
    });
  }

  const nowIso = new Date().toISOString();
  const order: RoasteryOrder = {
    id: `ord-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    orderNumber: generateOrderNumber(),
    createdAt: nowIso,
    updatedAt: nowIso,
    customerName: trimmedName,
    customerPhone: input.customerPhone.trim(),
    customerEmail: input.customerEmail?.trim() || '',
    customerAddress: trimmedAddress,
    city: input.city?.trim() || '',
    postalCode: input.postalCode?.trim() || '',
    fulfillmentMethod: input.fulfillmentMethod,
    courierBatch: input.fulfillmentMethod === 'kurir' ? input.courierBatch : undefined,
    notes: input.notes.trim(),
    isMemberOrder: input.isMember,
    memberEmail: input.memberEmail,
    status: 'Baru',
    items: snapshots,
    totalAmount,
  };

  return { ok: true, order, updatedProducts };
}

export function buildWhatsappOrderLink(order: RoasteryOrder): string {
  const wa = normalizeWhatsappNumber(order.customerPhone);
  const itemsText = order.items
    .map((it) => `- ${it.productName} (${it.size} gr, ${it.grind}) x${it.quantity}`)
    .join('\n');
  const message =
    `Halo ${order.customerName}, kami dari Patawi Coffee Roastery Purwokerto.\n` +
    `Pesanan ${order.orderNumber} (${order.status}):\n${itemsText}\n` +
    `Total: ${formatRupiah(order.totalAmount)}`;
  return `https://wa.me/${wa}?text=${encodeURIComponent(message)}`;
}
