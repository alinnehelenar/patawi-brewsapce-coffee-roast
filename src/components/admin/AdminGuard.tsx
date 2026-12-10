import React from 'react';
import { Navigate } from 'react-router-dom';
import { Store } from 'lucide-react';
import { useRoastery } from '../../state/RoasteryContext';

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const { isAdmin, isStoreOpen, toggleStoreOpen } = useRoastery();

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 pt-4 pb-24 space-y-4">
      {/* Admin Store Status Control Bar */}
      <div className="bg-white border border-[#EAE2D9] rounded-2xl shadow-sm p-3.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#F5EDE4] flex items-center justify-center shrink-0">
            <Store className="w-4 h-4 text-[#3E2723]" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#3E2723]">Status Operasional Roastery</p>
            <p className="text-[11px] text-[#8A7468]">
              {isStoreOpen
                ? 'Toko Buka · Pelanggan dapat checkout'
                : 'Toko Tutup · Checkout pelanggan dinonaktifkan'}
            </p>
          </div>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={isStoreOpen}
          onClick={toggleStoreOpen}
          className={`min-h-[40px] px-4 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
            isStoreOpen
              ? 'bg-[#E6F4EE] text-[#0B6B43] border border-[#BCE3D1]'
              : 'bg-[#FDECEA] text-[#B3261E] border border-[#F6C8C4]'
          }`}
        >
          {isStoreOpen ? 'Toko Buka' : 'Toko Tutup'}
        </button>
      </div>

      {children}
    </div>
  );
}
