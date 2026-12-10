import type {
  BagSize,
  CoffeeProduct,
  CourierBatch,
  GrindOption,
  MemberAccount,
  OrderStatus,
  ProductCategory,
  RoastLevel,
} from '../types/roastery';

export const STORE_INFO = {
  name: 'Patawi Coffee Roastery',
  address:
    'Perum Puri Intan No 91 Pabuaran, Purwokerto Utara, Kab. Banyumas, Jawa Tengah 53171',
  whatsappDisplay: '+62 813 2755 9999',
  whatsappDigits: '6281327559999',
  deliveryNote: 'Kurir in-house gratis radius 5 km Purwokerto',
} as const;

export const CATEGORIES: ProductCategory[] = [
  'Premium Espresso Blend',
  'Komersial Espresso Blend',
  'Robusta',
];

export const ROAST_LEVELS: RoastLevel[] = ['Medium Roast', 'Medium to Dark'];

export const BAG_SIZES: BagSize[] = [200, 500, 1000];

export const GRIND_OPTIONS: GrindOption[] = [
  'Biji Utuh',
  'Giling Kasar',
  'Giling Medium',
  'Giling Halus',
];

export const COURIER_BATCHES: Array<{ value: CourierBatch; label: string; desc: string }> = [
  {
    value: 'Kloter 1 · 13:00 WIB',
    label: 'Jam 1 Siang',
    desc: 'Pengantaran batch siang oleh Kurir In-House Patawi',
  },
  {
    value: 'Kloter 2 · 16:00 WIB',
    label: 'Jam 4 Sore',
    desc: 'Pengantaran batch sore oleh Kurir In-House Patawi',
  },
];

export const ORDER_STAGES: OrderStatus[] = [
  'Baru',
  'Diproses',
  'Siap Kirim/Ambil',
  'Selesai',
];

export const CATEGORY_PACKAGING_IMAGES: Record<ProductCategory, string> = {
  'Premium Espresso Blend': '/assets/aistudio/Fijne_Dag_4e3d1247.png',
  'Komersial Espresso Blend': '/assets/aistudio/Mazzel_Drager_921c9c80.png',
  Robusta: '/assets/aistudio/Robusta_5f21acb2.png',
};

export function getDefaultProductImage(category: ProductCategory): string {
  return CATEGORY_PACKAGING_IMAGES[category];
}

