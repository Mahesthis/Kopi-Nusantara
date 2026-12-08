import React, { useState } from 'react';
import { StaffSession } from '../types';
import { verifyBaristaPin, verifyEmailPassword } from '../auth/accounts';

interface LoginScreenProps {
  onLoginSuccess: (session: StaffSession) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [mode, setMode] = useState<'pin' | 'id'>('pin');
  const [pin, setPin] = useState('');
  const [pinStatus, setPinStatus] = useState<
    'idle' | 'verifying' | 'success' | 'error'
  >('idle');
  const [verifiedBranch, setVerifiedBranch] = useState<string>('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepSession, setKeepSession] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [showHelpModal, setShowHelpModal] = useState(false);

  const maxPinLength = 4;

  const handlePressPin = (digit: string) => {
    if (pinStatus !== 'idle') return;
    if (pin.length < maxPinLength) {
      const nextPin = pin + digit;
      setPin(nextPin);
      if (nextPin.length === maxPinLength) {
        setPinStatus('verifying');
        setTimeout(() => {
          const session = verifyBaristaPin(nextPin);
          if (session) {
            setVerifiedBranch(session.activeBranch);
            setPinStatus('success');
            setTimeout(() => {
              onLoginSuccess(session);
            }, 450);
          } else {
            setPinStatus('error');
            setTimeout(() => {
              setPin('');
              setPinStatus('idle');
            }, 950);
          }
        }, 380);
      }
    }
  };

  const handleBackspace = () => {
    if (pinStatus !== 'idle') return;
    setPin((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    if (pinStatus !== 'idle') return;
    setPin('');
  };

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError(null);

    if (!email.trim() || !password) {
      setEmailError('Masukkan email akun cabang atau owner dan kata sandi.');
      return;
    }

    setAuthLoading(true);
    setTimeout(() => {
      const session = verifyEmailPassword(email, password);
      setAuthLoading(false);
      if (!session) {
        setEmailError(
          'Email atau kata sandi tidak sesuai. Periksa otorisasi akun Anda.'
        );
        return;
      }
      onLoginSuccess(session);
    }, 450);
  };

  const feedbackText =
    pinStatus === 'verifying'
      ? 'Memverifikasi PIN cabang barista...'
      : pinStatus === 'success'
      ? `✓ Akses diterima! Cabang ${verifiedBranch}`
      : pinStatus === 'error'
      ? 'PIN tidak valid! Gunakan PIN resmi cabang.'
      : pin.length > 0
      ? `Memasukkan PIN (${pin.length}/${maxPinLength})...`
      : 'Sentuh keypad untuk input';

  return (
    <div className="min-h-screen w-full bg-[#fdf9f3] text-[#1c1c18] flex flex-col justify-center items-center px-4 py-8">
      <div className="w-full max-w-md flex flex-col">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center pt-2 pb-4">
          <div className="w-14 h-14 rounded-full bg-[#110703] flex items-center justify-center text-[#ffdbcf] shadow-sm mb-3">
            <svg
              className="w-7 h-7 text-[#ffdbcf]"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
              <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
              <line x1="6" x2="6" y1="1" y2="4" />
              <line x1="10" x2="10" y1="1" y2="4" />
              <line x1="14" x2="14" y1="1" y2="4" />
            </svg>
          </div>
          <h1 className="font-display text-xl font-bold text-[#110703] tracking-tight">
            KOPI RASA NUSANTARA
          </h1>
          <p className="text-sm text-[#4e4540] mt-0.5 font-medium">
            Terminal POS Barista
          </p>
        </div>

        {/* Mode Switcher Tab */}
        <div className="w-full bg-[#ebe8e2] p-1 rounded-full flex items-center mb-5 max-w-xs mx-auto">
          <button
            type="button"
            onClick={() => {
              setMode('pin');
              setEmailError(null);
            }}
            className={`flex-1 py-2.5 px-3 rounded-full font-display text-xs font-bold tracking-wide transition-all duration-200 flex items-center justify-center gap-1.5 whitespace-nowrap ${
              mode === 'pin'
                ? 'bg-[#110703] text-white shadow-sm'
                : 'text-[#4e4540] hover:text-[#1c1c18]'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">dialpad</span>
            <span>PIN Barista</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('id');
              setPin('');
              setPinStatus('idle');
            }}
            className={`flex-1 py-2.5 px-3 rounded-full font-display text-xs font-bold tracking-wide transition-all duration-200 flex items-center justify-center gap-1.5 whitespace-nowrap ${
              mode === 'id'
                ? 'bg-[#110703] text-white shadow-sm'
                : 'text-[#4e4540] hover:text-[#1c1c18]'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">badge</span>
            <span>Kasir &amp; Bos</span>
          </button>
        </div>

        {/* VIEW 1: PIN BARISTA ACCESS */}
        {mode === 'pin' ? (
          <div className="w-full rounded-[2rem] bg-white p-6 shadow-sm border border-[#e6e2dc]/60 flex flex-col items-center">
            <span className="font-display text-lg font-semibold text-[#110703] mb-1">
              Masukkan PIN Barista
            </span>
            <p className="text-sm text-[#4e4540] mb-6 text-center">
              Gunakan 4-digit PIN cabang (Malang, Batu, Surabaya)
            </p>

            {/* PIN Slots */}
            <div className="flex items-center gap-4 mb-5">
              {[1, 2, 3, 4].map((slot) => {
                const filled = slot <= pin.length;
                const isError = pinStatus === 'error';
                return (
                  <div
                    key={slot}
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-150 ${
                      isError
                        ? 'bg-[#ffdad6] shadow-sm'
                        : filled
                        ? 'bg-[#ffdbcf] shadow-sm'
                        : 'bg-[#f7f3ed]'
                    }`}
                  >
                    <div
                      className={`w-3.5 h-3.5 rounded-full transition-transform ${
                        isError
                          ? 'bg-[#ba1a1a] scale-110'
                          : filled
                          ? 'bg-[#a23e18] scale-125'
                          : 'bg-[#d2c4bd]'
                      }`}
                    />
                  </div>
                );
              })}
            </div>

            {/* Feedback */}
            <div className="h-5 mb-4 flex items-center justify-center text-center">
              <span
                className={`text-sm font-medium ${
                  pinStatus === 'verifying'
                    ? 'text-[#a23e18] font-display font-bold animate-pulse'
                    : pinStatus === 'success'
                    ? 'text-[#005312] font-display font-bold'
                    : pinStatus === 'error'
                    ? 'text-[#ba1a1a] font-display font-bold'
                    : 'text-[#4e4540]'
                }`}
              >
                {feedbackText}
              </span>
            </div>

            {/* Keypad Grid */}
            <div className="w-full max-w-xs grid grid-cols-3 gap-3">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                <button
                  key={digit}
                  type="button"
                  onClick={() => handlePressPin(digit)}
                  className="h-14 rounded-full bg-[#f7f3ed] hover:bg-[#f1ede7] active:scale-95 text-[#110703] font-display text-[22px] font-semibold flex items-center justify-center transition-all select-none shadow-sm"
                >
                  {digit}
                </button>
              ))}
              <button
                type="button"
                aria-label="Hapus Semua PIN"
                onClick={handleClear}
                className="h-14 rounded-full bg-[#ebe8e2] hover:bg-[#e6e2dc] active:scale-95 text-[#4e4540] font-display text-sm font-semibold flex items-center justify-center transition-all select-none"
              >
                C
              </button>
              <button
                type="button"
                onClick={() => handlePressPin('0')}
                className="h-14 rounded-full bg-[#f7f3ed] hover:bg-[#f1ede7] active:scale-95 text-[#110703] font-display text-[22px] font-semibold flex items-center justify-center transition-all select-none shadow-sm"
              >
                0
              </button>
              <button
                type="button"
                aria-label="Hapus Digit Terakhir"
                onClick={handleBackspace}
                className="h-14 rounded-full bg-[#ebe8e2] hover:bg-[#e6e2dc] active:scale-95 text-[#4e4540] flex items-center justify-center transition-all select-none"
              >
                <span className="material-symbols-outlined text-[20px]">
                  backspace
                </span>
              </button>
            </div>
          </div>
        ) : (
          /* VIEW 2: KASIR & BOS LOGIN */
          <form
            onSubmit={handleEmailLogin}
            className="w-full rounded-[2rem] bg-white p-5 shadow-sm border border-[#e6e2dc]/60"
          >
            <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#f7f3ed] mb-4">
              <span
                className="material-symbols-outlined text-[#a23e18]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                verified_user
              </span>
              <div className="flex flex-col">
                <span className="font-display text-xs font-bold text-[#110703]">
                  Otorisasi Akun Kasir &amp; Owner (Bos)
                </span>
                <span className="text-xs text-[#4e4540]">
                  Masuk sesuai akun cabang atau manajemen pusat
                </span>
              </div>
            </div>

            {emailError && (
              <div className="mb-4 p-3 rounded-2xl bg-[#ffdad6] text-[#93000a] text-xs font-semibold flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] shrink-0">
                  error
                </span>
                <span>{emailError}</span>
              </div>
            )}

            <div className="mb-4">
              <label
                htmlFor="account-email"
                className="block font-display text-xs font-bold text-[#110703] mb-1.5"
              >
                Email Akun Kedai
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3.5 text-[#4e4540] material-symbols-outlined text-[20px]">
                  mail
                </span>
                <input
                  id="account-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(null);
                  }}
                  placeholder="Contoh: kasirmalang@gmail.com"
                  className="w-full h-12 pl-11 pr-4 bg-[#f7f3ed] text-[#110703] text-sm font-medium rounded-2xl border border-[#e6e2dc] focus:outline-none focus:bg-white focus:border-[#a23e18]"
                />
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="account-password"
                  className="block font-display text-xs font-bold text-[#110703]"
                >
                  Kata Sandi Otorisasi
                </label>
                <span className="text-xs text-[#4e4540]">Min. 8 Karakter</span>
              </div>
              <div className="relative flex items-center">
                <span className="absolute left-3.5 text-[#4e4540] material-symbols-outlined text-[20px]">
                  lock
                </span>
                <input
                  id="account-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (emailError) setEmailError(null);
                  }}
                  placeholder="••••••••"
                  className="w-full h-12 pl-11 pr-12 bg-[#f7f3ed] text-[#110703] text-sm font-medium rounded-2xl border border-[#e6e2dc] focus:outline-none focus:bg-white focus:border-[#a23e18]"
                />
                <button
                  type="button"
                  aria-label="Tampilkan atau sembunyikan kata sandi"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 text-[#4e4540] hover:text-[#110703] p-1.5 flex items-center justify-center"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            <label className="flex items-center justify-between p-3 rounded-2xl bg-[#f7f3ed] mb-5 cursor-pointer">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#2b1e16] text-[20px]">
                  lock_clock
                </span>
                <span className="text-sm text-[#1c1c18]">
                  Tetap aktif selama shift berjalan
                </span>
              </div>
              <input
                type="checkbox"
                checked={keepSession}
                onChange={(e) => setKeepSession(e.target.checked)}
                className="w-5 h-5 accent-[#a23e18] rounded cursor-pointer"
              />
            </label>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full h-14 rounded-full bg-[#a23e18] hover:bg-[#6f2000] active:scale-[0.98] text-white font-display font-bold text-base flex items-center justify-center gap-2 shadow-md transition-all duration-150 disabled:opacity-70"
            >
              {authLoading ? (
                <>
                  <span className="material-symbols-outlined animate-spin text-[20px]">
                    autorenew
                  </span>
                  <span>Mengautentikasi...</span>
                </>
              ) : (
                <>
                  <span>Masuk Terminal POS</span>
                  <span className="material-symbols-outlined text-[20px]">
                    arrow_forward
                  </span>
                </>
              )}
            </button>
          </form>
        )}

        {/* Staff Support */}
        <div className="w-full flex items-center justify-center py-4">
          <button
            type="button"
            onClick={() => setShowHelpModal(true)}
            className="inline-flex items-center gap-1.5 text-[#4e4540] hover:text-[#110703] font-display text-xs font-bold transition-colors py-2 px-4 rounded-full hover:bg-[#f1ede7]"
          >
            <span className="material-symbols-outlined text-[16px] text-[#a23e18]">
              help
            </span>
            <span>Lupa PIN? Bantuan Otorisasi</span>
          </button>
        </div>

        {/* Device Meta */}
        <div className="w-full flex items-center justify-center text-center py-1 text-[#80756f] font-display text-[11px] font-bold">
          <span>POS Multi-Cabang · Malang · Batu · Surabaya</span>
        </div>
      </div>

      {/* Help Modal */}
      {showHelpModal && (
        <div
          className="fixed inset-0 z-50 bg-[#110703]/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowHelpModal(false)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border border-[#e6e2dc]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-[#ffdbcf] text-[#a23e18] flex items-center justify-center">
                <span className="material-symbols-outlined text-[22px]">
                  verified_user
                </span>
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-[#110703]">
                  Otorisasi Akses Cabang
                </h2>
                <p className="text-xs text-[#4e4540]">
                  Kopi Rasa Nusantara · Multi-Branch POS
                </p>
              </div>
            </div>
            <div className="text-xs text-[#4e4540] leading-relaxed bg-[#f7f3ed] p-3.5 rounded-2xl mb-4 space-y-2">
              <p>
                <strong className="text-[#110703]">PIN Barista:</strong>{' '}
                Masukkan 4-digit PIN resmi cabang Malang, Batu, atau Surabaya
                untuk membuka antrean racikan, resep, dan stok.
              </p>
              <p>
                <strong className="text-[#110703]">Kasir &amp; Bos:</strong>{' '}
                Gunakan tab <em>Kasir &amp; Bos</em> dengan email cabang
                terdaftar atau akun owner untuk akses penuh kasir &amp;
                manajemen.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowHelpModal(false)}
              className="w-full h-11 rounded-full bg-[#2b1e16] text-white font-display text-sm font-bold"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
