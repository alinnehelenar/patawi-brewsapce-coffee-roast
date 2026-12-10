import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, ShieldCheck, SlidersHorizontal, Sparkles, Truck } from 'lucide-react';
import { STORE_INFO } from '../../data/initialCatalog';
import { useRoastery } from '../../state/RoasteryContext';
import { ProductCard } from '../../components/customer/ProductCard';

const FEATURED_IDS = [
  'fijne-dag-25-75',
  'fijne-dag-73',
  'mazzel-dragger-55',
  'fine-robusta-temanggung',
];

export function HomePage() {
  const navigate = useNavigate();
  const { products, isStoreOpen, activeMember } = useRoastery();
  const [searchInput, setSearchInput] = useState('');

  const featuredProducts = (() => {
    const matched = FEATURED_IDS.map((id) => products.find((p) => p.id === id)).filter(
      (p): p is NonNullable<typeof p> => Boolean(p)
    );
    if (matched.length >= 4) return matched;
    const extras = products.filter((p) => !matched.some((m) => m.id === p.id));
    return [...matched, ...extras].slice(0, 4);
  })();

  function handleSearchNavigate() {
    const trimmed = searchInput.trim();
    navigate(trimmed ? `/katalog?q=${encodeURIComponent(trimmed)}` : '/katalog');
  }

  return (
    <div className="max-w-6xl mx-auto px-4 pt-4 pb-24 space-y-5">
      {/* Search Bar & Filter Trigger */}
      <div className="flex items-center gap-2.5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#8A7468] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSearchNavigate();
            }}
            placeholder="Cari biji kopi, espresso blend, robusta..."
            aria-label="Cari biji kopi di Patawi"
            className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl bg-white border border-[#EAE2D9] text-sm text-[#3E2723] placeholder:text-[#8A7468] focus:outline-none focus:border-[#3E2723] shadow-2xs"
          />
        </div>
        <button
          type="button"
          onClick={handleSearchNavigate}
          aria-label="Buka filter katalog"
          className="w-11 h-11 shrink-0 rounded-xl bg-white border border-[#EAE2D9] hover:border-[#3E2723] text-[#3E2723] flex items-center justify-center cursor-pointer transition-colors shadow-2xs"
        >
          <SlidersHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* Hero Dark Espresso Card */}
      <section className="rounded-2xl bg-gradient-to-br from-[#4D2E25] via-[#3E2723] to-[#261613] text-[#FAF7F4] p-5 sm:p-7 shadow-sm">
        <div className="flex items-center justify-between gap-4 sm:gap-8">
          <div className="space-y-3 max-w-xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FAF7F4]/10 border border-[#D99B52]/30 text-[#D99B52] text-[11px] font-semibold tracking-wide uppercase">
                <Sparkles className="w-3 h-3" />
                <span>Roastery Purwokerto · Sejak 2021</span>
              </span>
              {!isStoreOpen && (
                <span className="px-2.5 py-1 rounded-lg bg-[#FDECEA] text-[#B3261E] text-[11px] font-semibold">
                  Toko Tutup
                </span>
              )}
            </div>

            <h1 className="font-editorial text-2xl sm:text-3xl font-bold leading-tight text-balance">
              Batch Sangrai Baru Patawi
            </h1>

            <p className="text-xs sm:text-sm text-[#FAF7F4]/85 leading-relaxed">
              {activeMember
                ? `Halo ${activeMember.fullName}, harga khusus Member aktif di seluruh varian. `
                : 'Biji kopi segar sangrai langsung dari Purwokerto Utara. '}
              <span className="text-[#D99B52] font-semibold">{STORE_INFO.deliveryNote}</span>.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                to="/katalog"
                className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#D99B52] hover:bg-[#e1a862] text-[#3E2723] text-xs sm:text-sm font-bold transition-colors"
              >
                <span>Belanja Sekarang</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/menu"
                className="min-h-[40px] inline-flex items-center px-3.5 py-2 rounded-xl bg-[#FAF7F4]/10 border border-[#FAF7F4]/20 hover:bg-[#FAF7F4]/15 text-[#FAF7F4] text-xs font-semibold transition-colors"
              >
                Lihat QR Menu
              </Link>
            </div>
          </div>

          <div className="hidden sm:block w-36 h-36 rounded-2xl overflow-hidden border border-[#FAF7F4]/20 shrink-0 shadow-md">
            <img
              src="/src/assets/images/about_purwokerto_coffee_1796868463817.jpg"
              alt="Mesin sangrai Patawi Coffee Roastery"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2 Trust Feature Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-white border border-[#EAE2D9] rounded-2xl p-4 shadow-2xs flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[#F5EDE4] text-[#3E2723] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-sans text-sm font-bold text-[#3E2723]">Jaminan Sangrai Segar</h2>
              <span className="px-2 py-0.5 rounded-md bg-[#F5EDE4] text-[#9C5C24] text-[10px] font-bold tracking-wide uppercase">
                Maks. 7 Hari
              </span>
            </div>
            <p className="text-xs text-[#8A7468]">
              Dikurasi dan disangrai langsung di Pabuaran, Purwokerto Utara sebelum dikemas.
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#EAE2D9] rounded-2xl p-4 shadow-2xs flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[#F5EDE4] text-[#3E2723] flex items-center justify-center shrink-0">
            <Truck className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-sans text-sm font-bold text-[#3E2723]">Kurir In-House Patawi</h2>
              <span className="px-2 py-0.5 rounded-md bg-[#E6F4EE] text-[#0B6B43] text-[10px] font-bold tracking-wide uppercase">
                Gratis Ongkir
              </span>
            </div>
            <p className="text-xs text-[#8A7468]">
              Radius maks. 5 km Purwokerto · Kloter 1 (13.00 WIB) &amp; Kloter 2 (16.00 WIB).
            </p>
          </div>
        </div>
      </section>

      {/* Koleksi Biji Kopi (4 Pilihan Unggulan) */}
      <section className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#3E2723]">
              Koleksi Biji Kopi
            </h2>
            <span className="px-2.5 py-0.5 rounded-lg bg-[#F5EDE4] text-[#8A7468] text-xs font-medium">
              4 Pilihan Unggulan
            </span>
          </div>

          <Link
            to="/katalog"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#3E2723] hover:text-[#D99B52] transition-colors"
          >
            <span>Lihat Semua</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
