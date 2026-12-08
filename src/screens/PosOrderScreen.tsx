import React, { useMemo, useState } from 'react';
import { CartEntry, MenuCategory, MenuItem, OrderType, ScreenId } from '../types';
import { formatIDR } from '../data/initialData';
import { SafeImage } from '../components/SafeImage';

interface PosOrderScreenProps {
  branchName: string;
  staffName: string;
  menuItems: MenuItem[];
  cart: Record<string, CartEntry>;
  orderType: OrderType;
  customerName: string;
  queueNumber: string;
  activeQueueCount: number;
  onUpdateCartQty: (item: MenuItem, delta: number) => void;
  onChangeOrderType: (type: OrderType) => void;
  onChangeCustomerName: (name: string) => void;
  onChangeQueueNumber: (num: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

const CATEGORIES: { key: MenuCategory; label: string; sub?: string }[] = [
  { key: 'all', label: 'Semua', sub: 'Minuman' },
  { key: 'kopi', label: 'Kopi', sub: 'Nusantara' },
  { key: 'manual-brew', label: 'Manual Brew' },
  { key: 'non-coffee', label: 'Non-Coffee' },
  { key: 'signature-tea', label: 'Signature Tea / Latte' },
];

export const PosOrderScreen: React.FC<PosOrderScreenProps> = ({
  branchName,
  staffName,
  menuItems,
  cart,
  orderType,
  customerName,
  queueNumber,
  activeQueueCount,
  onUpdateCartQty,
  onChangeOrderType,
  onChangeCustomerName,
  onChangeQueueNumber,
  onNavigate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      const matchCat =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [menuItems, selectedCategory, searchQuery]);

  const { totalItems, grandTotal } = useMemo(() => {
    let count = 0;
    let total = 0;
    Object.values(cart).forEach((entry) => {
      if (entry.qty > 0) {
        count += entry.qty;
        total += entry.qty * entry.price;
      }
    });
    return { totalItems: count, grandTotal: total };
  }, [cart]);

  const handleQtyDelta = (item: MenuItem, delta: number) => {
    const currentQty = cart[item.id]?.qty || 0;
    const nextQty = Math.max(0, currentQty + delta);
    onUpdateCartQty(item, delta);
    if (delta > 0) {
      setToastMsg(`+1 ${item.name} (${nextQty}x)`);
      setTimeout(() => setToastMsg(null), 1600);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#fdf9f3] flex flex-col">
      <div className="w-full max-w-5xl mx-auto flex-1 flex flex-col bg-[#fdf9f3] min-h-screen relative md:border-x md:border-[#e6e2dc] md:shadow-sm">
        {/* Top Bar & Header */}
        <header className="bg-[#fdf9f3] border-b border-[#e6e2dc] sticky top-0 z-30 pt-3 px-4 pb-3 shadow-sm">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#e6e2dc]/60 text-xs font-semibold text-[#7a6f68]">
            <span className="font-display tracking-wide">
              Kopi Rasa Nusantara
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('order-queue')}
                className="inline-flex items-center gap-1.5 text-[#a23e18] hover:text-[#873212] font-bold transition-colors whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[15px]">
                  receipt_long
                </span>
                <span>Antrean Racik ({activeQueueCount})</span>
              </button>
              <span className="tabular-nums">17:53 WIB</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Kembali ke Menu Utama"
                onClick={() => onNavigate('main-menu')}
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#f7f2ea] border border-[#e6e2dc] text-[#2b1e16] hover:bg-[#e6e2dc] active:scale-95 transition-all"
              >
                <svg
                  className="w-5 h-5"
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
                <h1 className="text-base font-display font-bold text-[#2b1e16] leading-tight">
                  Input Pesanan
                </h1>
                <p className="text-[11px] text-[#7a6f68] leading-none mt-0.5">
                  Cabang {branchName} · {staffName}
                </p>
              </div>
            </div>

            <div className="relative inline-block text-left">
              <select
                value={orderType}
                onChange={(e) => onChangeOrderType(e.target.value as OrderType)}
                className="appearance-none bg-[#f7f2ea] border border-[#e6e2dc] text-[#a23e18] text-xs font-bold rounded-lg pl-3 pr-8 py-2 cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#a23e18] font-display"
              >
                <option value="dinein">Meja #04 · Dine In</option>
                <option value="takeaway">Bungkus (Take Away)</option>
                <option value="delivery">Online Delivery</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-[#a23e18]">
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M19 9l-7 7-7-7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Search Menu */}
          <div className="mt-2.5 relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-[#7a6f68]">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari menu kopi, matcha, atau manual brew..."
              className="w-full bg-[#f7f2ea] border border-[#e6e2dc] rounded-xl pl-9 pr-9 py-2.5 text-xs font-medium text-[#2b1e16] placeholder-[#7a6f68] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#a23e18] focus:border-[#a23e18] transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-[#7a6f68] hover:text-[#2b1e16]"
                aria-label="Hapus pencarian"
              >
                <span className="material-symbols-outlined text-[16px]">close</span>
              </button>
            )}
          </div>

          {/* Customer Name & Queue Number */}
          <div className="mt-2.5 pt-2 border-t border-[#e6e2dc]/60 grid grid-cols-2 gap-2.5 text-xs">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-semibold text-[#7a6f68] uppercase tracking-wider">
                Nama Pemesan
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => onChangeCustomerName(e.target.value)}
                placeholder="Nama Pelanggan"
                className="bg-[#f7f2ea] border border-[#e6e2dc] rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#2b1e16] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#a23e18]"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-semibold text-[#7a6f68] uppercase tracking-wider">
                No. Antrean
              </label>
              <div className="flex items-center gap-1.5 bg-[#f7f2ea] border border-[#e6e2dc] rounded-lg px-2.5 py-1.5">
                <span className="text-[10px] font-bold text-[#a23e18] font-display">
                  ANTREAN
                </span>
                <input
                  type="text"
                  value={queueNumber}
                  onChange={(e) => onChangeQueueNumber(e.target.value)}
                  className="bg-transparent border-0 p-0 text-xs font-bold text-[#2b1e16] focus:outline-none w-full text-right font-display tabular-nums"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Split Body: Left Category Nav + Right Scrollable Menu */}
        <main className="flex-1 flex bg-[#fdf9f3] pb-24">
          <aside className="w-24 sm:w-36 bg-[#f3ede3] border-r border-[#e6e2dc] flex-shrink-0 py-2">
            <nav className="flex flex-col gap-1 text-xs font-semibold">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setSelectedCategory(cat.key)}
                    className={`px-3 py-3 text-left transition-colors flex flex-col items-start leading-tight ${
                      active
                        ? 'bg-[#fdf9f3] text-[#a23e18] font-bold shadow-sm'
                        : 'text-[#7a6f68] hover:text-[#2b1e16] hover:bg-[#fdf9f3]/60'
                    }`}
                  >
                    <span>{cat.label}</span>
                    {cat.sub && (
                      <span className="text-[10px] opacity-75 font-normal mt-0.5">
                        {cat.sub}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Menu List Feed */}
          <section className="flex-1 px-3 sm:px-5 py-3 space-y-4">
            <div className="flex items-center justify-between pb-1.5 border-b border-[#e6e2dc]">
              <h2 className="text-xs font-display font-bold uppercase tracking-wider text-[#7a6f68]">
                Katalog Minuman ({filteredItems.length})
              </h2>
              <span className="text-[11px] text-[#7a6f68] font-medium">
                Tersedia Semua
              </span>
            </div>

            {filteredItems.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center border border-dashed border-[#d2c4bd]">
                <p className="font-display font-bold text-[#2b1e16] mb-1">
                  Menu Tidak Ditemukan
                </p>
                <p className="text-xs text-[#7a6f68] mb-3">
                  Coba ubah kata kunci pencarian atau pilih kategori lain.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="px-4 py-2 rounded-full bg-[#a23e18] text-white text-xs font-bold"
                >
                  Reset Filter
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredItems.map((item) => {
                  const qty = cart[item.id]?.qty || 0;
                  const subtotal = qty * item.price;

                  return (
                    <article
                      key={item.id}
                      className="bg-white rounded-xl p-3 border border-[#e6e2dc]/80 shadow-sm flex flex-col justify-between gap-2.5 hover:border-[#a23e18]/40 transition-all"
                    >
                      <div className="flex gap-3 items-center justify-between">
                        <div className="relative w-18 h-18 sm:w-20 sm:h-20 flex-shrink-0 rounded-lg overflow-hidden bg-[#f7f2ea] border border-[#e6e2dc]">
                          <SafeImage
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0 pr-1">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-sm font-display font-bold text-[#2b1e16] leading-tight truncate">
                              {item.name}
                            </h3>
                          </div>
                          {item.badge && (
                            <span className="text-[10px] font-semibold text-[#a23e18] block mt-0.5">
                              {item.badge.label}
                            </span>
                          )}
                          <p className="text-xs text-[#7a6f68] line-clamp-2 mt-0.5 leading-snug">
                            {item.description}
                          </p>
                          <div className="flex items-center gap-1 mt-1.5">
                            <span className="text-sm font-display font-bold text-[#a23e18] tabular-nums">
                              {formatIDR(item.price)}
                            </span>
                            <span className="text-[10px] text-[#7a6f68]">/ cup</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#e6e2dc]/60 bg-[#fdf9f3]/50 -mx-3 -mb-3 px-3 py-2 rounded-b-xl">
                        <div className="flex flex-col">
                          <span className="text-[10px] text-[#7a6f68] uppercase tracking-wider font-semibold">
                            Subtotal
                          </span>
                          <span
                            className={`text-xs font-display font-bold tabular-nums ${
                              qty > 0 ? 'text-[#2b1e16]' : 'text-[#7a6f68]'
                            }`}
                          >
                            {formatIDR(subtotal)}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-white border border-[#e6e2dc] rounded-lg p-0.5 shadow-sm">
                          <button
                            type="button"
                            disabled={qty <= 0}
                            onClick={() => handleQtyDelta(item, -1)}
                            aria-label={`Kurangi ${item.name}`}
                            className={`w-8 h-8 rounded bg-[#f7f2ea] flex items-center justify-center font-bold text-base transition-all ${
                              qty <= 0
                                ? 'text-[#7a6f68] opacity-50 cursor-not-allowed'
                                : 'text-[#2b1e16] hover:bg-[#e6e2dc] active:scale-90'
                            }`}
                          >
                            −
                          </button>
                          <span
                            className={`w-7 text-center font-display font-bold text-xs tabular-nums ${
                              qty > 0 ? 'text-[#2b1e16]' : 'text-[#7a6f68]'
                            }`}
                          >
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleQtyDelta(item, 1)}
                            aria-label={`Tambah ${item.name}`}
                            className="w-8 h-8 rounded bg-[#a23e18] text-white flex items-center justify-center font-bold text-base hover:bg-[#873212] active:scale-90 transition-all shadow-sm"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </main>

        {/* Sticky Bottom Bar */}
        <footer className="sticky bottom-0 inset-x-0 bg-[#1a110b] text-[#fdf9f3] border-t border-[#2b1e16] shadow-2xl z-40 px-4 py-3.5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-11 h-11 rounded-xl bg-[#2b1e16] border border-[#a23e18]/40 flex items-center justify-center text-[#fdf9f3] shadow-inner">
                  <svg
                    className="w-6 h-6 text-amber-100"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                <span className="absolute -top-1.5 -right-1.5 bg-[#a23e18] text-white font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#1a110b] shadow tabular-nums">
                  {totalItems}
                </span>
              </div>
              <div>
                <div className="text-[11px] text-zinc-300 font-medium leading-none flex items-center gap-1.5">
                  <span>Total Pesanan</span>
                  <span>·</span>
                  <span className="text-amber-300 font-semibold tabular-nums">
                    {totalItems} Item
                  </span>
                </div>
                <div className="text-base font-display font-bold text-white tracking-wide mt-1 tabular-nums">
                  {formatIDR(grandTotal)}
                </div>
              </div>
            </div>

            <button
              type="button"
              disabled={totalItems === 0}
              onClick={() => onNavigate('order-summary')}
              className="flex-1 max-w-[200px] bg-[#a23e18] hover:bg-[#873212] disabled:opacity-50 disabled:cursor-not-allowed text-white py-3 px-4 rounded-xl font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-lg active:scale-95 transition-all whitespace-nowrap"
            >
              <span>Bayar &amp; Cetak</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.2"
                />
              </svg>
            </button>
          </div>
        </footer>

        {/* Toast Notification */}
        {toastMsg && (
          <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-[#2b1e16]/95 backdrop-blur text-white px-4 py-2 rounded-full text-xs font-semibold shadow-xl border border-[#a23e18]/40 z-50">
            {toastMsg}
          </div>
        )}
      </div>
    </div>
  );
};
