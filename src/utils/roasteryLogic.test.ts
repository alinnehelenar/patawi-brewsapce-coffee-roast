import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_PRODUCTS } from '../data/initialCatalog';
import {
  formatRupiah,
  getAvailableSizes,
  getEffectivePrice,
  getNextOrderStatus,
  getStockLevel,
  normalizeWhatsappNumber,
  processOrderCheckout,
  validateIndonesianPhone,
} from './roasteryLogic';

test('formatRupiah formats Indonesian currency accurately', () => {
  assert.equal(formatRupiah(45000), 'Rp 45.000');
  assert.equal(formatRupiah(175000), 'Rp 175.000');
});

test('getEffectivePrice switches between Regular and Member pricing', () => {
  const fijne = INITIAL_PRODUCTS[0];
  const v200 = fijne.variants[200]!;
  assert.equal(getEffectivePrice(v200, false), 45000);
  assert.equal(getEffectivePrice(v200, true), 40000);
});

test('getAvailableSizes returns only configured sizes for Komersial Espresso Blend', () => {
  const mazzel = INITIAL_PRODUCTS.find((p) => p.id === 'mazzel-dragger-25-75')!;
  assert.deepEqual(getAvailableSizes(mazzel), [1000]);

  const fijne = INITIAL_PRODUCTS.find((p) => p.id === 'fijne-dag-25-75')!;
  assert.deepEqual(getAvailableSizes(fijne), [200, 500, 1000]);
});

test('getStockLevel classifies Aman, Menipis (<= 10), and Habis (0)', () => {
  assert.equal(getStockLevel(20), 'Aman');
  assert.equal(getStockLevel(11), 'Aman');
  assert.equal(getStockLevel(10), 'Menipis');
  assert.equal(getStockLevel(1), 'Menipis');
  assert.equal(getStockLevel(0), 'Habis');
});

test('validateIndonesianPhone and normalizeWhatsappNumber handle ID numbers', () => {
  assert.equal(validateIndonesianPhone('081327559999').valid, true);
  assert.equal(validateIndonesianPhone('+62 813 2755 9999').valid, true);
  assert.equal(validateIndonesianPhone('12345').valid, false);
  assert.equal(normalizeWhatsappNumber('0813-2755-9999'), '6281327559999');
});

test('getNextOrderStatus advances through the 4 stages in order', () => {
  assert.equal(getNextOrderStatus('Baru'), 'Diproses');
  assert.equal(getNextOrderStatus('Diproses'), 'Siap Kirim/Ambil');
  assert.equal(getNextOrderStatus('Siap Kirim/Ambil'), 'Selesai');
  assert.equal(getNextOrderStatus('Selesai'), null);
});

test('processOrderCheckout deducts stock, blocks closed store, and blocks insufficient stock', () => {
  const closed = processOrderCheckout({
    products: INITIAL_PRODUCTS,
    cart: [{ key: 'k1', productId: 'fijne-dag-25-75', size: 200, grind: 'Biji Utuh', quantity: 2 }],
    isStoreOpen: false,
    isMember: false,
    memberEmail: null,
    customerName: 'Andi Pratama',
    customerPhone: '081327559999',
    customerAddress: 'Jl. Prof. Dr. Boenyamin No. 12 Purwokerto',
    fulfillmentMethod: 'kurir',
    notes: '',
  });
  assert.equal(closed.ok, false);

  const okMember = processOrderCheckout({
    products: INITIAL_PRODUCTS,
    cart: [{ key: 'k1', productId: 'fijne-dag-25-75', size: 200, grind: 'Giling Halus', quantity: 3 }],
    isStoreOpen: true,
    isMember: true,
    memberEmail: 'member@patawicoffee.id',
    customerName: 'Rina Kusuma',
    customerPhone: '081327559999',
    customerAddress: 'Perum Puri Hijau Purwokerto Utara',
    city: 'Purwokerto Utara',
    postalCode: '53171',
    fulfillmentMethod: 'kurir',
    courierBatch: 'Kloter 1 · 13:00 WIB',
    notes: 'Tolong kirim sore',
  });
  assert.equal(okMember.ok, true);
  if (okMember.ok) {
    assert.equal(okMember.order.totalAmount, 120000);
    assert.equal(okMember.order.isMemberOrder, true);
    assert.equal(okMember.order.courierBatch, 'Kloter 1 · 13:00 WIB');
    assert.equal(okMember.order.city, 'Purwokerto Utara');
    const updatedProduct = okMember.updatedProducts.find((p) => p.id === 'fijne-dag-25-75')!;
    assert.equal(updatedProduct.variants[200]!.stock, 17);
  }

  const overStock = processOrderCheckout({
    products: INITIAL_PRODUCTS,
    cart: [{ key: 'k1', productId: 'fijne-dag-25-75', size: 200, grind: 'Biji Utuh', quantity: 25 }],
    isStoreOpen: true,
    isMember: false,
    memberEmail: null,
    customerName: 'Budi',
    customerPhone: '081327559999',
    customerAddress: '',
    fulfillmentMethod: 'ambil',
    notes: '',
  });
  assert.equal(overStock.ok, false);
});
