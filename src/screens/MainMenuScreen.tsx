import React, { useState } from 'react';
import { BranchName, ScreenId, StaffSession } from '../types';
import { canAccessPos } from '../auth/accounts';

interface MainMenuScreenProps {
  session: StaffSession;
  activeQueueCount: number;
  recipeCount: number;
  alertStockCount: number;
  onChangeActiveBranch: (branch: BranchName) => void;
  onOpenBranchPage?: (branch: BranchName) => void;
  onNavigate: (screen: ScreenId) => void;
  onLogout: () => void;
}

const BRANCH_LIST: BranchName[] = ['Malang', 'Batu', 'Surabaya'];

export const MainMenuScreen: React.FC<MainMenuScreenProps> = ({
  session,
  activeQueueCount,
  recipeCount,
  alertStockCount,
  onChangeActiveBranch,
  onOpenBranchPage,
  onNavigate,
  onLogout,
}) => {
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);

  const isPosAllowed = canAccessPos(session.role);
  const isBos = session.role === 'Bos';
  const roleLabel = isBos ? 'Owner / Bos' : session.role;

  return (
    <div className="min-h-screen w-full bg-[#fdf9f3] text-[#1c1c18] flex flex-col items-center justify-between px-6 py-8">
      <div className="w-full max-w-2xl flex-1 flex flex-col justify-between items-center py-2">
        {/* Brand Header */}
        <header className="w-full flex flex-col items-center text-center mt-2 mb-6">
          <div className="w-16 h-16 rounded-full bg-[#2b1e16] flex items-center justify-center shadow-md mb-4 ring-4 ring-[#e6e2dc]">
            <svg
              className="w-8 h-8 text-[#FAF7F0]"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M6 2v2" strokeWidth="2.2" />
              <path d="M10 2v2" strokeWidth="2.2" />
              <path d="M14 2v2" strokeWidth="2.2" />
              <path
                d="M3 8h14v7a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"
                strokeWidth="2"
              />
              <path
                d="M17 9h1a3 3 0 0 1 3 3v0a3 3 0 0 1-3 3h-1"
                strokeWidth="2"
              />
            </svg>
          </div>
          <h1 className="text-xl tracking-wider font-extrabold text-[#1F1712] uppercase mb-1 font-display">
            KOPI RASA NUSANTARA
          </h1>
          <p className="text-sm font-medium text-[#7A7269]">
            Terminal POS · Cabang {session.activeBranch}
          </p>
          <p className="mt-2.5 text-xs font-semibold text-[#54433a]">
            {session.name} · Otorisasi {roleLabel}
          </p>

          {/* Bos Branch Switcher — clicking opens dedicated branch page */}
          {session.role === 'Bos' && (
            <div className="mt-3 flex flex-col items-center gap-1.5">
              <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#f1ede7] border border-[#e6e2dc]">
                {BRANCH_LIST.map((b) => {
                  const active = session.activeBranch === b;
                  return (
                    <button
                      key={b}
                      type="button"
                      onClick={() =>
                        onOpenBranchPage
                          ? onOpenBranchPage(b)
                          : onChangeActiveBranch(b)
                      }
                      className={`px-3.5 py-1 rounded-full text-xs font-display font-bold transition-all ${
                        active
                          ? 'bg-[#2b1e16] text-white shadow-sm'
                          : 'text-[#4e4540] hover:text-[#1c1c18]'
                      }`}
                    >
                      {b}
                    </button>
                  );
                })}
              </div>
              <span className="text-[11px] text-[#7a6f68]">
                Tekan cabang untuk membuka halaman khusus Malang, Batu, atau Surabaya
              </span>
            </div>
          )}
        </header>

        {/* Navigation Cards */}
        <main className="w-full space-y-4 my-auto">
          {session.role === 'Bos' && (
            <button
              type="button"
              onClick={() => onNavigate('owner-dashboard')}
              className="w-full bg-[#2b1e16] hover:bg-[#110703] active:scale-[0.99] text-[#fdf9f3] rounded-3xl p-5 flex items-center justify-between gap-4 shadow-md transition-all text-left border border-[#110703]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-[#a23e18] text-white flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[26px]">
                    monitoring
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="font-display text-lg font-bold text-white leading-tight">
                    Laporan Owner &amp; Kinerja Cabang
                  </div>
                  <p className="text-xs text-[#d9c2b5] mt-0.5 truncate">
                    Progres barista, kasir &amp; perkembangan komponen Malang, Batu, Surabaya
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-[22px] text-[#fe8357] shrink-0">
                arrow_forward
              </span>
            </button>
          )}

          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Option 1: Pesanan (Owner Orders Dashboard for Bos, Kasir POS for Kasir, Antrean for Barista) */}
          <button
            type="button"
            onClick={() =>
              onNavigate(
                isBos ? 'owner-orders' : isPosAllowed ? 'pos-input' : 'order-queue'
              )
            }
            className="w-full min-h-[144px] bg-[#f1ede7] hover:bg-[#ebe8e2] active:scale-[0.985] rounded-3xl flex flex-col items-center justify-center p-6 text-center shadow-sm transition-all duration-150 border border-[#e6e2dc] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#80756f]"
          >
            <span className="material-symbols-outlined text-[28px] text-[#a23e18] mb-2">
              {isBos ? 'receipt_long' : isPosAllowed ? 'point_of_sale' : 'local_cafe'}
            </span>
            <span className="text-2xl font-bold text-[#2b1e16] tracking-tight font-display">
              {isBos || isPosAllowed ? 'Pesanan' : 'Antrean Bar'}
            </span>
            <span className="text-xs font-medium text-[#7a6f68] mt-1">
              {isBos
                ? 'Dasbor Pesanan Malang, Batu & Surabaya'
                : isPosAllowed
                ? `Antrean Racikan (${activeQueueCount}) & Kasir Aktif`
                : `Antrean Racikan Aktif (${activeQueueCount})`}
            </span>
          </button>

          {/* Option 2: Menu */}
          <button
            type="button"
            onClick={() => onNavigate('recipe-list')}
            className="w-full min-h-[144px] bg-[#f1ede7] hover:bg-[#ebe8e2] active:scale-[0.985] rounded-3xl flex flex-col items-center justify-center p-6 text-center shadow-sm transition-all duration-150 border border-[#e6e2dc] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#80756f]"
          >
            <span className="material-symbols-outlined text-[28px] text-[#a23e18] mb-2">
              menu_book
            </span>
            <span className="text-2xl font-bold text-[#2b1e16] tracking-tight font-display">
              Menu
            </span>
            <span className="text-xs font-medium text-[#7a6f68] mt-1">
              Katalog Produk &amp; {recipeCount} Resep Racikan
            </span>
          </button>

          {/* Option 3: Stok Bahan (Owner Inventory Dashboard for Bos) */}
          <button
            type="button"
            onClick={() =>
              onNavigate(isBos ? 'owner-inventory' : 'inventory-list')
            }
            className="w-full min-h-[144px] bg-[#f1ede7] hover:bg-[#ebe8e2] active:scale-[0.985] rounded-3xl flex flex-col items-center justify-center p-6 text-center shadow-sm transition-all duration-150 border border-[#e6e2dc] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#80756f]"
          >
            <span className="material-symbols-outlined text-[28px] text-[#a23e18] mb-2">
              inventory_2
            </span>
            <span className="text-2xl font-bold text-[#2b1e16] tracking-tight font-display">
              Stok Bahan
            </span>
            <span className="text-xs font-medium text-[#7a6f68] mt-1">
              {isBos
                ? 'Dasbor Stok Bahan Malang, Batu & Surabaya'
                : `Biji Kopi, Susu & Logistik (${alertStockCount} perlu cek)`}
            </span>
          </button>
          </div>
        </main>

        {/* Quick Queue Access (for Kasir; Barista opens Queue via main card; Bos uses dedicated Owner pages) */}
        <div className="w-full flex justify-center mt-5">
          {isPosAllowed ? (
            <button
              type="button"
              onClick={() => onNavigate('order-queue')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#e6e2dc] text-sm font-semibold text-[#2b1e16] hover:bg-[#f7f3ed] transition-colors shadow-sm"
            >
              <span className="material-symbols-outlined text-[18px] text-[#a23e18]">
                local_cafe
              </span>
              <span>Buka Layar Antrean Barista ({activeQueueCount} aktif)</span>
            </button>
          ) : isBos ? (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-[#e6e2dc] text-xs font-semibold text-[#7a6f68]">
              <span className="material-symbols-outlined text-[16px] text-[#a23e18]">
                verified_user
              </span>
              <span>Mode Pengawasan Eksekutif Owner · Malang, Batu &amp; Surabaya</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-[#e6e2dc] text-xs font-semibold text-[#7a6f68]">
              <span className="material-symbols-outlined text-[16px] text-[#a23e18]">
                lock
              </span>
              <span>Akses Kasir &amp; Tambah Resep dikunci untuk akun Barista</span>
            </div>
          )}
        </div>

        {/* Footer Keluar */}
        <footer className="w-full flex justify-center pt-8 pb-3">
          <button
            type="button"
            onClick={() => setConfirmLogoutOpen(true)}
            className="w-48 py-3.5 px-6 bg-[#a23e18] hover:bg-[#883313] text-white rounded-full font-bold text-lg flex items-center justify-center gap-2.5 shadow-[0_8px_20px_-4px_rgba(162,62,24,0.38)] transition-all duration-150 active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#a23e18]/30"
          >
            <span className="tracking-wide">Keluar</span>
            <svg
              className="w-6 h-6 stroke-[2.2] fill-none stroke-current"
              viewBox="0 0 24 24"
            >
              <path
                d="M13 12H3m5-4-4 4 4 4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M14 3v18l5-2.5V5.5L14 3z"
                fill="currentColor"
                fillOpacity="0.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </footer>
      </div>

      {/* Logout Confirmation Modal */}
      {confirmLogoutOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#110703]/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setConfirmLogoutOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border border-[#e6e2dc]"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="font-display text-lg font-bold text-[#110703] mb-2">
              Keluar Terminal Cabang {session.activeBranch}?
            </h2>
            <p className="text-sm text-[#4e4540] mb-5">
              Apakah Anda yakin ingin keluar dari sesi {session.name} ({roleLabel})?
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setConfirmLogoutOpen(false)}
                className="flex-1 h-11 rounded-full bg-[#f1ede7] text-[#1c1c18] font-semibold text-sm hover:bg-[#e6e2dc]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmLogoutOpen(false);
                  onLogout();
                }}
                className="flex-1 h-11 rounded-full bg-[#a23e18] text-white font-semibold text-sm hover:bg-[#883313]"
              >
                Ya, Keluar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
