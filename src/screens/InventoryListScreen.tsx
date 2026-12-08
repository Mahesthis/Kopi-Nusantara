import React, { useMemo, useState } from 'react';
import { ScreenId, StockItem, StorageLocation } from '../types';

interface InventoryListScreenProps {
  stockItems: StockItem[];
  canAddStock?: boolean;
  onEditStock: (stockId: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

type StorageFilter = 'all' | StorageLocation;

export const InventoryListScreen: React.FC<InventoryListScreenProps> = ({
  stockItems,
  canAddStock = true,
  onEditStock,
  onNavigate,
}) => {
  const [activeFilter, setActiveFilter] = useState<StorageFilter>('all');

  const counts = useMemo(() => {
    const kulkas = stockItems.filter((s) => s.storage === 'kulkas').length;
    const dry = stockItems.filter((s) => s.storage === 'dry-storage').length;
    const freezer = stockItems.filter((s) => s.storage === 'freezer').length;
    const meja = stockItems.filter((s) => s.storage === 'meja-bar').length;
    const expiringSoon = stockItems.filter(
      (s) =>
        (s.expiryUnit === 'Hari' && s.expiryDays <= 2) ||
        s.expiryUnit === 'Jam'
    ).length;
    return {
      all: stockItems.length,
      kulkas,
      dry,
      freezer,
      meja,
      expiringSoon,
    };
  }, [stockItems]);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return stockItems;
    return stockItems.filter((s) => s.storage === activeFilter);
  }, [stockItems, activeFilter]);

