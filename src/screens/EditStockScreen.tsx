import React, { useState } from 'react';
import { ScreenId, StockItem, StorageLocation } from '../types';

interface EditStockScreenProps {
  staffName: string;
  canDelete: boolean;
  item: StockItem;
  totalStockCount: number;
  expiringCount: number;
  returnScreen?: ScreenId;
  onSaveStock: (updated: StockItem) => void;
  onDeleteStock: (stockId: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

const STORAGE_OPTIONS: {
  key: StorageLocation;
  title: string;
  detail: string;
  icon: string;
}[] = [
  {
    key: 'kulkas',
    title: 'Kulkas Utama (Chiller Bar 4°C)',
    detail: 'Rak Bawah Barista 1',
    icon: 'ac_unit',
  },
  {
    key: 'freezer',
    title: 'Freezer Es Krim & Sirup',
    detail: 'Suhu Sub-zero (-18°C)',
    icon: 'severe_cold',
  },
  {
    key: 'dry-storage',
    title: 'Dry Storage / Rak Biji Kopi',
    detail: 'Ruang suhu sejuk 22°C',
    icon: 'shelves',
  },
];

const QUICK_UNITS = ['Liter', 'ml', 'Karton', 'g', 'Kg'];

export const EditStockScreen: React.FC<EditStockScreenProps> = ({
  staffName,
  canDelete,
  item,
  totalStockCount,
  expiringCount,
  returnScreen = 'inventory-list',
  onSaveStock,
  onDeleteStock,
  onNavigate,
}) => {
  const [name, setName] = useState(item.name);
  const [quantity, setQuantity] = useState(item.quantity);
  const [unit, setUnit] = useState(item.unit);
  const [expiryDays, setExpiryDays] = useState(item.expiryDays);
  const [storage, setStorage] = useState<StorageLocation>(item.storage);
  const [notes, setNotes] = useState(item.notes);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [toastOpen, setToastOpen] = useState(false);

  const stepAmount = quantity >= 100 ? 50 : unit === 'Liter' || unit === 'Kg' ? 0.5 : 1;

  const adjustQty = (delta: number) => {
    setQuantity((prev) => {
      const next = Math.max(0, Number((prev + delta).toFixed(1)));
      return next;
    });
  };

  const handleSave = () => {
    const selectedStorageMeta = STORAGE_OPTIONS.find((s) => s.key === storage);
    const isWarning = expiryDays <= 2;

    const updated: StockItem = {
      ...item,
      name: name.trim() || item.name,
      quantity,
      unit,
      expiryDays,
      expiryUnit: 'Hari',
      storage,
      storageLabel:
        storage === 'kulkas'
          ? 'Kulkas Bar (Chiller)'
          : storage === 'freezer'
          ? 'Freezer Es'
          : storage === 'meja-bar'
          ? 'Meja Racik / Bar'
          : 'Dry Storage / Rak Biji',
      storageDetail: selectedStorageMeta?.detail || item.storageDetail,
      statusTone: isWarning ? 'warning' : 'ok',
      statusLabel: isWarning ? 'Perlu Restock' : 'Tersedia',
      notes: notes.trim(),
      lastAudit: `${staffName} • Baru saja`,
      isPriority: isWarning,
    };

    setToastOpen(true);
    setTimeout(() => {
      onSaveStock(updated);
      setToastOpen(false);
    }, 850);
  };

  return (
    <div className="min-h-screen w-full bg-[#fdf9f3] text-[#1c1c18] flex flex-col">
      <div className="w-full max-w-3xl mx-auto flex-1 flex flex-col bg-[#fdf9f3] min-h-screen md:border-x md:border-[#e6e2dc] md:shadow-sm">
        {/* Top Header */}
        <header className="sticky top-0 w-full z-40 bg-[#fdf9f3]/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
          <div className="flex justify-center pt-1.5">
            <div className="w-10 h-1 rounded-full bg-[#d2c4bd]/60" />
          </div>
          <div className="h-14 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Tutup"
                onClick={() => onNavigate(returnScreen)}
                className="w-10 h-10 flex items-center justify-center rounded-full text-[#1c1c18] hover:bg-[#f1ede7] transition-colors"
              >
                <span className="material-symbols-outlined text-[22px]">
                  close
                </span>
              </button>
              <h1 className="font-display text-lg font-semibold text-[#1c1c18] tracking-tight uppercase">
                Edit Stok Bahan Baku
              </h1>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#110703] flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-[18px]">
                person
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 flex flex-col pb-12">
          {/* Backdrop Context */}
          <div className="px-4 pt-2 pb-4 flex flex-col gap-2.5 bg-[#f7f3ed] rounded-b-3xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[18px] text-[#a23e18]">
                  inventory_2
                </span>
                <span className="font-display text-xs font-bold text-[#4e4540] uppercase tracking-wider">
                  Gudang Bar • Barista Hub
                </span>
              </div>
              <div className="flex items-center gap-1.5 bg-[#ebe8e2] px-2.5 py-1 rounded-full">
                <span className="inline-block w-2 h-2 rounded-full bg-[#a23e18] animate-pulse" />
                <span className="font-display text-xs text-[#1c1c18] font-semibold tabular-nums">
                  {totalStockCount} Bahan Aktif
                </span>
              </div>
            </div>

            {expiringCount > 0 && (
              <div className="flex items-start gap-2.5 p-3 bg-[#ffdbcf] rounded-2xl">
                <div className="w-8 h-8 rounded-full bg-[#a23e18] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <span
                    className="material-symbols-outlined text-[18px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    warning
                  </span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-display text-sm font-semibold text-[#390c00]">
                    {expiringCount} Bahan Perlu Segera Diolah!
                  </span>
                  <span className="text-xs text-[#822801] leading-tight">
                    Masa simpan ≤ 2 hari. Gunakan untuk racikan pagi hari ini.
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="mt-3 px-4 flex flex-col gap-4">
            {/* Ticket Header Card */}
            <div className="bg-white p-4 rounded-3xl shadow-sm border border-[#e6e2dc]/60 flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="bg-[#ebe8e2] text-[#110703] font-display text-xs px-2.5 py-0.5 rounded-full font-bold tabular-nums">
                    ID: {item.code}
                  </span>
                  {expiryDays <= 2 && (
                    <span className="bg-[#ffdbcf] text-[#822801] font-display text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5">
                      <span className="material-symbols-outlined text-[14px]">
                        local_fire_department
                      </span>
                      <span>Prioritas</span>
                    </span>
                  )}
                </div>
                <span className="font-display text-xs font-semibold text-[#4e4540]">
                  Audit Aktif
                </span>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div>
                  <h2 className="font-display text-xl font-semibold text-[#1c1c18]">
                    {name || item.name}
                  </h2>
                  <p className="text-xs text-[#4e4540]">
                    Kategori: {item.category} • Barista Craft Series
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-[#f1ede7] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[26px] text-[#a23e18]">
                    coffee_maker
                  </span>
                </div>
              </div>
            </div>

            {/* Form Card */}
            <div className="bg-white p-4 sm:p-5 rounded-3xl shadow-sm border border-[#e6e2dc]/60 flex flex-col gap-4">
              {/* Field 1: Nama Bahan Baku */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="edit-nama-bahan"
                  className="font-display text-sm font-semibold text-[#1c1c18] flex items-center justify-between"
                >
                  <span>Nama Bahan Baku</span>
                  <span className="text-xs text-[#a23e18] font-medium">
                    Wajib
                  </span>
                </label>
                <div className="relative flex items-center">
                  <input
                    id="edit-nama-bahan"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-[52px] px-4 pr-11 bg-[#f1ede7] rounded-2xl text-[#1c1c18] font-medium text-sm sm:text-base focus:outline-none focus:bg-[#f7f3ed] border border-transparent focus:border-[#a23e18]/40 transition-colors"
                  />
                  <span className="material-symbols-outlined text-[20px] text-[#4e4540] absolute right-3.5 pointer-events-none">
                    edit
                  </span>
                </div>
              </div>

              {/* Field 2: Jumlah & Satuan */}
              <div className="grid grid-cols-12 gap-2.5 items-start">
                <div className="col-span-7 flex flex-col gap-1.5">
                  <label className="font-display text-sm font-semibold text-[#1c1c18]">
                    Jumlah Stok Saat Ini
                  </label>
                  <div className="h-[52px] bg-[#f1ede7] rounded-2xl flex items-center justify-between px-2">
                    <button
                      type="button"
                      onClick={() => adjustQty(-stepAmount)}
                      aria-label="Kurangi stok"
                      className="w-9 h-9 rounded-full bg-[#e6e2dc] active:scale-95 text-[#1c1c18] flex items-center justify-center transition-transform"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        remove
                      </span>
                    </button>
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(Math.max(0, parseFloat(e.target.value) || 0))
                      }
                      className="w-20 text-center bg-transparent font-display text-xl font-bold text-[#1c1c18] focus:outline-none tabular-nums"
                    />
                    <button
                      type="button"
                      onClick={() => adjustQty(stepAmount)}
                      aria-label="Tambah stok"
                      className="w-9 h-9 rounded-full bg-[#a23e18] active:scale-95 text-white flex items-center justify-center transition-transform"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        add
                      </span>
                    </button>
                  </div>
                </div>

                <div className="col-span-5 flex flex-col gap-1.5">
                  <label className="font-display text-sm font-semibold text-[#1c1c18]">
                    Satuan Bar
                  </label>
                  <div className="relative">
                    <select
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                      className="w-full h-[52px] px-3 bg-[#f1ede7] rounded-2xl text-[#1c1c18] font-display text-sm font-semibold appearance-none focus:outline-none cursor-pointer"
                    >
                      <option value="Liter">Liter (L)</option>
                      <option value="ml">Mililiter (ml)</option>
                      <option value="Karton">Karton (12L)</option>
                      <option value="Kaleng">Kaleng</option>
                      <option value="g">Gram (g)</option>
                      <option value="Kg">Kilogram (Kg)</option>
                      <option value="pack">Pack</option>
                    </select>
                    <span className="material-symbols-outlined pointer-events-none absolute right-2.5 top-3.5 text-[20px] text-[#4e4540]">
                      expand_more
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Unit Chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                {QUICK_UNITS.map((u) => {
                  const active = unit.toLowerCase() === u.toLowerCase();
                  return (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setUnit(u)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-display font-bold transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#a23e18] text-white'
                          : 'bg-[#f1ede7] text-[#4e4540] hover:bg-[#e6e2dc]'
                      }`}
                    >
                      {u}
                    </button>
                  );
                })}
              </div>

              {/* Field 3: Sisa Waktu Simpan */}
              <div className="flex flex-col gap-2 pt-1">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <label className="font-display text-sm font-semibold text-[#1c1c18] flex items-center gap-1">
                    <span className="material-symbols-outlined text-[18px] text-[#a23e18]">
                      hourglass_bottom
                    </span>
                    <span>Sisa Waktu Simpan</span>
                  </label>
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-display text-xs font-bold flex items-center gap-1 tabular-nums ${
                      expiryDays <= 2
                        ? 'bg-[#a23e18] text-white'
                        : 'bg-[#e6e2dc] text-[#1c1c18]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[14px]">
                      {expiryDays <= 2 ? 'bolt' : 'schedule'}
                    </span>
                    <span>
                      {expiryDays <= 2
                        ? `Masa Kritis: ${expiryDays} Hari`
                        : `Masa Simpan: ${expiryDays} Hari`}
                    </span>
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-1.5 pt-1">
                  {[
                    { days: 1, tag: 'Ultra Kritis' },
                    { days: 2, tag: 'Prioritas' },
                    { days: 5, tag: 'Aman' },
                    { days: 14, tag: 'Batch Baru' },
                  ].map((opt) => {
                    const active = expiryDays === opt.days;
                    return (
                      <button
                        key={opt.days}
                        type="button"
                        onClick={() => setExpiryDays(opt.days)}
                        className={`h-12 rounded-2xl font-display text-xs font-bold flex flex-col items-center justify-center transition-colors tabular-nums ${
                          active
                            ? 'bg-[#fe8357] text-[#6f2000] shadow-sm'
                            : 'bg-[#f1ede7] text-[#1c1c18] hover:bg-[#ebe8e2]'
                        }`}
                      >
                        <span>{opt.days} Hari</span>
                        <span
                          className={`text-[10px] ${
                            active
                              ? 'font-bold text-[#390c00]'
                              : opt.days === 1
                              ? 'text-[#a23e18] font-bold'
                              : 'text-[#4e4540] font-medium'
                          }`}
                        >
                          {active ? 'Terpilih' : opt.tag}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Field 4: Tempat Penyimpanan */}
              <div className="flex flex-col gap-2 pt-1">
                <label className="font-display text-sm font-semibold text-[#1c1c18] flex items-center gap-1">
                  <span className="material-symbols-outlined text-[18px] text-[#110703]">
                    kitchen
                  </span>
                  <span>Lokasi Penyimpanan Bar</span>
                </label>

                <div className="flex flex-col gap-2">
                  {STORAGE_OPTIONS.map((opt) => {
                    const selected = storage === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setStorage(opt.key)}
                        className={`p-3 rounded-2xl flex items-center justify-between transition-all text-left ${
                          selected
                            ? 'bg-[#a23e18] text-white shadow-sm'
                            : 'bg-[#f1ede7] text-[#1c1c18] hover:bg-[#ebe8e2]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                              selected
                                ? 'bg-white text-[#a23e18]'
                                : 'bg-[#e6e2dc] text-[#1c1c18]'
                            }`}
                          >
                            <span className="material-symbols-outlined text-[20px]">
                              {opt.icon}
                            </span>
                          </div>
                          <div className="flex flex-col">
                            <span className="font-display text-sm font-semibold">
                              {opt.title}
                            </span>
                            <span
                              className={`text-xs ${
                                selected ? 'text-[#ffdbcf]' : 'text-[#4e4540]'
                              }`}
                            >
                              {opt.detail}
                            </span>
                          </div>
                        </div>
                        <span
                          className={`material-symbols-outlined text-[22px] ${
                            selected ? 'text-white' : 'text-transparent'
                          }`}
                        >
                          check_circle
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Field 5: Catatan Barista */}
              <div className="flex flex-col gap-1.5 pt-1">
                <label
                  htmlFor="edit-catatan-bar"
                  className="font-display text-sm font-semibold text-[#1c1c18] flex items-center justify-between"
                >
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[18px] text-[#4e4540]">
                      notes
                    </span>
                    <span>Instruksi Operasional Bar</span>
                  </span>
                  <span className="text-xs text-[#4e4540] font-medium">
                    Opsional
                  </span>
                </label>
                <textarea
                  id="edit-catatan-bar"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tulis instruksi pembukaan karton atau catatan kualitas..."
                  className="w-full p-3 bg-[#f1ede7] rounded-2xl text-[#1c1c18] text-xs sm:text-sm focus:outline-none focus:bg-[#f7f3ed] transition-colors resize-none"
                />
              </div>
            </div>

            {/* Log Perubahan Terakhir */}
            <div className="bg-[#f7f3ed] p-3 rounded-2xl flex items-center gap-2.5 border border-[#e6e2dc]/60">
              <span className="material-symbols-outlined text-[#4e4540] text-[20px]">
                history
              </span>
              <p className="text-xs text-[#4e4540]">
                Audit terakhir oleh{' '}
                <strong className="text-[#1c1c18]">{item.lastAudit}</strong>
              </p>
            </div>

            {/* Action Bar */}
            <div className="flex flex-col gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleSave}
                className="w-full h-14 bg-[#a23e18] hover:bg-[#873212] active:scale-[0.98] text-white rounded-full flex items-center justify-center gap-2 font-display text-base font-bold shadow-md transition-all"
              >
                <span className="material-symbols-outlined text-[22px]">
                  check
                </span>
                <span>Simpan Perubahan Stok</span>
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate(returnScreen)}
                  className="h-12 bg-[#f1ede7] hover:bg-[#e6e2dc] active:scale-95 text-[#1c1c18] rounded-full flex items-center justify-center gap-1.5 font-display text-sm font-semibold transition-all"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_back
                  </span>
                  <span>Batal</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (canDelete) {
                      setDeleteModalOpen(true);
                    } else {
                      setAuthNotice(
                        'Penghapusan bahan baku hanya diizinkan untuk otorisasi Bos (Owner).'
                      );
                      setTimeout(() => setAuthNotice(null), 2800);
                    }
                  }}
                  className={`h-12 active:scale-95 rounded-full flex items-center justify-center gap-1.5 font-display text-sm font-semibold transition-all ${
                    canDelete
                      ? 'bg-[#ffdad6] hover:bg-[#ffc6bf] text-[#93000a]'
                      : 'bg-[#ebe8e2] text-[#4e4540]'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {canDelete ? 'delete' : 'lock'}
                  </span>
                  <span>Hapus Bahan</span>
                </button>
              </div>
              {authNotice && (
                <div className="rounded-2xl bg-[#ffdad6] text-[#93000a] px-4 py-2.5 text-xs font-semibold flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">
                    lock
                  </span>
                  <span>{authNotice}</span>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Delete Confirmation Modal (replaces window.confirm) */}
      {deleteModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#110703]/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setDeleteModalOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border border-[#e6e2dc]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-12 rounded-full bg-[#ffdad6] text-[#93000a] flex items-center justify-center mb-3">
              <span className="material-symbols-outlined text-[24px]">
                delete_forever
              </span>
            </div>
            <h3 className="font-display text-lg font-bold text-[#110703] mb-1.5">
              Hapus Bahan Baku?
            </h3>
            <p className="text-sm text-[#4e4540] mb-5 leading-relaxed">
              Hapus <strong>{name || item.name}</strong> dari inventaris bar?
              Perubahan ini akan memengaruhi indikator kesiapan stok pada resep
              terkait.
            </p>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => setDeleteModalOpen(false)}
                className="flex-1 h-11 rounded-full bg-[#f1ede7] text-[#1c1c18] font-semibold text-sm"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeleteModalOpen(false);
                  onDeleteStock(item.id);
                }}
                className="flex-1 h-11 rounded-full bg-[#ba1a1a] text-white font-semibold text-sm"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Feedback */}
      {toastOpen && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#110703] text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3 max-w-[90%]">
          <div className="w-8 h-8 rounded-full bg-[#a23e18] text-white flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[18px]">
              inventory
            </span>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-display text-sm font-semibold text-white">
              Stok Berhasil Disinkronkan!
            </span>
            <span className="text-xs text-[#e6e2dc] leading-tight">
              Data {name || item.name} diperbarui di layar KDS &amp; POS.
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
