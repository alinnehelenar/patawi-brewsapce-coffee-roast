import { Link } from 'react-router-dom';
import { ArrowLeft, Copy, MapPin, Phone } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import {
  CATEGORIES,
  STORE_INFO,
  getDefaultProductImage,
} from '../../data/initialCatalog';
import { useRoastery } from '../../state/RoasteryContext';
import { formatRupiah, getAvailableSizes } from '../../utils/roasteryLogic';
import { StockStatusBadge } from '../../components/common/StatusBadges';

export function QrMenuPage() {
  const { products, isStoreOpen, showToast } = useRoastery();
  const menuUrl =
    typeof window !== 'undefined' ? `${window.location.origin}/menu` : 'https://patawicoffee.id/menu';

  function handleCopyLink() {
    navigator.clipboard?.writeText(menuUrl).then(
      () => showToast('Tautan QR Menu berhasil disalin.', 'success'),
      () => showToast('Gagal menyalin tautan.', 'error')
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 pt-4 pb-16 space-y-6">
      <div className="flex items-center justify-between gap-3">
        <Link
          to="/"
          className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#EAE2D9] text-sm font-semibold text-[#3E2723]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Pemesanan</span>
        </Link>

        <span
          className={`px-3 py-1 rounded-lg text-xs font-semibold ${
            isStoreOpen ? 'bg-[#E6F4EE] text-[#0B6B43]' : 'bg-[#FDECEA] text-[#B3261E]'
          }`}
        >
          {isStoreOpen ? 'Roastery Buka' : 'Roastery Tutup'}
        </span>
      </div>

      {/* Header + QR Code */}
      <section className="bg-white border border-[#EAE2D9] rounded-2xl shadow-sm p-5 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center sm:text-left">
          <p className="text-xs font-semibold text-[#D99B52]">Menu Digital Read-Only</p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#3E2723]">
            {STORE_INFO.name}
          </h1>
          <p className="text-xs text-[#8A7468] flex items-center justify-center sm:justify-start gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#D99B52] shrink-0" />
            <span>{STORE_INFO.address}</span>
          </p>
          <p className="text-xs text-[#8A7468] flex items-center justify-center sm:justify-start gap-1.5">
            <Phone className="w-3.5 h-3.5 text-[#D99B52] shrink-0" />
            <span>WA: {STORE_INFO.whatsappDisplay}</span>
          </p>
          <button
            type="button"
            onClick={handleCopyLink}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#F5EDE4] hover:bg-[#EAE2D9] text-xs font-semibold text-[#3E2723] cursor-pointer mt-2"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Salin Tautan QR Menu</span>
          </button>
        </div>

        <div className="p-3 rounded-2xl bg-[#FAF7F4] border border-[#EAE2D9] flex flex-col items-center gap-2 shrink-0">
          <QRCodeSVG
            value={menuUrl}
            size={140}
            bgColor="#FAF7F4"
            fgColor="#3E2723"
            level="M"
          />
          <span className="text-[11px] font-medium text-[#8A7468]">Pindai untuk lihat menu</span>
        </div>
      </section>

      {/* Menu per Kategori */}
      {CATEGORIES.map((category) => {
        const items = products.filter((p) => p.category === category);
        if (items.length === 0) return null;

        return (
          <section key={category} className="space-y-3">
            <h2 className="font-editorial text-xl font-bold text-[#3E2723] border-b border-[#EAE2D9] pb-2">
              {category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {items.map((product) => {
                const sizes = getAvailableSizes(product);
                return (
                  <article
                    key={product.id}
                    className="bg-white border border-[#EAE2D9] rounded-2xl shadow-sm p-4 space-y-2.5"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={product.imageUrl || getDefaultProductImage(product.category)}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-xl object-cover bg-[#7A7A7A] shrink-0"
                      />
                      <div>
                        <p className="text-xs text-[#8A7468]">{product.roastLevel}</p>
                        <h3 className="font-editorial text-lg font-bold text-[#3E2723]">
                          {product.name}
                        </h3>
                        {product.tastingNotes && (
                          <p className="text-[11px] italic text-[#8A7468] line-clamp-1">
                            {product.tastingNotes}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="divide-y divide-[#EAE2D9]">
                      {sizes.map((size) => {
                        const v = product.variants[size]!;
                        return (
                          <div
                            key={size}
                            className="py-2 flex items-center justify-between gap-2 text-xs"
                          >
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-[#3E2723] tabular-nums w-14">
                                {size} gr
                              </span>
                              <StockStatusBadge stock={v.stock} />
                            </div>
                            <div className="text-right tabular-nums">
                              <p className="font-bold text-[#3E2723]">
                                {formatRupiah(v.regularPrice)}
                              </p>
                              <p className="text-[11px] text-[#8A7468]">
                                Member: {formatRupiah(v.memberPrice)}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