  return (
    <div className="min-h-screen w-full bg-[#fdf9f3] text-[#2b1e16] flex flex-col">
      <div className="w-full max-w-4xl mx-auto flex-1 bg-[#fdf9f3] min-h-screen flex flex-col relative md:border-x md:border-[#f0e7dc] md:shadow-sm pb-24">
        {/* Top Bar & Header */}
        <header className="px-5 pt-5 pb-3 sticky top-0 z-30 bg-[#fdf9f3]/95 backdrop-blur-md border-b border-[#ebdccb]/50">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Kembali ke Menu Utama"
                onClick={() => onNavigate('main-menu')}
                className="w-9 h-9 rounded-full border border-[#ebdccb] bg-white text-[#2b1e16] flex items-center justify-center hover:bg-stone-100 transition active:scale-95 shadow-sm shrink-0"
              >
                <svg
                  className="w-4 h-4 text-[#2b1e16]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <div className="w-10 h-10 rounded-full bg-[#2b1e16] flex items-center justify-center text-amber-100 shadow-sm shrink-0">
                <svg
                  className="w-5 h-5 text-amber-200"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8zM6 1v3M10 1v3M14 1v3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-lg font-bold font-display text-[#2b1e16] leading-tight tracking-tight">
                  Kopi Rasa Nusantara
                </h1>
                <p className="text-xs text-stone-500 font-medium tabular-nums">
                  {stockItems.length} Bahan Tercatat di Barista Hub
                </p>
              </div>
            </div>

            {canAddStock && (
              <button
                type="button"
                onClick={() => onNavigate('add-stock')}
                className="hidden sm:inline-flex bg-[#c8561d] hover:bg-[#b54a17] active:scale-95 text-white font-bold text-xs px-4 py-2.5 rounded-full shadow-sm items-center gap-1.5 transition whitespace-nowrap shrink-0"
              >
                <svg
                  className="w-4 h-4 stroke-[2.5]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M12 4v16m8-8H4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Tambah Bahan</span>
              </button>
            )}
          </div>
        </header>

        <main className="flex-1 px-4 pt-4 pb-6 space-y-4">
          {/* Expiration Alert Banner */}
          {counts.expiringSoon > 0 && (
            <section className="bg-[#fcefe7] border border-[#f3d3be] rounded-2xl p-4 shadow-sm flex items-start gap-3.5">
              <div className="shrink-0 w-11 h-11 rounded-2xl bg-[#c8561d] flex items-center justify-center text-white shadow-sm">
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    clipRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    fillRule="evenodd"
                  />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-sm font-bold text-[#2b1e16] tracking-tight font-display">
                  {counts.expiringSoon} Bahan Perlu Segera Digunakan / Diolah!
                </h2>
                <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                  Masa simpan tersisa{' '}
                  <strong className="text-[#c8561d]">≤ 2 hari</strong>. Periksa
                  persediaan untuk persiapan racikan seduh es kopi &amp; menu
                  rekomendasi barista.
                </p>
              </div>
            </section>
          )}

          {/* Category Filter Tabs */}
          <nav className="flex gap-2 overflow-x-auto no-scrollbar py-1 text-xs font-semibold">
            {(
              [
                { key: 'all', label: `Semua Bahan (${counts.all})` },
                {
                  key: 'kulkas',
                  label: `Kulkas Bar (Chiller) (${counts.kulkas})`,
                },
                {
                  key: 'dry-storage',
                  label: `Dry Storage / Rak Kopi (${counts.dry})`,
                },
                { key: 'freezer', label: `Freezer Es (${counts.freezer})` },
                ...(counts.meja > 0
                  ? [
                      {
                        key: 'meja-bar' as const,
                        label: `Meja Bar (${counts.meja})`,
                      },
                    ]
                  : []),
              ] as const
            ).map((tab) => {
              const active = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveFilter(tab.key)}
                  className={`whitespace-nowrap shrink-0 px-4 py-2 rounded-full transition tabular-nums ${
                    active
                      ? 'bg-[#2b1e16] text-amber-50 shadow-sm'
                      : 'bg-white text-stone-700 border border-[#ebdccb] hover:bg-stone-50 active:scale-95'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Stock Items List */}
          {filteredItems.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 border border-dashed border-[#ebdccb] text-center">
              <p className="font-display font-bold text-base text-[#2b1e16] mb-1">
                Belum Ada Bahan di Lokasi Ini
              </p>
              <p className="text-xs text-stone-500 mb-4">
                {canAddStock
                  ? 'Tambahkan bahan baku baru atau pilih kategori penyimpanan lain.'
                  : 'Pilih kategori penyimpanan lain untuk melihat stok bahan.'}
              </p>
              {canAddStock && (
                <button
                  type="button"
                  onClick={() => onNavigate('add-stock')}
                  className="px-5 py-2.5 rounded-full bg-[#c8561d] text-white text-xs font-bold"
                >
                  + Tambah Bahan
                </button>
              )}
            </div>
          ) : (
            <section className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredItems.map((item) => {
                const isCritical =
                  item.statusTone === 'warning' ||
                  (item.expiryUnit === 'Hari' && item.expiryDays <= 2) ||
                  item.expiryUnit === 'Jam';
                const isDaily = item.statusTone === 'daily';

                return (
                  <article
                    key={item.id}
                    className="bg-white rounded-2xl p-4 border border-[#ebdccb] shadow-sm hover:border-[#f3d3be] transition duration-150 flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-stone-100">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-stone-600 bg-stone-100 px-2.5 py-1 rounded-full shrink-0">
                        <span className="material-symbols-outlined text-[14px] text-stone-500">
                          {item.storage === 'kulkas'
                            ? 'kitchen'
                            : item.storage === 'freezer'
                            ? 'ac_unit'
                            : 'shelves'}
                        </span>
                        <span>{item.storageLabel}</span>
                      </div>

                      {isCritical ? (
                        <div className="flex items-center gap-1 text-[11px] font-bold text-[#c8561d] bg-[#fdf2ea] border border-[#fbd9c4] px-2.5 py-0.5 rounded-full shrink-0 tabular-nums">
                          <span>⚠</span>
                          <span>
                            Sisa {item.expiryDays} {item.expiryUnit}
                          </span>
                        </div>
                      ) : isDaily ? (
                        <div className="flex items-center gap-1 text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full shrink-0">
                          <span>Restock Harian</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full shrink-0 tabular-nums">
                          <span>
                            ● Sisa {item.expiryDays} {item.expiryUnit}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <h3 className="font-bold text-[#2b1e16] text-[15px] leading-snug tracking-tight font-display">
                            {item.name}
                          </h3>
                          {isCritical ? (
                            <span className="text-[10px] font-bold text-[#c8561d] bg-[#fcefe7] px-2 py-0.5 rounded-full border border-[#fbd9c4] whitespace-nowrap">
                              {item.statusLabel}
                            </span>
                          ) : isDaily ? (
                            <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200 whitespace-nowrap">
                              {item.statusLabel}
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 whitespace-nowrap">
                              ✓ {item.statusLabel}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-stone-500 truncate">
                          {item.subtitle}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs font-bold bg-[#f5efe6] text-[#2b1e16] px-3 py-1.5 rounded-xl border border-[#ebdccb] whitespace-nowrap tabular-nums">
                          {item.quantity.toLocaleString('id-ID')} {item.unit}
                        </span>
                        <button
                          type="button"
                          aria-label={`Edit kuantitas ${item.name}`}
                          onClick={() => onEditStock(item.id)}
                          className="w-8 h-8 rounded-xl border border-[#ebdccb] bg-white text-stone-600 hover:text-[#2b1e16] hover:bg-stone-100 flex items-center justify-center transition active:scale-95 shadow-sm"
                        >
                          <svg
                            className="w-4 h-4 text-emerald-600"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            viewBox="0 0 24 24"
                          >
                            <path
                              d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </section>
          )}
        </main>

        {/* Mobile Floating Action Button */}
        {canAddStock && (
          <div className="sm:hidden fixed bottom-5 right-4 z-40">
            <button
              type="button"
              onClick={() => onNavigate('add-stock')}
              className="bg-[#c8561d] hover:bg-[#b54a17] active:scale-95 text-white font-bold text-sm px-5 py-3 rounded-2xl shadow-lg flex items-center gap-2 transition duration-200"
            >
              <svg
                className="w-5 h-5 stroke-[2.5]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M12 4v16m8-8H4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Tambah Bahan</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
