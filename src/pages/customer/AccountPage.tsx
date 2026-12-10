import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  ExternalLink,
  LogOut,
  MapPin,
  Phone,
  QrCode,
  ShieldCheck,
} from 'lucide-react';
import { STORE_INFO } from '../../data/initialCatalog';
import { useRoastery } from '../../state/RoasteryContext';

export function AccountPage() {
  const {
    activeMember,
    isStoreOpen,
    isAdmin,
    loginMember,
    registerMember,
    logoutMember,
  } = useRoastery();

  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  function handleMemberLogin() {
    setAuthError(null);
    const res = loginMember(loginEmail, loginPassword);
    if (!res.ok) {
      setAuthError(res.error || 'Gagal login member.');
      return;
    }
    setLoginEmail('');
    setLoginPassword('');
  }

  function handleMemberRegister() {
    setAuthError(null);
    const res = registerMember({
      fullName: regName,
      email: regEmail,
      phone: regPhone,
      password: regPassword,
    });
    if (!res.ok) {
      setAuthError(res.error || 'Gagal daftar member.');
      return;
    }
    setRegName('');
    setRegEmail('');
    setRegPhone('');
    setRegPassword('');
  }

  return (
    <div className="max-w-3xl mx-auto px-4 pt-4 pb-24 space-y-5">
      <h1 className="font-editorial text-2xl font-bold text-[#3E2723]">Akun & Info Toko</h1>

      {/* Member Card */}
      <section className="bg-white border border-[#EAE2D9] rounded-2xl shadow-sm p-5 space-y-4">
        {activeMember ? (
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F5EDE4] border border-[#D99B52]/40 text-[#3E2723] text-xs font-semibold">
                  <Award className="w-3.5 h-3.5 text-[#D99B52]" />
                  <span>Member Aktif</span>
                </span>
                <h2 className="font-editorial text-xl font-bold text-[#3E2723] pt-1">
                  {activeMember.fullName}
                </h2>
                <p className="text-xs text-[#8A7468]">
                  {activeMember.email} <span aria-hidden="true">·</span> {activeMember.phone}
                </p>
              </div>
            </div>

            <p className="text-xs text-[#0B6B43] bg-[#E6F4EE] border border-[#BCE3D1] rounded-xl p-3 font-medium">
              Seluruh harga di katalog, keranjang, dan checkout otomatis menggunakan Harga Member.
            </p>

            <button
              type="button"
              onClick={logoutMember}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5EDE4] hover:bg-[#EAE2D9] text-[#3E2723] text-sm font-semibold cursor-pointer transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout Member</span>
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-1">
              <h2 className="font-editorial text-lg font-bold text-[#3E2723]">
                Keanggotaan Patawi Roastery
              </h2>
              <p className="text-xs text-[#8A7468]">
                Masuk atau daftar member untuk langsung menikmati harga khusus Member di seluruh varian.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#FAF7F4] border border-[#EAE2D9]">
              <button
                type="button"
                onClick={() => {
                  setTab('login');
                  setAuthError(null);
                }}
                className={`min-h-[40px] rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  tab === 'login'
                    ? 'bg-[#3E2723] text-[#FAF7F4]'
                    : 'text-[#8A7468] hover:text-[#3E2723]'
                }`}
              >
                Login Member
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab('register');
                  setAuthError(null);
                }}
                className={`min-h-[40px] rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  tab === 'register'
                    ? 'bg-[#3E2723] text-[#FAF7F4]'
                    : 'text-[#8A7468] hover:text-[#3E2723]'
                }`}
              >
                Daftar Member
              </button>
            </div>

            {tab === 'login' ? (
              <div className="space-y-3">
                <div className="space-y-1">
                  <label htmlFor="member-login-email" className="text-xs font-medium text-[#8A7468] block">
                    Email Member
                  </label>
                  <input
                    id="member-login-email"
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="member@patawicoffee.id"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] text-sm text-[#3E2723] focus:outline-none focus:border-[#3E2723]"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="member-login-pass" className="text-xs font-medium text-[#8A7468] block">
                    Password
                  </label>
                  <input
                    id="member-login-pass"
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Masukkan password"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleMemberLogin();
                    }}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] text-sm text-[#3E2723] focus:outline-none focus:border-[#3E2723]"
                  />
                </div>

                <p className="text-[11px] text-[#8A7468]">
                  Akun contoh: <span className="font-medium text-[#3E2723]">member@patawicoffee.id</span> /{' '}
                  <span className="font-medium text-[#3E2723]">Member123!</span>
                </p>

                {authError && (
                  <p role="alert" className="text-xs font-medium text-[#B3261E] bg-[#FDECEA] rounded-xl p-2.5">
                    {authError}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleMemberLogin}
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#3E2723] hover:bg-[#52342F] text-[#FAF7F4] text-sm font-semibold cursor-pointer transition-colors"
                >
                  Masuk sebagai Member
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="space-y-1">
                  <label htmlFor="reg-name" className="text-xs font-medium text-[#8A7468] block">
                    Nama Lengkap
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Nama lengkap Anda"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] text-sm text-[#3E2723]"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="reg-email" className="text-xs font-medium text-[#8A7468] block">
                    Email
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] text-sm text-[#3E2723]"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="reg-phone" className="text-xs font-medium text-[#8A7468] block">
                    No. WhatsApp / HP
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="081234567890"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] text-sm text-[#3E2723]"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="reg-pass" className="text-xs font-medium text-[#8A7468] block">
                    Password (min. 6 karakter)
                  </label>
                  <input
                    id="reg-pass"
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Buat password"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF7F4] border border-[#EAE2D9] text-sm text-[#3E2723]"
                  />
                </div>

                {authError && (
                  <p role="alert" className="text-xs font-medium text-[#B3261E] bg-[#FDECEA] rounded-xl p-2.5">
                    {authError}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleMemberRegister}
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#D99B52] hover:bg-[#c88a41] text-[#3E2723] text-sm font-semibold cursor-pointer transition-colors"
                >
                  Daftar & Aktifkan Member
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Info Roastery & QR Menu & Admin */}
      <section className="bg-white border border-[#EAE2D9] rounded-2xl shadow-sm p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-editorial text-lg font-bold text-[#3E2723]">Informasi Roastery</h2>
          <span
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
              isStoreOpen ? 'bg-[#E6F4EE] text-[#0B6B43]' : 'bg-[#FDECEA] text-[#B3261E]'
            }`}
          >
            {isStoreOpen ? 'Toko Buka' : 'Toko Tutup'}
          </span>
        </div>

        <div className="space-y-3 text-sm text-[#3E2723]">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#D99B52] shrink-0 mt-0.5" />
            <span>{STORE_INFO.address}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone className="w-4 h-4 text-[#D99B52] shrink-0" />
            <a
              href={`https://wa.me/${STORE_INFO.whatsappDigits}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#3E2723] hover:underline tabular-nums"
            >
              <span>{STORE_INFO.whatsappDisplay}</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#8A7468]" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
          <Link
            to="/menu"
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5EDE4] hover:bg-[#EAE2D9] text-[#3E2723] text-sm font-semibold transition-colors"
          >
            <QrCode className="w-4 h-4" />
            <span>Buka QR Menu (/menu)</span>
          </Link>

          <Link
            to={isAdmin ? '/admin/pesanan' : '/admin/login'}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#3E2723] hover:bg-[#52342F] text-[#FAF7F4] text-sm font-semibold transition-colors"
          >
            <ShieldCheck className="w-4 h-4 text-[#D99B52]" />
            <span>{isAdmin ? 'Buka Dashboard Admin' : 'Masuk Admin'}</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
