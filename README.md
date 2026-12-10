# Patawi Coffee Roastery — Mobile Web Pemesanan Biji Kopi

Aplikasi web mobile-first responsif untuk pemesanan biji kopi **Patawi Coffee Roastery** (Perum Puri Intan No 91 Pabuaran, Purwokerto Utara, Kab. Banyumas, Jawa Tengah 53171 | WA: +62 813 2755 9999).

Seluruh data (katalog, stok, keranjang, pesanan, keanggotaan, dan status buka/tutup toko) disimpan secara lokal di `localStorage` dan tersinkron otomatis antar tab browser.

## Struktur File Utama

- `src/types/roastery.ts` — Definisi tipe produk, ukuran kemasan, gilingan, keranjang, pesanan, dan member.
- `src/data/initialCatalog.ts` — 14 varian biji kopi awal (Premium Espresso Blend, Komersial Espresso Blend, Robusta), informasi roastery, dan akun member contoh.
- `src/utils/roasteryLogic.ts` & `src/utils/roasteryLogic.test.ts` — Logika harga, status stok, validasi nomor HP Indonesia, progres status pesanan, dan pengurangan stok checkout beserta unit test (`node:test`).
- `src/state/storageSync.ts` & `src/state/RoasteryContext.tsx` — State bersama dan sinkronisasi `localStorage` + `BroadcastChannel` antar tab.
- `src/components/common/` — Header, BottomNav (4 menu customer / 3 menu admin), CoffeeBagVisual (SVG kemasan), StatusBadges, ToastHost, dan ConfirmModal.
- `src/components/customer/` & `src/pages/customer/` — Katalog & filter, Keranjang, Checkout mandiri, Riwayat Pesanan, Akun & Info Toko, serta QR Menu (`/menu` menggunakan `qrcode.react`).
- `src/components/admin/` & `src/pages/admin/` — Guard akses admin, Login Admin, Pesanan Masuk, Produk & Stok, serta Tambah Produk.

## Cara Menjalankan

1. Pasang dependensi:
   ```bash
   npm install
   ```
2. Jalankan server pengembangan (port 3000):
   ```bash
   npm run dev
   ```
3. Jalankan unit test logika bisnis:
   ```bash
   npx --yes tsx --test src/utils/roasteryLogic.test.ts
   ```
4. Build produksi:
   ```bash
   npm run build
   ```

## Kredensial Demo
- **Member**: `member@patawicoffee.id` / `Member123!`
- **Admin**: diatur via `VITE_ADMIN_EMAIL` dan `VITE_ADMIN_PASSWORD` (default: `admin@patawicoffee.id` / `PatawiAdmin2026!`)
