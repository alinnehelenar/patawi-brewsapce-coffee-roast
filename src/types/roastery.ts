export type ProductCategory =
  | 'Premium Espresso Blend'
  | 'Komersial Espresso Blend'
  | 'Robusta';

export type RoastLevel = 'Medium Roast' | 'Medium to Dark';

export type BagSize = 200 | 500 | 1000;

export type GrindOption =
  | 'Biji Utuh'
  | 'Giling Kasar'
  | 'Giling Medium'
  | 'Giling Halus';

export type OrderStatus =
  | 'Baru'
  | 'Diproses'
  | 'Siap Kirim/Ambil'
  | 'Selesai';

export type FulfillmentMethod = 'kurir' | 'ambil';

export type CourierBatch = 'Kloter 1 · 13:00 WIB' | 'Kloter 2 · 16:00 WIB';

export type StockBadgeLevel = 'Aman' | 'Menipis' | 'Habis';

export interface SizeVariant {
  size: BagSize;
  regularPrice: number;
  memberPrice: number;
  stock: number;
}

export interface CoffeeProduct {
  id: string;
  name: string;
  category: ProductCategory;
  roastLevel: RoastLevel;
  bagColor: 'espresso' | 'cream' | 'kraft';
  tastingNotes?: string;
  badgeLabel?: 'Favorit' | 'Fresh Roast';
  imageUrl?: string;
  variants: Partial<Record<BagSize, SizeVariant>>;
}

export interface CartItem {
  key: string;
  productId: string;
  size: BagSize;
  grind: GrindOption;
  quantity: number;
}

export interface OrderItemSnapshot {
  productId: string;
  productName: string;
  category: ProductCategory;
  roastLevel: RoastLevel;
  size: BagSize;
  grind: GrindOption;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface RoasteryOrder {
  id: string;
  orderNumber: string;
  createdAt: string;
  updatedAt: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  customerAddress: string;
  city?: string;
  postalCode?: string;
  fulfillmentMethod: FulfillmentMethod;
  courierBatch?: CourierBatch;
  notes: string;
  isMemberOrder: boolean;
  memberEmail: string | null;
  status: OrderStatus;
  items: OrderItemSnapshot[];
  totalAmount: number;
}

export interface MemberAccount {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  password: string;
  joinedAt: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}
