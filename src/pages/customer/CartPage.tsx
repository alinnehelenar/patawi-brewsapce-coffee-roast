import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useRoastery } from '../../state/RoasteryContext';
import { formatRupiah, getEffectivePrice } from '../../utils/roasteryLogic';

export function CartPage() {
  const {
    cart,
    products,
    activeMember,
    isStoreOpen,
    cartSubtotal,
    updateCartQuantity,
    removeCartItem,
  } = useRoastery();

  const isMember = Boolean(activeMember);

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 pt-6 pb-24">
        <div className="bg-white border border-[#EAE2D9] rounded-2xl shadow-sm p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#F5EDE4] mx-auto flex items-center justify-center">
            <ShoppingBag className="w-6 h-6 text-[#3E2723]" />
          </div>
          <div className="space-y-1">
            <h1 className="font-editorial text-xl font-bold text-[#3E2723]">
              Keranjang Belanja Kosong
            </h1>
            <p className="text-sm text-[#8A7468]">
              Pilih biji kopi Espresso Blend atau Robusta dari katalog untuk mulai memesan.
            </p>
          </div>
          <Link
            to="/katalog"
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl bg-[#3E2723] text-[#FAF7F4] text-sm font-semibold hover:bg-[#52342F] transition-colors"
          >
            Jelajahi Katalog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 pt-4 pb-24 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-editorial text-2xl font-bold text-[#3E2723]">Keranjang Belanja</h1>
        <span className="text-xs font-medium text-[#8A7468]">
          {isMember ? 'Harga Member Aktif' : 'Harga Regular'}
        </span>
      </div>

      {!isStoreOpen && (
        <div className="bg-[#FDECEA] border border-[#F6C8C4] text-[#B3261E] rounded-2xl p-3.5 text-sm font-medium">
          Toko sedang tutup sementara. Checkout akan aktif kembali saat toko buka.
        </div>
      )}

      <div className="space-y-3">
        {cart.map((item) => {
          const product = products.find((p) => p.id === item.productId);
          const variant = product?.variants[item.size];
          if (!product || !variant) return null;

          const unitPrice = getEffectivePrice(variant, isMember);
          const lineTotal = unitPrice * item.quantity;

          return (
            <div
              key={item.key}
              className="bg-white border border-[#EAE2D9] rounded-2xl shadow-sm p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-0.5">
                  <h2 className="font-editorial text-base font-bold text-[#3E2723]">
                    {product.name}
                  </h2>
                  <p className="text-xs text-[#8A7468]">
                    {item.size} gr <span aria-hidden="true">·</span> {item.grind}
                  </p>
                  <p className="text-xs text-[#8A7468] tabular-nums">
                    {formatRupiah(unitPrice)} / kemasan · Stok tersisa {variant.stock}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => removeCartItem(item.key)}
                  aria-label={`Hapus ${product.name} ${item.size} gr`}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#8A7468] hover:text-[#B3261E] hover:bg-[#FDECEA] cursor-pointer transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#EAE2D9]">
                <div className="inline-flex items-center gap-2 bg-[#FAF7F4] border border-[#EAE2D9] rounded-xl p-1">
                  <button
                    type="button"
                    onClick={() => updateCartQuantity(item.key, -1)}
                    aria-label={`Kurangi jumlah ${product.name}`}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-[#3E2723] hover:bg-[#F5EDE4] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold text-[#3E2723] tabular-nums">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateCartQuantity(item.key, 1)}
                    aria-label={`Tambah jumlah ${product.name}`}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-[#3E2723] hover:bg-[#F5EDE4] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <span className="text-base font-bold text-[#3E2723] tabular-nums">
                  {formatRupiah(lineTotal)}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Ringkasan & Lanjut Checkout */}
      <div className="bg-white border border-[#EAE2D9] rounded-2xl shadow-sm p-4 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-[#8A7468]">Total Belanja</span>
          <span className="text-xl font-bold text-[#3E2723] tabular-nums">
            {formatRupiah(cartSubtotal)}
          </span>
        </div>

        <Link
          to={isStoreOpen ? '/checkout' : '#'}
          aria-disabled={!isStoreOpen}
          onClick={(e) => {
            if (!isStoreOpen) e.preventDefault();
          }}
          className={`w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-colors ${
            isStoreOpen
              ? 'bg-[#3E2723] hover:bg-[#52342F] text-[#FAF7F4]'
              : 'bg-[#F5EDE4] text-[#8A7468] cursor-not-allowed'
          }`}
        >
          <span>{isStoreOpen ? 'Lanjut ke Checkout' : 'Toko Sedang Tutup'}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
