import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BAG_SIZES, CATEGORIES, ROAST_LEVELS } from '../../data/initialCatalog';
import { useRoastery } from '../../state/RoasteryContext';
import type {
  BagSize,
  ProductCategory,
  RoastLevel,
  SizeVariant,
} from '../../types/roastery';

interface SizeDraft {
  enabled: boolean;
  regularPrice: string;
  memberPrice: string;
  stock: string;
}

export function AdminAddProductPage() {
  const navigate = useNavigate();
  const { addProduct } = useRoastery();

  const [name, setName] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Premium Espresso Blend');
  const [roastLevel, setRoastLevel] = useState<RoastLevel>('Medium Roast');
  const [bagColor, setBagColor] = useState<'cream' | 'espresso' | 'kraft'>('cream');
  const [sizeDrafts, setSizeDrafts] = useState<Record<BagSize, SizeDraft>>({
    200: { enabled: true, regularPrice: '', memberPrice: '', stock: '20' },
    500: { enabled: true, regularPrice: '', memberPrice: '', stock: '20' },
    1000: { enabled: true, regularPrice: '', memberPrice: '', stock: '20' },
  });
  const [error, setError] = useState<string | null>(null);

  function updateDraft(size: BagSize, patch: Partial<SizeDraft>) {
    setSizeDrafts((prev) => ({
      ...prev,
      [size]: { ...prev[size], ...patch },
    }));
  }

  function handleSaveProduct() {
    setError(null);
    const variants: Partial<Record<BagSize, SizeVariant>> = {};
    for (const size of BAG_SIZES) {
      const d = sizeDrafts[size];
      if (!d.enabled) continue;
      variants[size] = {
        size,
        regularPrice: Number(d.regularPrice),
        memberPrice: Number(d.memberPrice),
        stock: Number(d.stock),
      };
    }

    const res = addProduct({
      name,
      category,
      roastLevel,
      bagColor,
      variants,
    });
    if (!res.ok) {
      setError(res.error || 'Gagal menambahkan produk.');
      return;
    }
    navigate('/admin/produk');
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-editorial text-2xl font-bold text-[#3E2723]">Tambah Produk Baru</h1>
        <p className="text-xs text-[#8A7468]">
          Produk baru langsung tampil di katalog pelanggan secara real-time.
        </p>
      </div>

      <div className="bg-white border border-[#EAE2D9] rounded-2xl shadow-sm p-5 space-y-4">
        <div className="space-y-1">
          <label htmlFor="new-prod-name" className="text-xs font-medium text-[#8A7468] block">
            Nama Varian Kopi <span className="text-[#B3261E]">*</span>
          </label>
          <input
            id="new-prod-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Misal: FIJNE DAG 82"
            className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] text-sm text-[#3E2723]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="space-y-1">
            <label htmlFor="new-prod-cat" className="text-xs font-medium text-[#8A7468] block">
              Kategori
            </label>
            <select
              id="new-prod-cat"
              value={category}
              onChange={(e) => {
                const nextCat = e.target.value as ProductCategory;
                setCategory(nextCat);
                if (nextCat === 'Komersial Espresso Blend') {
                  setBagColor('espresso');
                  setRoastLevel('Medium to Dark');
                } else if (nextCat === 'Robusta') {
                  setBagColor('kraft');
                } else {
                  setBagColor('cream');
                  setRoastLevel('Medium Roast');
                }
              }}
              className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] text-sm text-[#3E2723]"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="new-prod-roast" className="text-xs font-medium text-[#8A7468] block">
              Tingkat Sangrai
            </label>
            <select
              id="new-prod-roast"
              value={roastLevel}
              onChange={(e) => setRoastLevel(e.target.value as RoastLevel)}
              className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] text-sm text-[#3E2723]"
            >
              {ROAST_LEVELS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="new-prod-bag" className="text-xs font-medium text-[#8A7468] block">
              Warna Kemasan
            </label>
            <select
              id="new-prod-bag"
              value={bagColor}
              onChange={(e) => setBagColor(e.target.value as 'cream' | 'espresso' | 'kraft')}
              className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] text-sm text-[#3E2723]"
            >
              <option value="cream">Krem Putih</option>
              <option value="espresso">Hitam Espresso</option>
              <option value="kraft">Kraft Natural</option>
            </select>
          </div>
        </div>

        {/* Konfigurasi Per Ukuran */}
        <div className="space-y-2.5 pt-2">
          <p className="text-xs font-semibold text-[#3E2723]">
            Harga & Stok per Ukuran Kemasan
          </p>

          {BAG_SIZES.map((size) => {
            const draft = sizeDrafts[size];
            return (
              <div
                key={size}
                className="rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] p-3.5 space-y-3"
              >
                <label className="inline-flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.enabled}
                    onChange={(e) => updateDraft(size, { enabled: e.target.checked })}
                    className="w-4 h-4 accent-[#3E2723]"
                  />
                  <span className="text-sm font-bold text-[#3E2723] tabular-nums">
                    Aktifkan Kemasan {size} gr
                  </span>
                </label>

                {draft.enabled && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div className="space-y-1">
                      <label className="text-[11px] text-[#8A7468] block">
                        Harga Regular (Rp)
                      </label>
                      <input
                        type="number"
                        min={1000}
                        value={draft.regularPrice}
                        onChange={(e) => updateDraft(size, { regularPrice: e.target.value })}
                        placeholder="Misal: 55000"
                        className="w-full min-h-[40px] px-3 py-1.5 rounded-lg bg-white border border-[#EAE2D9] text-sm text-[#3E2723] tabular-nums"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] text-[#8A7468] block">
                        Harga Member (Rp)
                      </label>
                      <input
                        type="number"
                        min={1000}
                        value={draft.memberPrice}
                        onChange={(e) => updateDraft(size, { memberPrice: e.target.value })}
                        placeholder="Misal: 50000"
                        className="w-full min-h-[40px] px-3 py-1.5 rounded-lg bg-white border border-[#EAE2D9] text-sm text-[#3E2723] tabular-nums"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] text-[#8A7468] block">Stok Awal</label>
                      <input
                        type="number"
                        min={0}
                        value={draft.stock}
                        onChange={(e) => updateDraft(size, { stock: e.target.value })}
                        placeholder="20"
                        className="w-full min-h-[40px] px-3 py-1.5 rounded-lg bg-white border border-[#EAE2D9] text-sm text-[#3E2723] tabular-nums"
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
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
          onClick={handleSaveProduct}
          className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-[#3E2723] hover:bg-[#52342F] text-[#FAF7F4] text-sm font-semibold cursor-pointer transition-colors"
        >
          Simpan Produk Baru
        </button>
      </div>
    </div>
  );
}
