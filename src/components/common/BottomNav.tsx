import { Link, useLocation } from 'react-router-dom';
import {
  BookOpen,
  ClipboardList,
  Clock,
  Home,
  Package,
  PlusSquare,
  ShoppingBag,
  User,
} from 'lucide-react';
import { useRoastery } from '../../state/RoasteryContext';

export function BottomNav({ mode }: { mode: 'customer' | 'admin' }) {
  const location = useLocation();
  const { totalCartCount, newOrdersCount, orders } = useRoastery();

  if (mode === 'admin') {
    const adminItems = [
      {
        to: '/admin/pesanan',
        label: 'Pesanan Masuk',
        icon: ClipboardList,
        badge: newOrdersCount,
      },
      {
        to: '/admin/produk',
        label: 'Produk & Stok',
        icon: Package,
        badge: 0,
      },
      {
        to: '/admin/tambah',
        label: 'Tambah Produk',
        icon: PlusSquare,
        badge: 0,
      },
    ];

    return (
      <nav
        aria-label="Navigasi Admin"
        className="fixed bottom-0 left-0 right-0 z-40 h-16 bg-[#FCFBF9]/95 backdrop-blur-md border-t border-[#EAE2D9]"
      >
        <div className="max-w-3xl mx-auto h-full grid grid-cols-3">
          {adminItems.map((item) => {
            const active = location.pathname === item.to;
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center justify-center min-h-[44px] px-1"
              >
                <div
                  className={`relative flex flex-col items-center justify-center gap-1 px-4 py-1.5 rounded-xl transition-colors ${
                    active
                      ? 'bg-[#3E2723] text-[#FAF7F4]'
                      : 'text-[#8A7468] hover:text-[#3E2723]'
                  }`}
                >
                  <div className="relative">
                    <Icon className="w-4 h-4" strokeWidth={active ? 2.3 : 1.9} />
                    {item.badge > 0 && (
                      <span className="absolute -top-2 -right-3 min-w-[17px] h-[17px] px-1 rounded-full bg-[#D99B52] text-[#3E2723] text-[10px] font-bold flex items-center justify-center tabular-nums">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span
                    className={`text-[11px] leading-none whitespace-nowrap ${
                      active ? 'font-semibold' : 'font-medium'
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </nav>
    );
  }

  const activeOrderCount = orders.filter((o) => o.status !== 'Selesai').length;

  const customerItems = [
    {
      to: '/',
      label: 'Beranda',
      icon: Home,
      badge: 0,
      match: (path: string) => path === '/',
    },
    {
      to: '/katalog',
      label: 'Katalog',
      icon: BookOpen,
      badge: 0,
      match: (path: string) => path === '/katalog',
    },
    {
      to: '/keranjang',
      label: 'Keranjang',
      icon: ShoppingBag,
      badge: totalCartCount,
      match: (path: string) => path === '/keranjang' || path === '/checkout',
    },
    {
      to: '/riwayat',
      label: 'Pesanan',
      icon: Clock,
      badge: activeOrderCount,
      match: (path: string) => path === '/riwayat',
    },
    {
      to: '/akun',
      label: 'Profil',
      icon: User,
      badge: 0,
      match: (path: string) => path === '/akun',
    },
  ];

  return (
    <nav
      aria-label="Navigasi Utama"
      className="fixed bottom-0 left-0 right-0 z-40 h-[66px] bg-[#FCFBF9]/95 backdrop-blur-md border-t border-[#EAE2D9]"
    >
      <div className="max-w-3xl mx-auto h-full px-1 sm:px-3 grid grid-cols-5">
        {customerItems.map((item) => {
          const active = item.match(location.pathname);
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className="flex items-center justify-center min-h-[44px]"
            >
              <div
                className={`relative flex flex-col items-center justify-center gap-1 px-2.5 sm:px-5 py-1.5 rounded-xl transition-colors ${
                  active
                    ? 'bg-[#3E2723] text-[#FAF7F4] shadow-xs'
                    : 'text-[#8A7468] hover:text-[#3E2723]'
                }`}
              >
                <div className="relative">
                  <Icon className="w-[18px] h-[18px]" strokeWidth={active ? 2.3 : 1.9} />
                  {item.badge > 0 && (
                    <span className="absolute -top-2 -right-3 min-w-[17px] h-[17px] px-1 rounded-full bg-[#D99B52] text-[#3E2723] text-[10px] font-bold flex items-center justify-center tabular-nums shadow-xs">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span
                  className={`text-[10.5px] sm:text-[11px] leading-none whitespace-nowrap ${
                    active ? 'font-semibold' : 'font-medium'
                  }`}
                >
                  {item.label}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
