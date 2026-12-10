import { useEffect, useState } from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import { GRIND_OPTIONS, getDefaultProductImage } from '../../data/initialCatalog';
import { useRoastery } from '../../state/RoasteryContext';
import type { BagSize, CoffeeProduct, GrindOption } from '../../types/roastery';
import {
  formatRupiah,
  getAvailableSizes,
  getEffectivePrice,
} from '../../utils/roasteryLogic';
import { CoffeeBagVisual } from '../common/CoffeeBagVisual';
import { StockStatusBadge } from '../common/StatusBadges';

function getShortCategory(category: CoffeeProduct['category']): string {
  if (category === 'Premium Espresso Blend') return 'Premium Blend';
  if (category === 'Komersial Espresso Blend') return 'Komersial (1kg)';
  return 'Robusta';
}

export function ProductCard({ product }: { product: CoffeeProduct }) {
  const { activeMember, isStoreOpen, addToCart, favoriteIds, toggleFavorite } = useRoastery();
  const availableSizes = getAvailableSizes(product);
  const [selectedSize, setSelectedSize] = useState<BagSize>(availableSizes[0] ?? 1000);
  const [selectedGrind, setSelectedGrind] = useState<GrindOption>('Biji Utuh');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (!product.variants[selectedSize] && availableSizes.length > 0) {
      setSelectedSize(availableSizes[0]);
    }
  }, [availableSizes, product.variants, selectedSize]);

  const activeVariant = product.variants[selectedSize] ?? product.variants[availableSizes[0]];
  if (!activeVariant) return null;

  const isMember = Boolean(activeMember);
  const displayPrice = getEffectivePrice(activeVariant, isMember);
  const outOfStock = activeVariant.stock <= 0;
  const disabled = outOfStock || !isStoreOpen;
  const isFavorited = favoriteIds.includes(product.id);

  return (
    <article className="bg-white border border-[#EAE2D9] rounded-2xl shadow-sm p-3.5 flex flex-col justify-between gap-3 hover:border-[#D99B52]/60 transition-colors">
      <div className="space-y-2.5">
        {/* Foto Kemasan Resmi / Fallback Ilustrasi */}
        <div className="relative aspect-square rounded-xl overflow-hidden bg-[#7A7A7A]">
          {!imgFailed ? (
            <img
              src={product.imageUrl || getDefaultProductImage(product.category)}
              alt={product.name}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#FAF7F4] p-2">
              <CoffeeBagVisual
                name={product.name}
                category={product.category}
                roastLevel={product.roastLevel}
                bagColor={product.bagColor}
              />
            </div>
          )}

          <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-[#261613]/85 backdrop-blur-xs text-[#FAF7F4] text-[11px] font-semibold">
            {product.badgeLabel || 'Fresh Roast'}
          </span>

          <button
            type="button"
            onClick={() => toggleFavorite(product.id)}
            aria-label={isFavorited ? `Hapus ${product.name} dari favorit` : `Simpan ${product.name} ke favorit`}
            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/95 hover:bg-white shadow-xs flex items-center justify-center transition-colors cursor-pointer"
          >
            <Heart
              className={`w-4 h-4 ${
                isFavorited ? 'fill-[#D99B52] text-[#D99B52]' : 'text-[#3E2723]'
              }`}
            />
          </button>
        </div>

        {/* Origin & Status Stok */}
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <span className="text-[10px] font-bold tracking-wider uppercase text-[#9C5C24] truncate">
            BANYUMAS, JAWA TENGAH
          </span>
          <StockStatusBadge stock={activeVariant.stock} />
        </div>

        {/* Judul & Tasting Notes */}
        <div className="space-y-0.5">
          <h2 className="font-editorial text-[17px] font-bold text-[#3E2723] leading-snug">
            {product.name}
          </h2>
          {product.tastingNotes && (
            <p className="text-xs italic text-[#8A7468] line-clamp-1">
              {product.tastingNotes}
            </p>
          )}
        </div>

        {/* Metadata Ringkas (Roast & Kategori) */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="px-2 py-0.5 rounded-md bg-[#FAF7F4] border border-[#EAE2D9] text-[11px] text-[#3E2723] font-medium">
            {product.roastLevel}
          </span>
          <span className="px-2 py-0.5 rounded-md bg-[#FAF7F4] border border-[#EAE2D9] text-[11px] text-[#8A7468] font-medium">
            {getShortCategory(product.category)}
          </span>
        </div>

        {/* Pilihan Ukuran & Gilingan */}
        <div className="grid grid-cols-1 gap-2 pt-0.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {availableSizes.map((size) => {
              const isSelected = activeVariant.size === size;
              const sizeStock = product.variants[size]?.stock ?? 0;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                    isSelected
                      ? 'bg-[#3E2723] text-[#FAF7F4]'
                      : 'bg-[#F5EDE4] text-[#3E2723] hover:bg-[#EAE2D9]'
                  } ${sizeStock === 0 ? 'opacity-60' : ''}`}
                >
                  {size}g
                </button>
              );
            })}
          </div>

          <select
            id={`grind-${product.id}`}
            aria-label={`Pilih gilingan untuk ${product.name}`}
            value={selectedGrind}
            onChange={(e) => setSelectedGrind(e.target.value as GrindOption)}
            className="w-full min-h-[36px] px-2.5 py-1 rounded-lg bg-[#FAF7F4] border border-[#EAE2D9] text-xs text-[#3E2723] focus:outline-none focus:border-[#3E2723]"
          >
            {GRIND_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Harga & Tombol Keranjang */}
      <div className="pt-2.5 border-t border-[#EAE2D9] flex items-end justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[11px] font-medium text-[#8A7468] tabular-nums">
            {activeVariant.size.toLocaleString('id-ID')} gram
            {isMember && ' · Member'}
          </p>
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="font-mono text-base font-bold text-[#3E2723] tabular-nums">
              {formatRupiah(displayPrice)}
            </span>
            {isMember && activeVariant.memberPrice < activeVariant.regularPrice && (
              <span className="text-[11px] text-[#8A7468] line-through tabular-nums">
                {formatRupiah(activeVariant.regularPrice)}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          disabled={disabled}
          onClick={() => addToCart(product.id, activeVariant.size, selectedGrind)}
          aria-label={
            !isStoreOpen
              ? 'Toko Tutup'
              : outOfStock
                ? 'Stok Habis'
                : `Tambah ${product.name} ke keranjang`
          }
          title={!isStoreOpen ? 'Toko Tutup' : outOfStock ? 'Stok Habis' : 'Tambah ke Keranjang'}
          className="w-11 h-11 shrink-0 rounded-xl bg-[#3E2723] hover:bg-[#52342F] disabled:bg-[#F5EDE4] disabled:text-[#8A7468] text-[#FAF7F4] flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed shadow-xs"
        >
          <ShoppingBag className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
}
