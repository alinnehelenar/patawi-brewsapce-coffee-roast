import { Link } from 'react-router-dom';
import { Bell, LogOut, User } from 'lucide-react';
import { useRoastery } from '../../state/RoasteryContext';

export function Header({ mode }: { mode: 'customer' | 'admin' }) {
  const { activeMember, isStoreOpen, isAdmin, logoutAdmin, orders, totalCartCount } = useRoastery();
  const hasNotification =
    totalCartCount > 0 || orders.some((o) => o.status !== 'Selesai');

  return (
    <header className="sticky top-0 z-30 h-[58px] bg-[#FCFBF9]/95 backdrop-blur-md border-b border-[#EAE2D9]">
      <div className="max-w-6xl mx-auto h-full px-4 flex items-center justify-between gap-3">
        <Link
          to={mode === 'admin' ? '/admin/pesanan' : '/'}
          className="flex flex-col justify-center leading-none"
          aria-label="Patawi Coffee Roastery"
        >
          <span className="font-editorial text-xl font-bold text-[#3E2723] tracking-tight">
            Patawi
          </span>
          <span className="text-[11px] font-medium text-[#8A7468] mt-0.5">
            {mode === 'admin' ? 'Coffee · Admin' : 'Coffee'}
          </span>
        </Link>

        <div className="flex items-center gap-2.5 shrink-0">
          {mode === 'admin' && isAdmin ? (
            <button
              type="button"
              onClick={logoutAdmin}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F5EDE4] hover:bg-[#EAE2D9] text-[#3E2723] text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout Admin</span>
            </button>
          ) : (
            <>
              {!isStoreOpen && (
                <span className="px-2.5 py-1 rounded-lg bg-[#FDECEA] text-[#B3261E] text-xs font-semibold whitespace-nowrap">
                  Toko Tutup
                </span>
              )}
              {activeMember && (
                <Link
                  to="/akun"
                  className="px-2.5 py-1 rounded-lg bg-[#F5EDE4] border border-[#D99B52]/40 text-[#3E2723] text-xs font-semibold whitespace-nowrap"
                >
                  Member Aktif
                </Link>
              )}

              <Link
                to="/riwayat"
                aria-label="Notifikasi Pesanan"
                className="relative w-9 h-9 rounded-full hover:bg-[#F5EDE4] flex items-center justify-center text-[#3E2723] transition-colors"
              >
                <Bell className="w-4 h-4" />
                {hasNotification && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#D99B52]" />
                )}
              </Link>

              <Link
                to="/akun"
                aria-label="Akun & Info Toko"
                className="w-9 h-9 rounded-full bg-[#3E2723] hover:bg-[#52342F] text-[#FAF7F4] flex items-center justify-center transition-colors shadow-xs"
              >
                <User className="w-4 h-4" />
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
