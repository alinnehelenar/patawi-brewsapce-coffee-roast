import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, Store, Truck, User } from 'lucide-react';
import { COURIER_BATCHES, STORE_INFO } from '../../data/initialCatalog';
import { useRoastery } from '../../state/RoasteryContext';
import type { CourierBatch, FulfillmentMethod } from '../../types/roastery';
import { formatRupiah, getEffectivePrice } from '../../utils/roasteryLogic';

export function CheckoutPage() {
  const navigate = useNavigate();
  const {
    cart,
    products,
    activeMember,
    isStoreOpen,
    cartSubtotal,
    submitCheckout,
  } = useRoastery();

  // Wajib diisi manual — tidak pernah diisi data dummy
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [notes, setNotes] = useState('');
  const [fulfillmentMethod, setFulfillmentMethod] = useState<FulfillmentMethod>('kurir');
  const [courierBatch, setCourierBatch] = useState<CourierBatch>(COURIER_BATCHES[0].value);
  const [error, setError] = useState<string | null>(null);

  const isMember = Boolean(activeMember);

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 pt-6 pb-24">
        <div className="bg-white border border-[#EAE2D9] rounded-2xl p-6 text-center space-y-3">
          <p className="font-editorial text-lg font-bold text-[#3E2723]">
            Tidak Ada Item untuk Checkout
          </p>
          <Link
            to="/katalog"
            className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-xl bg-[#3E2723] text-[#FAF7F4] text-sm font-semibold"
          >
            Kembali ke Katalog
          </Link>
        </div>
      </div>
    );
  }

  function handleConfirmOrder() {
    setError(null);
    const result = submitCheckout({
      customerName,
      customerPhone,
      customerEmail: customerEmail.trim() || undefined,
      customerAddress,
      city: city.trim() || undefined,
      postalCode: postalCode.trim() || undefined,
      fulfillmentMethod,
      courierBatch: fulfillmentMethod === 'kurir' ? courierBatch : undefined,
      notes,
    });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    navigate('/riwayat');
  }

  const selectedBatchInfo =
    COURIER_BATCHES.find((b) => b.value === courierBatch) ?? COURIER_BATCHES[0];

  return (
    <div className="max-w-3xl mx-auto px-4 pt-4 pb-24 space-y-4">
      <div className="flex items-center gap-3">
        <Link
          to="/keranjang"
          aria-label="Kembali ke keranjang"
          className="min-h-[44px] min-w-[44px] rounded-xl bg-white border border-[#EAE2D9] flex items-center justify-center text-[#3E2723]"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="font-editorial text-2xl font-bold text-[#3E2723]">Checkout Pesanan</h1>
          <p className="text-xs text-[#8A7468]">
            {isMember
              ? 'Status: Member Aktif (Harga Member diterapkan)'
              : 'Status: Non-Member (Harga Regular)'}
          </p>
        </div>
      </div>

      {!isStoreOpen && (
        <div className="bg-[#FDECEA] border border-[#F6C8C4] text-[#B3261E] rounded-2xl p-4 text-sm font-medium">
          Maaf, toko sedang tutup sementara. Checkout ditolak hingga toko kembali buka.
        </div>
      )}

      {/* Card 1: DATA & ALAMAT PENERIMA */}
      <section className="bg-white border border-[#EAE2D9] rounded-2xl shadow-sm p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#F5EDE4] text-[#3E2723] flex items-center justify-center">
              <User className="w-4 h-4" />
            </div>
            <h2 className="font-sans text-xs sm:text-sm font-bold tracking-wider uppercase text-[#3E2723]">
              DATA &amp; ALAMAT PENERIMA
            </h2>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-[#F5EDE4] text-[#8A7468] text-[11px] font-semibold">
            Wajib Diisi
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="space-y-1">
            <label htmlFor="checkout-name" className="text-xs font-semibold text-[#3E2723] block">
              Nama Lengkap <span className="text-[#B3261E]">*</span>
            </label>
            <input
              id="checkout-name"
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Masukkan nama lengkap penerima / pemesan"
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] text-sm text-[#3E2723] placeholder:text-[#8A7468]/80 focus:outline-none focus:border-[#3E2723]"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="checkout-phone" className="text-xs font-semibold text-[#3E2723] block">
              No. WhatsApp / Telepon <span className="text-[#B3261E]">*</span>
            </label>
            <input
              id="checkout-phone"
              type="tel"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="Contoh: 081327559999"
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] text-sm text-[#3E2723] placeholder:text-[#8A7468]/80 tabular-nums focus:outline-none focus:border-[#3E2723]"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label htmlFor="checkout-email" className="text-xs font-semibold text-[#3E2723] block">
            Alamat Email (Opsional)
          </label>
          <input
            id="checkout-email"
            type="email"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            placeholder="Masukkan alamat email Anda (opsional)"
            className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] text-sm text-[#3E2723] placeholder:text-[#8A7468]/80 focus:outline-none focus:border-[#3E2723]"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="checkout-address" className="text-xs font-semibold text-[#3E2723] block">
            Alamat Pengiriman Lengkap {fulfillmentMethod === 'kurir' && <span className="text-[#B3261E]">*</span>}
          </label>
          <textarea
            id="checkout-address"
            rows={2}
            value={customerAddress}
            onChange={(e) => setCustomerAddress(e.target.value)}
            placeholder="Masukkan alamat lengkap di Purwokerto (nama jalan, nomor rumah, RT/RW, kelurahan)"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] text-sm text-[#3E2723] placeholder:text-[#8A7468]/80 focus:outline-none focus:border-[#3E2723]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="space-y-1">
            <label htmlFor="checkout-city" className="text-xs font-semibold text-[#3E2723] block">
              Kota / Wilayah
            </label>
            <input
              id="checkout-city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Contoh: Purwokerto Utara / Banyumas"
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] text-sm text-[#3E2723] placeholder:text-[#8A7468]/80 focus:outline-none focus:border-[#3E2723]"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="checkout-postal" className="text-xs font-semibold text-[#3E2723] block">
              Kode Pos
            </label>
            <input
              id="checkout-postal"
              type="text"
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
              placeholder="Contoh: 53171"
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] text-sm text-[#3E2723] placeholder:text-[#8A7468]/80 tabular-nums focus:outline-none focus:border-[#3E2723]"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label htmlFor="checkout-notes" className="text-xs font-semibold text-[#3E2723] block">
            Catatan Pengiriman / Patokan Lokasi
          </label>
          <input
            id="checkout-notes"
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Catatan lokasi atau patokan untuk kurir (opsional)"
            className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] text-sm text-[#3E2723] placeholder:text-[#8A7468]/80 focus:outline-none focus:border-[#3E2723]"
          />
        </div>
      </section>

      {/* Card 2: METODE PENGIRIMAN / PENGAMBILAN */}
      <section className="bg-white border border-[#EAE2D9] rounded-2xl shadow-sm p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#F5EDE4] text-[#3E2723] flex items-center justify-center">
              <Truck className="w-4 h-4" />
            </div>
            <h2 className="font-sans text-xs sm:text-sm font-bold tracking-wider uppercase text-[#3E2723]">
              METODE PENGIRIMAN / PENGAMBILAN
            </h2>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-[#E6F4EE] text-[#0B6B43] text-[11px] font-bold">
            Gratis Ongkir (Rp 0)
          </span>
        </div>

        <div className="rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] p-3.5 space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold text-[#3E2723]">
              Kurir In-House Patawi (Radius Maks. 5.0 km)
            </p>
            <span className="px-2 py-0.5 rounded-md bg-[#E6F4EE] text-[#0B6B43] text-[10px] font-semibold">
              Gratis Area Purwokerto
            </span>
          </div>
          <p className="text-xs text-[#8A7468] leading-relaxed">
            Pengantaran ditangani langsung oleh tim kurir resmi Patawi Coffee Roastery. Bebas biaya
            kirim untuk pelanggan dalam radius 5 km dari roastery di Pabuaran, Purwokerto Utara.
          </p>
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => setFulfillmentMethod('kurir')}
            className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between gap-3 cursor-pointer transition-colors ${
              fulfillmentMethod === 'kurir'
                ? 'bg-[#FAF7F4] border-[#D99B52] ring-1 ring-[#D99B52]/40'
                : 'bg-white border-[#EAE2D9] hover:bg-[#FAF7F4]'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  fulfillmentMethod === 'kurir' ? 'border-[#3E2723]' : 'border-[#8A7468]'
                }`}
              >
                {fulfillmentMethod === 'kurir' && (
                  <span className="w-2 h-2 rounded-full bg-[#3E2723]" />
                )}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-sm font-bold text-[#3E2723]">Kurir In-House Patawi</span>
                  <span className="px-2 py-0.5 rounded-md bg-[#E6F4EE] text-[#0B6B43] text-[10px] font-bold">
                    GRATIS ONGKIR
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-[#F5EDE4] text-[#9C5C24] text-[10px] font-semibold">
                    Maks. 5 km
                  </span>
                </div>
                <p className="text-xs text-[#8A7468] mt-0.5">
                  Pengantaran langsung oleh armada internal Patawi Purwokerto
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-[#E6F4EE] text-[#0B6B43] text-xs font-bold whitespace-nowrap shrink-0">
              Gratis (Rp 0)
            </span>
          </button>

          <button
            type="button"
            onClick={() => setFulfillmentMethod('ambil')}
            className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between gap-3 cursor-pointer transition-colors ${
              fulfillmentMethod === 'ambil'
                ? 'bg-[#FAF7F4] border-[#D99B52] ring-1 ring-[#D99B52]/40'
                : 'bg-white border-[#EAE2D9] hover:bg-[#FAF7F4]'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  fulfillmentMethod === 'ambil' ? 'border-[#3E2723]' : 'border-[#8A7468]'
                }`}
              >
                {fulfillmentMethod === 'ambil' && (
                  <span className="w-2 h-2 rounded-full bg-[#3E2723]" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold text-[#3E2723]">Ambil di Toko (Self Pick-up)</span>
                  <Store className="w-3.5 h-3.5 text-[#3E2723]" />
                </div>
                <p className="text-xs text-[#8A7468] mt-0.5">
                  Patawi Coffee Roastery · Pabuaran, Purwokerto Utara
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-[#E6F4EE] text-[#0B6B43] text-xs font-bold whitespace-nowrap shrink-0">
              Gratis (Rp 0)
            </span>
          </button>
        </div>

        {fulfillmentMethod === 'ambil' && (
          <div className="rounded-xl bg-[#F5EDE4] p-3 text-xs text-[#3E2723] flex items-start gap-2">
            <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#3E2723]" />
            <span>{STORE_INFO.address}</span>
          </div>
        )}
      </section>

      {/* Card 3: PILIH JADWAL KLOTER PENGANTARAN HARI INI */}
      {fulfillmentMethod === 'kurir' && (
        <section className="bg-white border border-[#EAE2D9] rounded-2xl shadow-sm p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#F5EDE4] text-[#3E2723] flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-sans text-xs sm:text-sm font-bold tracking-wider uppercase text-[#3E2723]">
                  PILIH JADWAL KLOTER PENGANTARAN HARI INI
                </h2>
                <p className="text-xs text-[#8A7468]">
                  Pilih sesi keberangkatan kurir in-house Patawi
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-[#F5EDE4] text-[#8A7468] text-[11px] font-semibold">
              2 Jadwal Kloter
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {COURIER_BATCHES.map((batch) => {
              const selected = courierBatch === batch.value;
              return (
                <button
                  key={batch.value}
                  type="button"
                  onClick={() => setCourierBatch(batch.value)}
                  className={`p-3.5 rounded-xl border text-left space-y-1 cursor-pointer transition-colors ${
                    selected
                      ? 'bg-[#FAF7F4] border-[#D99B52] ring-1 ring-[#D99B52]/40'
                      : 'bg-white border-[#EAE2D9] hover:bg-[#FAF7F4]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          selected ? 'border-[#3E2723]' : 'border-[#8A7468]'
                        }`}
                      >
                        {selected && <span className="w-2 h-2 rounded-full bg-[#3E2723]" />}
                      </div>
                      <span className="text-sm font-bold text-[#3E2723] tabular-nums">
                        {batch.value}
                      </span>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold whitespace-nowrap ${
                        selected
                          ? 'bg-[#3E2723] text-[#FAF7F4]'
                          : 'bg-[#F5EDE4] text-[#8A7468]'
                      }`}
                    >
                      {batch.label}
                    </span>
                  </div>
                  <p className="text-xs text-[#8A7468] pl-6">{batch.desc}</p>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-[#8A7468]">Jadwal Terpilih:</span>
            <span className="font-bold text-[#3E2723] tabular-nums">
              {selectedBatchInfo.value} ({selectedBatchInfo.label})
            </span>
          </div>
        </section>
      )}

      {/* Card 4: Ringkasan Item & Konfirmasi */}
      <section className="bg-white border border-[#EAE2D9] rounded-2xl shadow-sm p-4 sm:p-5 space-y-3">
        <h2 className="font-editorial text-base font-bold text-[#3E2723]">Ringkasan Pesanan</h2>
        <div className="divide-y divide-[#EAE2D9]">
          {cart.map((item) => {
            const product = products.find((p) => p.id === item.productId);
            const variant = product?.variants[item.size];
            if (!product || !variant) return null;
            const unitPrice = getEffectivePrice(variant, isMember);
            return (
              <div key={item.key} className="py-2 flex items-center justify-between gap-3 text-sm">
                <div>
                  <p className="font-medium text-[#3E2723]">
                    {product.name} ({item.size} gr)
                  </p>
                  <p className="text-xs text-[#8A7468]">
                    {item.grind} × {item.quantity}
                  </p>
                </div>
                <span className="font-semibold text-[#3E2723] tabular-nums">
                  {formatRupiah(unitPrice * item.quantity)}
                </span>
              </div>
            );
          })}
        </div>

        <div className="pt-3 border-t border-[#EAE2D9] space-y-1.5 text-sm">
          <div className="flex justify-between text-[#8A7468]">
            <span>Ongkos Kirim</span>
            <span>
              {fulfillmentMethod === 'kurir'
                ? 'Gratis (Kurir In-House ≤ 5 km)'
                : 'Rp 0 (Ambil di Toko)'}
            </span>
          </div>
          <div className="flex justify-between text-lg font-bold text-[#3E2723]">
            <span>Total Pembayaran</span>
            <span className="tabular-nums">{formatRupiah(cartSubtotal)}</span>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl bg-[#FDECEA] border border-[#F6C8C4] text-[#B3261E] px-3.5 py-2.5 text-xs font-medium"
          >
            {error}
          </div>
        )}

        <button
          type="button"
          disabled={!isStoreOpen}
          onClick={handleConfirmOrder}
          className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#3E2723] hover:bg-[#52342F] disabled:bg-[#F5EDE4] disabled:text-[#8A7468] text-[#FAF7F4] text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          {isStoreOpen ? 'Buat Pesanan Sekarang' : 'Toko Tutup — Tidak Dapat Checkout'}
        </button>
      </section>
    </div>
  );
}
