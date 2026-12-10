import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Lock } from 'lucide-react';
import { useRoastery } from '../../state/RoasteryContext';

export function AdminLoginPage() {
  const navigate = useNavigate();
  const { isAdmin, loginAdmin } = useRoastery();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (isAdmin) {
    return <Navigate to="/admin/pesanan" replace />;
  }

  function handleLogin() {
    setError(null);
    const res = loginAdmin(email, password);
    if (!res.ok) {
      setError(res.error || 'Email atau password admin salah.');
      return;
    }
    navigate('/admin/pesanan');
  }

  return (
    <div className="min-h-screen bg-[#FAF7F4] flex flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white border border-[#EAE2D9] rounded-2xl shadow-sm p-6 space-y-5">
        <div className="space-y-2">
          <div className="w-11 h-11 rounded-2xl bg-[#3E2723] text-[#D99B52] flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="font-editorial text-2xl font-bold text-[#3E2723]">Masuk Mode Admin</h1>
          <p className="text-xs text-[#8A7468] leading-relaxed">
            Area khusus pengelola Patawi Coffee Roastery untuk mengelola pesanan, stok, harga, dan
            status buka/tutup toko.
          </p>
        </div>

        <div className="space-y-3.5">
          <div className="space-y-1">
            <label htmlFor="admin-email" className="text-xs font-medium text-[#8A7468] block">
              Email Admin
            </label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@patawicoffee.id"
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] text-sm text-[#3E2723] focus:outline-none focus:border-[#3E2723]"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="admin-password" className="text-xs font-medium text-[#8A7468] block">
              Password Admin
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password admin"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleLogin();
                }}
                className="w-full min-h-[44px] pl-3.5 pr-12 py-2 rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] text-sm text-[#3E2723] focus:outline-none focus:border-[#3E2723]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg flex items-center justify-center text-[#8A7468] hover:text-[#3E2723] cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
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
            onClick={handleLogin}
            className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#3E2723] hover:bg-[#52342F] text-[#FAF7F4] text-sm font-semibold cursor-pointer transition-colors"
          >
            Login Admin
          </button>
        </div>

        <div className="pt-2 border-t border-[#EAE2D9] text-center">
          <Link
            to="/akun"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A7468] hover:text-[#3E2723]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Halaman Customer</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
