import { useMemo, useState } from 'react';
import { Minus, Plus, Search, Trash2 } from 'lucide-react';
import { CATEGORIES } from '../../data/initialCatalog';
import { useRoastery } from '../../state/RoasteryContext';
import type { BagSize, CoffeeProduct, ProductCategory } from '../../types/roastery';
import { formatRupiah, getAvailableSizes } from '../../utils/roasteryLogic';
import { ConfirmModal } from '../../components/common/ConfirmModal';
import { StockStatusBadge } from '../../components/common/StatusBadges';

function VariantPriceRow({
  product,
  size,
}: {
  product: CoffeeProduct;
  size: BagSize;
}) {
  const { updateVariantStock, updateVariantPrices } = useRoastery();
  const variant = product.variants[size];
  const [regInput, setRegInput] = useState(String(variant?.regularPrice ?? 0));
  const [memInput, setMemInput] = useState(String(variant?.memberPrice ?? 0));

  if (!variant) return null;

  const isDirty =
    Number(regInput) !== variant.regularPrice || Number(memInput) !== variant.memberPrice;

  return (
    <div className="rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] p-3 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-[#3E2723] tabular-nums">{size} gr</span>
          <StockStatusBadge stock={variant.stock} />
        </div>

        {/* Kontrol Stok (- / input / +) */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label={`Kurangi stok ${product.name} ${size} gr`}
            onClick={() => updateVariantStock(product.id, size, variant.stock - 1)}
            className="w-9 h-9 rounded-lg bg-white border border-[#EAE2D9] flex items-center justify-center text-[#3E2723] hover:bg-[#F5EDE4] cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <input
            type="number"
            min={0}
            aria-label={`Stok ${product.name} ${size} gr`}
            value={variant.stock}
            onChange={(e) =>
              updateVariantStock(product.id, size, Math.max(0, Number(e.target.value)))
            }
            className="w-16 h-9 text-center rounded-lg bg-white border border-[#EAE2D9] text-sm font-semibold text-[#3E2723] tabular-nums"
          />
          <button
            type="button"
            aria-label={`Tambah stok ${product.name} ${size} gr`}
            onClick={() => updateVariantStock(product.id, size, variant.stock + 1)}
            className="w-9 h-9 rounded-lg bg-white border border-[#EAE2D9] flex items-center justify-center text-[#3E2723] hover:bg-[#F5EDE4] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Edit Harga Regular & Member */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 items-end">
        <div className="space-y-1">
          <label className="text-[11px] font-medium text-[#8A7468] block">
            Harga Regular (Rp)
          </label>
          <input
            type="number"
            min={0}
            value={regInput}
            onChange={(e) => setRegInput(e.target.value)}
            className="w-full min-h-[38px] px-2.5 py-1 rounded-lg bg-white border border-[#EAE2D9] text-xs font-semibold text-[#3E2723] tabular-nums"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[11px] font-medium text-[#8A7468] block">
            Harga Member (Rp)
          </label>
          <input
            type="number"
            min={0}
            value={memInput}
            onChange={(e) => setMemInput(e.target.value)}
            className="w-full min-h-[38px] px-2.5 py-1 rounded-lg bg-white border border-[#EAE2D9] text-xs font-semibold text-[#3E2723] tabular-nums"
          />
        </div>

        <button
          type="button"
          disabled={!isDirty}
          onClick={() =>
            updateVariantPrices(product.id, size, Number(regInput), Number(memInput))
          }
          className="col-span-2 sm:col-span-1 min-h-[38px] px-3 py-1.5 rounded-lg bg-[#3E2723] hover:bg-[#52342F] disabled:bg-[#F5EDE4] disabled:text-[#8A7468] text-[#FAF7F4] text-xs font-semibold cursor-pointer disabled:cursor-not-allowed transition-colors"
        >
          {isDirty ? 'Simpan Harga' : `${formatRupiah(variant.regularPrice)}`}
        </button>
      </div>
    </div>
  );
}

export function AdminProductsPage() {
  const { products, deleteProduct } = useRoastery();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'Semua' | ProductCategory>('Semua');
  const [confirmDelete, setConfirmDelete] = useState<CoffeeProduct | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (categoryFilter !== 'Semua' && p.category !== categoryFilter) return false;
      if (q && !p.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [products, search, categoryFilter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="font-editorial text-2xl font-bold text-[#3E2723]">Produk & Stok</h1>
        <span className="text-xs font-medium text-[#8A7468] tabular-nums">
          {products.length} varian aktif
        </span>
      </div>

      {/* Pencarian & Filter */}
      <div className="bg-white border border-[#EAE2D9] rounded-2xl shadow-sm p-3.5 space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-[#8A7468] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari produk untuk atur stok atau harga..."
            className="w-full min-h-[42px] pl-10 pr-4 py-2 rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] text-sm text-[#3E2723]"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
          {(['Semua', ...CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`min-h-[36px] px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-[#3E2723] text-[#FAF7F4]'
                  : 'bg-[#F5EDE4] text-[#3E2723]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3.5">
        {filtered.map((product) => {
          const sizes = getAvailableSizes(product);
          return (
            <article
              key={product.id}
              className="bg-white border border-[#EAE2D9] rounded-2xl shadow-sm p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-[#8A7468]">
                    {product.category} <span aria-hidden="true">·</span> {product.roastLevel}
                  </p>
                  <h2 className="font-editorial text-lg font-bold text-[#3E2723]">{product.name}</h2>
                </div>

                <button
                  type="button"
                  onClick={() => setConfirmDelete(product)}
                  aria-label={`Hapus ${product.name}`}
                  className="min-h-[40px] min-w-[40px] rounded-xl text-[#8A7468] hover:text-[#B3261E] hover:bg-[#FDECEA] flex items-center justify-center cursor-pointer transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2.5">
                {sizes.map((size) => (
                  <VariantPriceRow key={`${product.id}-${size}`} product={product} size={size} />
                ))}
              </div>
            </article>
          );
        })}
      </div>

      <ConfirmModal
        open={Boolean(confirmDelete)}
        title="Hapus Produk?"
        description={`Varian "${confirmDelete?.name ?? ''}" akan dihapus dari katalog toko dan keranjang aktif.`}
        confirmLabel="Ya, Hapus Produk"
        danger
        onCancel={() => setConfirmDelete(null)}
        onConfirm={() => {
          if (confirmDelete) deleteProduct(confirmDelete.id);
          setConfirmDelete(null);
        }}
      />
    </div>
  );
}
