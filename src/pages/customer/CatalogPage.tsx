import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, ROAST_LEVELS } from '../../data/initialCatalog';
import { useRoastery } from '../../state/RoasteryContext';
import type { ProductCategory, RoastLevel } from '../../types/roastery';
import { ProductCard } from '../../components/customer/ProductCard';

const CATEGORY_LABELS: Record<ProductCategory, string> = {
  'Premium Espresso Blend': 'Premium Blend',
  'Komersial Espresso Blend': 'Komersial (1kg)',
  Robusta: 'Robusta',
};

export function CatalogPage() {
  const { products, isStoreOpen } = useRoastery();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('q') ?? '');
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | ProductCategory>('Semua');
  const [selectedRoast, setSelectedRoast] = useState<'Semua' | RoastLevel>('Semua');

  useEffect(() => {
    const paramQ = searchParams.get('q') ?? '';
    if (paramQ !== search) {
      setSearch(paramQ);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (selectedCategory !== 'Semua' && p.category !== selectedCategory) return false;
      if (selectedRoast !== 'Semua' && p.roastLevel !== selectedRoast) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.category.toLowerCase().includes(q) &&
        !p.roastLevel.toLowerCase().includes(q) &&
        !(p.tastingNotes ?? '').toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [products, search, selectedCategory, selectedRoast]);

  function handleResetFilters() {
    setSearch('');
    setSelectedCategory('Semua');
    setSelectedRoast('Semua');
    if (searchParams.has('q')) {
      setSearchParams({});
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 pt-4 pb-24 space-y-4">
      {!isStoreOpen && (
        <div
          role="alert"
          className="bg-[#FDECEA] border border-[#F6C8C4] text-[#B3261E] rounded-2xl p-4 text-sm font-medium"
        >
          Roastery sedang tutup sementara. Anda tetap dapat melihat katalog, namun pemesanan
          dinonaktifkan hingga toko buka kembali.
        </div>
      )}

      {/* Search Bar */}
      <div className="flex items-center gap-2.5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#8A7468] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari blend, robusta, sangrai, catatan rasa..."
            aria-label="Cari varian biji kopi"
            className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl bg-white border border-[#EAE2D9] text-sm text-[#3E2723] placeholder:text-[#8A7468] focus:outline-none focus:border-[#3E2723] shadow-2xs"
          />
        </div>
        <button
          type="button"
          onClick={handleResetFilters}
          title="Reset filter pencarian"
          aria-label="Reset filter pencarian"
          className="w-11 h-11 shrink-0 rounded-xl bg-white border border-[#EAE2D9] hover:border-[#3E2723] text-[#3E2723] flex items-center justify-center cursor-pointer transition-colors shadow-2xs"
        >
          <SlidersHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* Category & Roast Filters */}
      <section className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {(['Semua', ...CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[38px] px-4 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#3E2723] text-[#FAF7F4]'
                    : 'bg-white border border-[#EAE2D9] text-[#3E2723] hover:bg-[#F5EDE4]'
                }`}
              >
                {cat === 'Semua' ? 'Semua Koleksi' : CATEGORY_LABELS[cat]}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['Semua', ...ROAST_LEVELS] as const).map((roast) => {
            const active = selectedRoast === roast;
            return (
              <button
                key={roast}
                type="button"
                onClick={() => setSelectedRoast(roast)}
                className={`min-h-[34px] px-3.5 py-1 rounded-xl text-xs whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#F5EDE4] border border-[#D99B52] text-[#3E2723] font-semibold'
                    : 'bg-white border border-[#EAE2D9] text-[#8A7468] hover:text-[#3E2723] font-medium'
                }`}
              >
                {roast === 'Semua' ? 'Semua Sangrai' : roast}
              </button>
            );
          })}
        </div>
      </section>

      {/* Heading + Count */}
      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <h1 className="font-editorial text-xl sm:text-2xl font-bold text-[#3E2723]">
          Koleksi Biji Kopi Resmi
        </h1>
        <span className="px-2.5 py-0.5 rounded-lg bg-[#F5EDE4] text-[#8A7468] text-xs font-medium tabular-nums">
          Menampilkan {filteredProducts.length} Varian
        </span>
      </div>

      {/* 4-column Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white border border-[#EAE2D9] rounded-2xl p-8 text-center space-y-3">
          <p className="font-editorial text-lg font-semibold text-[#3E2723]">
            Varian Tidak Ditemukan
          </p>
          <p className="text-sm text-[#8A7468]">
            Coba ubah kata kunci pencarian atau reset filter kategori dan sangrai.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-[#3E2723] text-[#FAF7F4] text-xs font-semibold cursor-pointer"
          >
            Tampilkan Semua Varian
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
