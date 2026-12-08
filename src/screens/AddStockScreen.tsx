import React, { useState } from 'react';
import {
  ScreenId,
  StockCategory,
  StockItem,
  StorageLocation,
} from '../types';

interface AddStockScreenProps {
  staffName: string;
  existingCount: number;
  onAddStock: (item: StockItem) => void;
  onNavigate: (screen: ScreenId) => void;
}

const SUGGESTIONS = [
  'Biji Kopi Gayo',
  'Fresh Milk Greenfields',
  'Sirup Gula Aren',
  'Bubuk Matcha Uji',
];

const UNIT_OPTIONS = ['gram', 'kg', 'liter', 'ml', 'pack'];

const STORAGE_CARDS: {
  key: StorageLocation;
  title: string;
  subtitle: string;
  storageLabel: string;
  icon: 'fridge' | 'box' | 'snow' | 'bar';
}[] = [
  {
    key: 'kulkas',
    title: 'Kulkas Utama (Bar)',
    subtitle: 'Chiller 2°C - 4°C',
    storageLabel: 'Kulkas Bar (Chiller)',
    icon: 'fridge',
  },
  {
    key: 'dry-storage',
    title: 'Dry Storage',
    subtitle: 'Rak Biji & Suhu Ruang',
    storageLabel: 'Dry Storage / Rak Biji',
    icon: 'box',
  },
  {
    key: 'freezer',
    title: 'Freezer Bar',
    subtitle: 'Beku -18°C',
    storageLabel: 'Freezer Es',
    icon: 'snow',
  },
  {
    key: 'meja-bar',
    title: 'Meja Racik / Bar',
    subtitle: 'Siap Saji Harian',
    storageLabel: 'Meja Racik / Bar',
    icon: 'bar',
  },
];

const CATEGORIES: StockCategory[] = [
  'Biji Kopi',
  'Susu & Dairy',
  'Sirup & Pemanis',
  'Bubuk & Teh',
  'Topping & Es',
];