export const INITIAL_PRODUCTS: CoffeeProduct[] = [
  // PREMIUM ESPRESSO BLEND (Medium Roast, 200 / 500 / 1000 gr, stok awal 20)
  {
    id: 'fijne-dag-25-75',
    name: 'FIJNE DAG 25/75',
    category: 'Premium Espresso Blend',
    roastLevel: 'Medium Roast',
    bagColor: 'cream',
    badgeLabel: 'Favorit',
    tastingNotes: 'Cacao Nibs, Roasted Almond, Brown Sugar',
    imageUrl: CATEGORY_PACKAGING_IMAGES['Premium Espresso Blend'],
    variants: {
      200: { size: 200, regularPrice: 45000, memberPrice: 40000, stock: 20 },
      500: { size: 500, regularPrice: 100000, memberPrice: 95000, stock: 20 },
      1000: { size: 1000, regularPrice: 175000, memberPrice: 170000, stock: 20 },
    },
  },
  {
    id: 'fijne-dag-46',
    name: 'FIJNE DAG 46',
    category: 'Premium Espresso Blend',
    roastLevel: 'Medium Roast',
    bagColor: 'cream',
    badgeLabel: 'Fresh Roast',
    tastingNotes: 'Milk Chocolate, Pecan, Toffee',
    imageUrl: CATEGORY_PACKAGING_IMAGES['Premium Espresso Blend'],
    variants: {
      200: { size: 200, regularPrice: 50000, memberPrice: 45000, stock: 20 },
      500: { size: 500, regularPrice: 105000, memberPrice: 100000, stock: 20 },
      1000: { size: 1000, regularPrice: 185000, memberPrice: 180000, stock: 20 },
    },
  },
  {
    id: 'fijne-dag-55',
    name: 'FIJNE DAG 55',
    category: 'Premium Espresso Blend',
    roastLevel: 'Medium Roast',
    bagColor: 'cream',
    badgeLabel: 'Fresh Roast',
    tastingNotes: 'Dark Chocolate, Toasted Hazelnut, Caramel',
    imageUrl: CATEGORY_PACKAGING_IMAGES['Premium Espresso Blend'],
    variants: {
      200: { size: 200, regularPrice: 60000, memberPrice: 55000, stock: 20 },
      500: { size: 500, regularPrice: 110000, memberPrice: 105000, stock: 20 },
      1000: { size: 1000, regularPrice: 200000, memberPrice: 195000, stock: 20 },
    },
  },
  {
    id: 'fijne-dag-64',
    name: 'FIJNE DAG 64',
    category: 'Premium Espresso Blend',
    roastLevel: 'Medium Roast',
    bagColor: 'cream',
    badgeLabel: 'Fresh Roast',
    tastingNotes: 'Honeycomb, Dark Plum, Vanilla Spice',
    imageUrl: CATEGORY_PACKAGING_IMAGES['Premium Espresso Blend'],
    variants: {
      200: { size: 200, regularPrice: 65000, memberPrice: 60000, stock: 20 },
      500: { size: 500, regularPrice: 115000, memberPrice: 110000, stock: 20 },
      1000: { size: 1000, regularPrice: 205000, memberPrice: 200000, stock: 20 },
    },
  },
  {
    id: 'fijne-dag-73',
    name: 'FIJNE DAG 73',
    category: 'Premium Espresso Blend',
    roastLevel: 'Medium Roast',
    bagColor: 'cream',
    badgeLabel: 'Favorit',
    tastingNotes: 'Sweet Citrus, Milk Chocolate, Molasses',
    imageUrl: CATEGORY_PACKAGING_IMAGES['Premium Espresso Blend'],
    variants: {
      200: { size: 200, regularPrice: 70000, memberPrice: 65000, stock: 20 },
      500: { size: 500, regularPrice: 120000, memberPrice: 115000, stock: 20 },
      1000: { size: 1000, regularPrice: 215000, memberPrice: 210000, stock: 20 },
    },
  },
  {
    id: 'fijne-dag-100',
    name: 'FIJNE DAG 100',
    category: 'Premium Espresso Blend',
    roastLevel: 'Medium Roast',
    bagColor: 'cream',
    badgeLabel: 'Favorit',
    tastingNotes: 'Berry Sweetness, Floral Cocoa, Silky Body',
    imageUrl: CATEGORY_PACKAGING_IMAGES['Premium Espresso Blend'],
    variants: {
      200: { size: 200, regularPrice: 90000, memberPrice: 85000, stock: 20 },
      500: { size: 500, regularPrice: 130000, memberPrice: 125000, stock: 20 },
      1000: { size: 1000, regularPrice: 250000, memberPrice: 240000, stock: 20 },
    },
  },

  // KOMERSIAL ESPRESSO BLEND (Medium to Dark, hanya 1000 gr, stok awal 20)
  {
    id: 'mazzel-dragger-25-75',
    name: 'MAZZEL DRAGGER 25/75',
    category: 'Komersial Espresso Blend',
    roastLevel: 'Medium to Dark',
    bagColor: 'espresso',
    badgeLabel: 'Fresh Roast',
    tastingNotes: 'Bold Espresso, Roasted Walnut, Bittersweet',
    imageUrl: CATEGORY_PACKAGING_IMAGES['Komersial Espresso Blend'],
    variants: {
      1000: { size: 1000, regularPrice: 160000, memberPrice: 155000, stock: 20 },
    },
  },
  {
    id: 'mazzel-dragger-46',
    name: 'MAZZEL DRAGGER 46',
    category: 'Komersial Espresso Blend',
    roastLevel: 'Medium to Dark',
    bagColor: 'espresso',
    badgeLabel: 'Fresh Roast',
    tastingNotes: 'Brown Sugar, Cocoa Nib, Heavy Crema',
    imageUrl: CATEGORY_PACKAGING_IMAGES['Komersial Espresso Blend'],
    variants: {
      1000: { size: 1000, regularPrice: 170000, memberPrice: 165000, stock: 20 },
    },
  },
  {
    id: 'mazzel-dragger-55',
    name: 'MAZZEL DRAGGER 55',
    category: 'Komersial Espresso Blend',
    roastLevel: 'Medium to Dark',
    bagColor: 'espresso',
    badgeLabel: 'Favorit',
    tastingNotes: 'Cacao Nibs, Caramelized Sugar, Cedar',
    imageUrl: CATEGORY_PACKAGING_IMAGES['Komersial Espresso Blend'],
    variants: {
      1000: { size: 1000, regularPrice: 175000, memberPrice: 170000, stock: 20 },
    },
  },
  {
    id: 'mazzel-dragger-64',
    name: 'MAZZEL DRAGGER 64',
    category: 'Komersial Espresso Blend',
    roastLevel: 'Medium to Dark',
    bagColor: 'espresso',
    badgeLabel: 'Fresh Roast',
    tastingNotes: 'Dark Chocolate, Toasted Almond, Treacle',
    imageUrl: CATEGORY_PACKAGING_IMAGES['Komersial Espresso Blend'],
    variants: {
      1000: { size: 1000, regularPrice: 185000, memberPrice: 180000, stock: 20 },
    },
  },
  {
    id: 'mazzel-dragger-73',
    name: 'MAZZEL DRAGGER 73',
    category: 'Komersial Espresso Blend',
    roastLevel: 'Medium to Dark',
    bagColor: 'espresso',
    badgeLabel: 'Fresh Roast',
    tastingNotes: 'Molasses, Dark Cocoa, Spiced Oak',
    imageUrl: CATEGORY_PACKAGING_IMAGES['Komersial Espresso Blend'],
    variants: {
      1000: { size: 1000, regularPrice: 190000, memberPrice: 185000, stock: 20 },
    },
  },
  {
    id: 'mazzel-dragger-100',
    name: 'MAZZEL DRAGGER 100',
    category: 'Komersial Espresso Blend',
    roastLevel: 'Medium to Dark',
    bagColor: 'espresso',
    badgeLabel: 'Favorit',
    tastingNotes: 'Dark Chocolate Truffle, Roasted Cedar',
    imageUrl: CATEGORY_PACKAGING_IMAGES['Komersial Espresso Blend'],
    variants: {
      1000: { size: 1000, regularPrice: 225000, memberPrice: 215000, stock: 20 },
    },
  },

  // ROBUSTA (200 / 500 / 1000 gr, stok awal 20)
  {
    id: 'fine-robusta-temanggung',
    name: 'FINE ROBUSTA TEMANGGUNG',
    category: 'Robusta',
    roastLevel: 'Medium Roast',
    bagColor: 'kraft',
    badgeLabel: 'Favorit',
    tastingNotes: 'Sweet Dark Cocoa, Hazelnut, Clean Finish',
    imageUrl: CATEGORY_PACKAGING_IMAGES['Robusta'],
    variants: {
      200: { size: 200, regularPrice: 55000, memberPrice: 50000, stock: 20 },
      500: { size: 500, regularPrice: 85000, memberPrice: 80000, stock: 20 },
      1000: { size: 1000, regularPrice: 160000, memberPrice: 155000, stock: 20 },
    },
  },
  {
    id: 'komersial-robusta',
    name: 'KOMERSIAL ROBUSTA',
    category: 'Robusta',
    roastLevel: 'Medium to Dark',
    bagColor: 'kraft',
    badgeLabel: 'Fresh Roast',
    tastingNotes: 'Bold Mocha, Roasted Peanut, Thick Crema',
    imageUrl: CATEGORY_PACKAGING_IMAGES['Robusta'],
    variants: {
      200: { size: 200, regularPrice: 45000, memberPrice: 40000, stock: 20 },
      500: { size: 500, regularPrice: 80000, memberPrice: 75000, stock: 20 },
      1000: { size: 1000, regularPrice: 145000, memberPrice: 140000, stock: 20 },
    },
  },
];

export const INITIAL_MEMBERS: MemberAccount[] = [
  {
    id: 'member-demo-1',
    fullName: 'Member Patawi',
    email: 'member@patawicoffee.id',
    phone: '081327559999',
    password: 'Member123!',
    joinedAt: '2026-01-01T08:00:00.000Z',
  },
];