export const AddStockScreen: React.FC<AddStockScreenProps> = ({
  staffName,
  existingCount,
  onAddStock,
  onNavigate,
}) => {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState<number>(500);
  const [unit, setUnit] = useState<string>('gram');
  const [storage, setStorage] = useState<StorageLocation>('kulkas');
  const [durationVal, setDurationVal] = useState<number>(14);
  const [timeUnit, setTimeUnit] = useState<'Hari' | 'Jam'>('Hari');
  const [category, setCategory] = useState<StockCategory>('Biji Kopi');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savingState, setSavingState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [locationInfoOpen, setLocationInfoOpen] = useState(false);

  const handleQtyMinus = () => {
    setQuantity((prev) => {
      if (prev > 50) return prev - 50;
      if (prev > 1) return prev - 1;
      return 1;
    });
  };

  const handleQtyPlus = () => {
    setQuantity((prev) => (prev >= 100 ? prev + 50 : prev + 1));
  };

  const handleSave = () => {
    const cleanName = name.trim();
    if (!cleanName) {
      setErrorMsg('Mohon masukkan Nama Bahan Baku terlebih dahulu.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setErrorMsg(null);
    setSavingState('saving');

    const storageMeta =
      STORAGE_CARDS.find((c) => c.key === storage) || STORAGE_CARDS[0];
    const nextCode = `STK-${String(existingCount + 1).padStart(3, '0')}`;
    const normalizedUnit =
      unit === 'gram' ? 'g' : unit === 'liter' ? 'Liter' : unit === 'kg' ? 'Kg' : unit;
    const isCritical =
      timeUnit === 'Jam' || (timeUnit === 'Hari' && durationVal <= 2);

    const newItem: StockItem = {
      id: `stk-${Date.now()}`,
      code: nextCode,
      name: cleanName,
      subtitle: `${category} • Inventaris Barista`,
      category,
      quantity: Math.max(1, quantity),
      unit: normalizedUnit,
      storage,
      storageLabel: storageMeta.storageLabel,
      storageDetail: storageMeta.subtitle,
      expiryDays: Math.max(1, durationVal),
      expiryUnit: timeUnit,
      statusLabel: isCritical ? 'Perlu Restock' : 'Tersedia',
      statusTone: isCritical ? 'warning' : 'ok',
      notes:
        notes.trim() ||
        'Batch baru ditambahkan melalui Barista Desk. Periksa kondisi wadah secara berkala.',
      lastAudit: `${staffName} • Baru saja`,
      isPriority: isCritical,
    };

    setTimeout(() => {
      setSavingState('saved');
      setTimeout(() => {
        onAddStock(newItem);
      }, 600);
    }, 500);
  };

  const renderStorageIcon = (icon: 'fridge' | 'box' | 'snow' | 'bar') => {
    if (icon === 'fridge') {
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            d="M7 3h10a2 2 0 012 2v14a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2zM5 10h14M9 6v2m0 5v3"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </svg>
      );
    }
    if (icon === 'box') {
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </svg>
      );
    }
    if (icon === 'snow') {
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            d="M12 3v18m9-9H3m14.5 5.5l-11-11m11 0l-11 11"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </svg>
      );
    }
    return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          d="M3 3h18v4H3V3zm2 4v13a1 1 0 001 1h12a1 1 0 001-1V7"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    );
  };

  return (
    <div className="min-h-screen w-full bg-[#fcf8f2] text-[#231812] flex justify-center">
      <div className="w-full max-w-3xl bg-[#fcf8f2] min-h-screen flex flex-col md:border-x md:border-[#f0e4d8] md:shadow-sm relative">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-30 bg-[#fcf8f2]/95 backdrop-blur-md px-4 py-3.5 border-b border-[#eedfd2]/70 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Kembali"
              onClick={() => onNavigate('inventory-list')}
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#231812] hover:bg-[#eedfd2]/40 transition-colors active:scale-95"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.2"
                />
              </svg>
            </button>
            <div>
              <h1 className="text-lg font-bold font-display text-[#231812] tracking-tight">
                Tambah Bahan Baku
              </h1>
              <p className="text-[11px] font-medium text-[#776558]">
                Kopi Rasa Nusantara • Barista Desk
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-[#b45309] bg-[#fdf2e9] px-3 py-1 rounded-full border border-[#eedfd2] tabular-nums">
            STK-{String(existingCount + 1).padStart(3, '0')}
          </span>
        </header>

        {/* Content Form */}
        <main className="p-4 space-y-4 flex-1">
          {errorMsg && (
            <div className="rounded-2xl bg-[#ffdad6] border border-[#ba1a1a]/30 px-4 py-3 text-xs font-semibold text-[#93000a]">
              {errorMsg}
            </div>
          )}

          {/* Section Nama Bahan Baku */}
          <section className="bg-white rounded-2xl p-4 border border-[#eedfd2] shadow-[0_4px_20px_-2px_rgba(43,30,22,0.05)] space-y-3">
            <div className="flex items-center justify-between">
              <label
                htmlFor="namaBahanInput"
                className="text-sm font-bold text-[#231812]"
              >
                Nama Bahan Baku <span className="text-[#b45309]">*</span>
              </label>
              <span className="text-[11px] font-semibold text-[#b45309]">
                Wajib diisi
              </span>
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#b45309]">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <input
                id="namaBahanInput"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Biji Kopi Gayo, Fresh Milk, Sirup Aren"
                className="w-full pl-11 pr-4 py-3 bg-[#f7efe6]/60 border border-[#eedfd2] rounded-xl text-sm font-medium text-[#231812] placeholder-[#776558]/70 focus:outline-none focus:ring-2 focus:ring-[#b45309]/30 focus:border-[#b45309] transition-all"
              />
            </div>

            <div className="space-y-1.5 pt-1">
              <span className="text-[11px] font-semibold text-[#776558] uppercase tracking-wider block">
                Saran Cepat:
              </span>
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setName(s)}
                    className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-[#f7efe6] text-[#231812] border border-[#eedfd2] hover:border-[#b45309] active:scale-95 transition-all whitespace-nowrap shrink-0"
                  >
                    + {s}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Section Jumlah & Satuan */}
          <section className="bg-white rounded-2xl p-4 border border-[#eedfd2] shadow-[0_4px_20px_-2px_rgba(43,30,22,0.05)] space-y-3">
            <label className="text-sm font-bold text-[#231812] block">
              Jumlah &amp; Satuan <span className="text-[#b45309]">*</span>
            </label>
            <div className="flex items-center gap-3 flex-wrap sm:flex-nowrap">
              <div className="flex items-center bg-[#f7efe6] border border-[#eedfd2] rounded-xl p-1 shadow-inner shrink-0">
                <button
                  type="button"
                  aria-label="Kurangi jumlah"
                  onClick={handleQtyMinus}
                  className="w-9 h-9 rounded-lg bg-white border border-[#eedfd2] text-[#231812] font-bold flex items-center justify-center hover:bg-[#eedfd2]/20 active:scale-95 transition-all shadow-sm"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M20 12H4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                    />
                  </svg>
                </button>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))
                  }
                  className="w-16 text-center font-bold font-display text-base text-[#231812] bg-transparent border-0 focus:outline-none p-0 tabular-nums"
                />
                <button
                  type="button"
                  aria-label="Tambah jumlah"
                  onClick={handleQtyPlus}
                  className="w-9 h-9 rounded-lg bg-[#b45309] text-white font-bold flex items-center justify-center hover:bg-[#d97706] active:scale-95 transition-all shadow-sm"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M12 4v16m8-8H4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                    />
                  </svg>
                </button>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar flex-1 py-1">
                {UNIT_OPTIONS.map((u) => {
                  const active = unit === u;
                  return (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setUnit(u)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#b45309] text-white shadow-sm border-[#b45309]'
                          : 'bg-[#f7efe6] text-[#231812] hover:bg-[#eedfd2]/40 border-[#eedfd2]'
                      }`}
                    >
                      {u}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Section Lokasi Simpan */}
          <section className="bg-white rounded-2xl p-4 border border-[#eedfd2] shadow-[0_4px_20px_-2px_rgba(43,30,22,0.05)] space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-[#231812]">
                Lokasi Simpan <span className="text-[#b45309]">*</span>
              </label>
              <button
                type="button"
                onClick={() => setLocationInfoOpen((prev) => !prev)}
                className="text-xs font-bold text-[#b45309] hover:underline inline-flex items-center gap-1"
              >
                <span>Info Zona Bar</span>
              </button>
            </div>

            {locationInfoOpen && (
              <div className="p-3 rounded-xl bg-[#fdf2e9] border border-[#eedfd2] text-xs text-[#776558]">
                Zona penyimpanan mengikuti pembagian suhu gudang Kopi Rasa Nusantara agar durasi simpan dan pengingat kedaluwarsa akurat.
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {STORAGE_CARDS.map((card) => {
                const selected = storage === card.key;
                return (
                  <button
                    key={card.key}
                    type="button"
                    onClick={() => setStorage(card.key)}
                    className={`text-left p-3.5 rounded-2xl border-2 flex flex-col justify-between transition-all ${
                      selected
                        ? 'border-[#b45309] bg-[#fdf4eb] shadow-sm'
                        : 'border-[#eedfd2] bg-[#f7efe6]/50 hover:border-[#d2c4bd]'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
                        selected
                          ? 'bg-[#b45309]/10 text-[#b45309]'
                          : 'bg-white text-[#776558]'
                      }`}
                    >
                      {renderStorageIcon(card.icon)}
                    </div>
                    <div>
                      <div className="font-bold text-xs text-[#231812]">
                        {card.title}
                      </div>
                      <div
                        className={`text-[10px] font-medium mt-0.5 ${
                          selected ? 'text-[#b45309]' : 'text-[#776558]'
                        }`}
                      >
                        {card.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Section Perkiraan Daya Tahan Simpan */}
          <section className="bg-white rounded-2xl p-4 border border-[#eedfd2] shadow-[0_4px_20px_-2px_rgba(43,30,22,0.05)] space-y-3.5">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-[#231812]">
                Perkiraan Daya Tahan Simpan
              </label>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#fae8d8] text-[#b45309] border border-[#b45309]/30 tabular-nums">
                {durationVal} {timeUnit}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="flex-1">
                <label
                  htmlFor="inputDurasiVal"
                  className="text-[11px] font-semibold text-[#776558] block mb-1"
                >
                  Nilai Waktu
                </label>
                <input
                  id="inputDurasiVal"
                  type="number"
                  min="1"
                  value={durationVal}
                  onChange={(e) =>
                    setDurationVal(Math.max(1, parseInt(e.target.value, 10) || 1))
                  }
                  className="w-full px-3.5 py-2.5 bg-[#f7efe6]/60 border border-[#eedfd2] rounded-xl text-sm font-bold font-display text-[#231812] focus:ring-2 focus:ring-[#b45309]/30 focus:border-[#b45309] outline-none tabular-nums"
                />
              </div>

              <div className="shrink-0 pt-4">
                <div className="flex p-1 bg-[#f7efe6] border border-[#eedfd2] rounded-xl">
                  {(['Hari', 'Jam'] as const).map((unitOpt) => {
                    const active = timeUnit === unitOpt;
                    return (
                      <button
                        key={unitOpt}
                        type="button"
                        onClick={() => setTimeUnit(unitOpt)}
                        className={`px-4 py-1.5 rounded-lg text-xs transition-all ${
                          active
                            ? 'bg-[#b45309] text-white font-bold shadow-sm'
                            : 'text-[#776558] font-medium hover:text-[#231812]'
                        }`}
                      >
                        {unitOpt}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-0.5">
              {[
                { label: '2 Hari', val: 2, unit: 'Hari' as const },
                { label: '7 Hari (1 Mgg)', val: 7, unit: 'Hari' as const },
                { label: '14 Hari', val: 14, unit: 'Hari' as const },
                { label: '30 Hari (1 Bln)', val: 30, unit: 'Hari' as const },
                { label: '24 Jam', val: 24, unit: 'Jam' as const },
              ].map((pill) => {
                const active =
                  durationVal === pill.val && timeUnit === pill.unit;
                return (
                  <button
                    key={pill.label}
                    type="button"
                    onClick={() => {
                      setDurationVal(pill.val);
                      setTimeUnit(pill.unit);
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs border transition-all whitespace-nowrap shrink-0 tabular-nums ${
                      active
                        ? 'bg-[#b45309] text-white border-[#b45309] font-semibold shadow-sm'
                        : 'bg-[#f7efe6] border-[#eedfd2] text-[#231812] font-medium hover:border-[#b45309]'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Section Kategori Bahan */}
          <section className="bg-white rounded-2xl p-4 border border-[#eedfd2] shadow-[0_4px_20px_-2px_rgba(43,30,22,0.05)] space-y-3">
            <label className="text-sm font-bold text-[#231812] block">
              Kategori Bahan Baku
            </label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3.5 py-2 rounded-xl text-xs border transition-all ${
                      active
                        ? 'bg-[#b45309] text-white font-semibold shadow-sm border-[#b45309]'
                        : 'bg-[#f7efe6] text-[#231812] font-medium hover:bg-[#eedfd2]/40 border-[#eedfd2]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Section Catatan Tambahan */}
          <section className="bg-white rounded-2xl p-4 border border-[#eedfd2] shadow-[0_4px_20px_-2px_rgba(43,30,22,0.05)] space-y-2">
            <label
              htmlFor="catatanInput"
              className="text-sm font-bold text-[#231812] block"
            >
              Catatan Tambahan{' '}
              <span className="text-xs font-normal text-[#776558]">
                (Opsional)
              </span>
            </label>
            <textarea
              id="catatanInput"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Contoh: Biji sangrai medium roast, batch roastery 12 Mei, simpan tertutup rapat dengan degassing valve."
              className="w-full p-3.5 bg-[#f7efe6]/60 border border-[#eedfd2] rounded-xl text-xs leading-relaxed text-[#231812] placeholder-[#776558]/70 focus:outline-none focus:ring-2 focus:ring-[#b45309]/30 focus:border-[#b45309] transition-all resize-none"
            />
          </section>
        </main>

        {/* Sticky Bottom Actions */}
        <footer className="sticky bottom-0 bg-[#fcf8f2]/95 backdrop-blur-md px-4 pt-3 pb-6 border-t border-[#eedfd2] flex flex-col items-center gap-2 z-20">
          <button
            type="button"
            disabled={savingState !== 'idle'}
            onClick={handleSave}
            className={`w-full py-3.5 rounded-full text-white font-bold font-display text-sm tracking-wide shadow-[0_8px_24px_-4px_rgba(180,83,9,0.25)] flex items-center justify-center gap-2 active:scale-[0.98] transition-all ${
              savingState === 'saved'
                ? 'bg-[#2e6b4d]'
                : 'bg-[#b45309] hover:bg-[#d97706]'
            }`}
          >
            {savingState === 'saving' ? (
              <>
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8H4z"
                  />
                </svg>
                <span>Menyimpan ke Stok...</span>
              </>
            ) : savingState === 'saved' ? (
              <>
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>Tersimpan!</span>
              </>
            ) : (
              <>
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M5 13l4 4L19 7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                  />
                </svg>
                <span>Simpan ke Stok Barista</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('inventory-list')}
            className="w-full py-2 text-center text-xs font-semibold text-[#776558] hover:text-[#231812] transition-colors"
          >
            Batal &amp; Kembali
          </button>
        </footer>
      </div>
    </div>
  );
};
