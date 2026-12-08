import React, { useMemo, useState } from 'react';
import { CartEntry, OrderType, ScreenId } from '../types';
import { formatIDR } from '../data/initialData';

interface OrderSummaryScreenProps {
  branchName: string;
  cart: Record<string, CartEntry>;
  orderType: OrderType;
  customerName: string;
  queueNumber: string;
  generalNote: string;
  onUpdateCartItemQty: (menuItemId: string, delta: number) => void;
  onUpdateItemNote: (menuItemId: string, note: string) => void;
  onUpdateGeneralNote: (note: string) => void;
  onCompletePayment: (paymentMethod: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

export const OrderSummaryScreen: React.FC<OrderSummaryScreenProps> = ({
  branchName,
  cart,
  orderType,
  customerName,
  queueNumber,
  generalNote,
  onUpdateCartItemQty,
  onUpdateItemNote,
  onUpdateGeneralNote,
  onCompletePayment,
  onNavigate,
}) => {
  const [taxDrawerOpen, setTaxDrawerOpen] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [generalNoteModalOpen, setGeneralNoteModalOpen] = useState(false);
  const [generalNoteDraft, setGeneralNoteDraft] = useState(generalNote);
  const [paymentSuccessMethod, setPaymentSuccessMethod] = useState<string | null>(null);
  const [syncNotice, setSyncNotice] = useState(false);

  const itemsList = useMemo(
    () => Object.values(cart).filter((i) => i.qty > 0),
    [cart]
  );

  const { subtotal, totalQty, menuCount, tax, grandTotal } = useMemo(() => {
    let sub = 0;
    let qty = 0;
    itemsList.forEach((item) => {
      sub += item.price * item.qty;
      qty += item.qty;
    });
    const pb1 = Math.round(sub * 0.1);
    return {
      subtotal: sub,
      totalQty: qty,
      menuCount: itemsList.length,
      tax: pb1,
      grandTotal: sub + pb1,
    };
  }, [itemsList]);

  const orderTypeLabel =
    orderType === 'dinein'
      ? 'DINE-IN'
      : orderType === 'takeaway'
      ? 'TAKE AWAY'
      : 'DELIVERY';

  const openItemNote = (entry: CartEntry) => {
    setEditingItemId(entry.menuItemId);
    setNoteDraft(entry.note);
  };

  const handleSaveItemNote = () => {
    if (editingItemId) {
      onUpdateItemNote(editingItemId, noteDraft.trim());
    }
    setEditingItemId(null);
  };

  const handleSelectPayment = (method: string) => {
    setPaymentModalOpen(false);
    setPaymentSuccessMethod(method);
    onCompletePayment(method);
  };

  return (
    <div className="min-h-screen w-full bg-[#FAF7F2] text-zinc-900 flex flex-col">
      <div className="w-full max-w-3xl mx-auto flex-1 flex flex-col bg-[#FAF7F2] min-h-screen md:border-x md:border-[#EFE9DF] md:shadow-sm">
        {/* Top Navigation Header */}
        <header className="sticky top-0 px-5 pt-4 pb-3 flex items-center justify-between border-b border-[#EFE9DF] bg-[#FAF7F2] z-20">
          <button
            type="button"
            aria-label="Kembali ke katalog pesanan"
            onClick={() => onNavigate('pos-input')}
            className="w-10 h-10 rounded-full hover:bg-stone-200/60 text-zinc-900 flex items-center justify-center active:scale-95 transition-transform"
          >
            <svg
              className="w-6 h-6 stroke-[2.2]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="text-center">
            <h1 className="text-lg font-bold text-zinc-900 tracking-tight leading-tight font-display">
              Pesanan
            </h1>
            <div className="flex items-center justify-center gap-1.5 text-xs text-[#857B74] font-medium mt-0.5">
              <span>{orderType === 'dinein' ? 'Meja #04' : orderTypeLabel}</span>
              <span>·</span>
              <span>Antrean {queueNumber}</span>
              {customerName && (
                <>
                  <span>·</span>
                  <span>{customerName}</span>
                </>
              )}
            </div>
          </div>

          <button
            type="button"
            title="Sinkronisasi ke Kitchen Display"
            onClick={() => {
              setSyncNotice(true);
              setTimeout(() => setSyncNotice(false), 2200);
            }}
            className="w-10 h-10 text-stone-600 hover:text-stone-900 rounded-full hover:bg-stone-200/60 flex items-center justify-center"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M12 6.75a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm0 6.75a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm0 6.75a1.5 1.5 0 110-3 1.5 1.5 0 010 3z"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          </button>
        </header>

        {syncNotice && (
          <div className="mx-4 mt-3 px-4 py-2.5 rounded-xl bg-[#2D1A11] text-white text-xs font-semibold flex items-center justify-between">
            <span>Struk sementara disinkronkan dengan layar barista!</span>
          </div>
        )}

        {/* Scrollable Content */}
        <main className="flex-1 px-4 pt-4 pb-8 space-y-4">
          {/* Store Location Header */}
          <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#F3ECE1] text-xs text-[#4F3E33]">
            <div className="flex items-center gap-1.5 font-medium">
              <svg
                className="w-4 h-4 text-[#B8582B]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
                <path
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
              <span>Kopi Rasa Nusantara · Cabang {branchName}</span>
            </div>
            <span className="font-bold text-[#9E4921] uppercase tracking-wide text-[11px]">
              {orderTypeLabel}
            </span>
          </div>

          {/* Order Items */}
          {itemsList.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center border border-[#EFE9DF]">
              <p className="font-display font-bold text-base text-[#2D1A11] mb-1">
                Keranjang Masih Kosong
              </p>
              <p className="text-xs text-[#857B74] mb-4">
                Pilih menu minuman terlebih dahulu di layar Input Pesanan.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('pos-input')}
                className="px-5 py-2.5 rounded-xl bg-[#B8582B] text-white text-xs font-bold"
              >
                Pilih Menu
              </button>
            </div>
          ) : (
            <section className="space-y-3">
              {itemsList.map((entry) => (
                <article
                  key={entry.menuItemId}
                  className="bg-white rounded-2xl p-4 shadow-[0_2px_8px_rgba(45,26,17,0.04)] border border-[#EFE9DF] transition-all"
                >
                  <div className="flex justify-between items-start mb-1.5 gap-2">
                    <h2 className="font-bold text-[15px] tracking-tight text-zinc-900 leading-snug uppercase font-display">
                      {entry.name}
                    </h2>
                    <button
                      type="button"
                      onClick={() => openItemNote(entry)}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-stone-200 text-xs font-semibold text-zinc-700 hover:bg-stone-50 shrink-0"
                    >
                      <svg
                        className="w-3.5 h-3.5 text-zinc-500 stroke-[2.2]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>Ubah</span>
                    </button>
                  </div>

                  {entry.variant && (
                    <p className="text-xs font-medium text-stone-500 mb-1.5">
                      {entry.variant}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => openItemNote(entry)}
                    className={`flex items-center gap-1.5 text-xs my-2 ${
                      entry.note
                        ? 'text-[#9E4921] font-medium'
                        : 'text-stone-400 italic hover:text-stone-600'
                    }`}
                  >
                    <svg
                      className="w-3.5 h-3.5 stroke-[1.8]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>
                      {entry.note
                        ? `Catatan: ${entry.note}`
                        : 'Belum menambah catatan'}
                    </span>
                  </button>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-base font-bold text-[#2D1A11] tabular-nums">
                      {formatIDR(entry.price * entry.qty)}
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        aria-label="Kurangi kuantitas"
                        onClick={() => onUpdateCartItemQty(entry.menuItemId, -1)}
                        className="w-8 h-8 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-800 hover:bg-stone-100 font-bold active:scale-95"
                      >
                        −
                      </button>
                      <span className="font-bold text-sm min-w-[18px] text-center tabular-nums">
                        {entry.qty}
                      </span>
                      <button
                        type="button"
                        aria-label="Tambah kuantitas"
                        onClick={() => onUpdateCartItemQty(entry.menuItemId, 1)}
                        className="w-8 h-8 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-800 hover:bg-stone-100 font-bold active:scale-95"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </section>
          )}

          {/* Extra Notes Quick Action */}
          <section className="pt-1">
            <button
              type="button"
              onClick={() => {
                setGeneralNoteDraft(generalNote);
                setGeneralNoteModalOpen(true);
              }}
              className="w-full flex items-center gap-2.5 py-3 px-4 rounded-xl border border-dashed border-stone-300 bg-white/70 hover:bg-white text-stone-600 transition-colors"
            >
              <svg
                className="w-5 h-5 text-[#B8582B]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
              <span className="text-sm font-medium italic text-stone-700">
                {generalNote
                  ? `Catatan Meja: "${generalNote}"`
                  : 'Tambah catatan lainnya'}
              </span>
            </button>
          </section>

          {/* Payment Summary Card */}
          <section className="bg-white rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-[#EFE9DF]">
            <h3 className="text-center font-bold text-base text-zinc-900 mb-4 tracking-tight font-display">
              Rincian Pembayaran
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center text-zinc-800">
                <div className="flex items-center gap-1.5 font-semibold">
                  <span>Subtotal</span>
                  <span className="text-stone-400 font-normal text-xs tabular-nums">
                    ({menuCount} menu / {totalQty} item)
                  </span>
                </div>
                <span className="font-bold text-zinc-900 tabular-nums">
                  {formatIDR(subtotal)}
                </span>
              </div>

              <div className="flex justify-between items-center text-zinc-700">
                <span className="font-normal text-stone-600">Pembulatan</span>
                <span className="font-medium text-stone-800 tabular-nums">
                  -Rp0
                </span>
              </div>

              <div className="flex justify-between items-center text-zinc-700">
                <button
                  type="button"
                  onClick={() => setTaxDrawerOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1 font-normal text-stone-700 hover:text-stone-900"
                >
                  <span>Biaya lainnya / PB1 (10%)</span>
                  <svg
                    className={`w-3.5 h-3.5 text-stone-500 transition-transform duration-200 ${
                      taxDrawerOpen ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                    />
                  </svg>
                </button>
                <span className="font-semibold text-zinc-800 tabular-nums">
                  {formatIDR(tax)}
                </span>
              </div>

              {taxDrawerOpen && (
                <div className="px-3 py-2 bg-stone-50 rounded-lg text-xs text-stone-500 border border-stone-200">
                  Tarif Pajak Restoran (PB1) Daerah 10% sesuai ketentuan berlaku.
                </div>
              )}

              <div className="border-b border-dashed border-stone-300 pt-1" />

              <div className="flex justify-between items-center pt-1">
                <span className="font-bold text-zinc-900 text-base">Total</span>
                <span className="font-extrabold text-lg text-[#B8582B] tabular-nums">
                  {formatIDR(grandTotal)}
                </span>
              </div>
            </div>
          </section>
        </main>

        {/* Sticky Bottom Bar */}
        <footer className="sticky bottom-0 w-full bg-white border-t border-[#EAE3D6] px-5 py-3.5 flex items-center justify-between shadow-[0_-4px_16px_rgba(0,0,0,0.06)] z-30">
          <div className="flex flex-col">
            <span className="text-[11px] font-medium text-stone-500 uppercase tracking-wider">
              Total Pembayaran
            </span>
            <span className="text-xl font-extrabold text-zinc-900 tracking-tight leading-none mt-1 tabular-nums">
              {formatIDR(grandTotal)}
            </span>
          </div>
          <button
            type="button"
            disabled={totalQty === 0}
            onClick={() => setPaymentModalOpen(true)}
            className="bg-[#B8582B] hover:bg-[#A1471F] active:bg-[#873917] disabled:opacity-50 text-white font-bold px-7 py-3 rounded-2xl shadow-md flex items-center gap-2 text-sm tracking-wide transition-all"
          >
            <span>Bayar</span>
            <svg
              className="w-4 h-4 stroke-[2.5]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </footer>
      </div>

      {/* Modal Payment Methods */}
      {paymentModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#120c09]/65 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setPaymentModalOpen(false)}
        >
          <div
            className="bg-white w-full max-w-sm rounded-t-[28px] sm:rounded-3xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-1 bg-stone-300 rounded-full mx-auto mb-4" />
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-lg font-bold text-zinc-900 font-display">
                Pilih Metode Pembayaran
              </h4>
              <button
                type="button"
                onClick={() => setPaymentModalOpen(false)}
                className="p-1.5 rounded-full text-stone-400 hover:text-stone-700"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="mb-4 p-3 bg-amber-50 rounded-xl border border-amber-200/70 flex justify-between items-center">
              <span className="text-xs text-amber-900 font-medium">
                Tagihan {orderType === 'dinein' ? 'Meja #04' : orderTypeLabel}
              </span>
              <span className="text-base font-extrabold text-[#B8582B] tabular-nums">
                {formatIDR(grandTotal)}
              </span>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => handleSelectPayment('QRIS Instan')}
                className="w-full p-3.5 flex items-center justify-between rounded-xl border border-stone-200 hover:border-[#B8582B] hover:bg-stone-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-red-100 text-red-700 flex items-center justify-center font-bold text-xs">
                    QR
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-sm text-zinc-900">QRIS Instan</p>
                    <p className="text-[11px] text-stone-500">
                      BCA, Mandiri, GoPay, OVO, ShopeePay
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-stone-400">
                  Pilih →
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectPayment('Tunai / Cash di Kasir')}
                className="w-full p-3.5 flex items-center justify-between rounded-xl border border-stone-200 hover:border-[#B8582B] hover:bg-stone-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                    CASH
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-sm text-zinc-900">
                      Tunai (Cash di Kasir)
                    </p>
                    <p className="text-[11px] text-stone-500">
                      Uang Pas / Cetak Kembalian
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-stone-400">
                  Pilih →
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectPayment('Kartu Debit / Kredit EDC')}
                className="w-full p-3.5 flex items-center justify-between rounded-xl border border-stone-200 hover:border-[#B8582B] hover:bg-stone-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                    EDC
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-sm text-zinc-900">
                      Kartu Debit / Kredit
                    </p>
                    <p className="text-[11px] text-stone-500">
                      Tap / Insert mesin EDC
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-stone-400">
                  Pilih →
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setPaymentModalOpen(false)}
              className="w-full mt-4 py-2.5 text-center text-xs font-semibold text-stone-500 hover:text-stone-800"
            >
              Tutup &amp; Ubah Pesanan
            </button>
          </div>
        </div>
      )}

      {/* Item Note Modal */}
      {editingItemId && (
        <div
          className="fixed inset-0 z-50 bg-[#120c09]/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setEditingItemId(null)}
        >
          <div
            className="bg-white w-full max-w-xs rounded-2xl p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h5 className="text-sm font-bold text-zinc-900 mb-1 font-display">
              Ubah Catatan Menu
            </h5>
            <p className="text-xs text-stone-500 mb-3">
              Tambahkan permintaan khusus (contoh: less ice, pisah gula aren, gelas take away).
            </p>
            <textarea
              rows={3}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="Ketik catatan..."
              className="w-full text-xs rounded-xl border border-stone-300 p-2.5 focus:outline-none focus:ring-1 focus:ring-[#B8582B] focus:border-[#B8582B]"
            />
            <div className="flex gap-2 mt-3">
              <button
                type="button"
                onClick={() => setEditingItemId(null)}
                className="flex-1 py-2 text-xs font-semibold text-stone-600 bg-stone-100 hover:bg-stone-200 rounded-lg"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleSaveItemNote}
                className="flex-1 py-2 text-xs font-semibold text-white bg-[#B8582B] hover:bg-[#A1471F] rounded-lg"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* General Note Modal */}
      {generalNoteModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#120c09]/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setGeneralNoteModalOpen(false)}
        >
          <div
            className="bg-white w-full max-w-xs rounded-2xl p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h5 className="text-sm font-bold text-zinc-900 mb-1 font-display">
              Catatan Pesanan Keseluruhan
            </h5>
            <p className="text-xs text-stone-500 mb-3">
              Pesan tambahan untuk Barista / Dapur.
            </p>
            <textarea
              rows={3}
              value={generalNoteDraft}
              onChange={(e) => setGeneralNoteDraft(e.target.value)}
              placeholder="Contoh: Pisahkan cup panas & dingin"
              className="w-full text-xs rounded-xl border border-stone-300 p-2.5 focus:outline-none focus:ring-1 focus:ring-[#B8582B]"
            />
            <div className="flex gap-2 mt-3">
              <button
                type="button"
                onClick={() => setGeneralNoteModalOpen(false)}
                className="flex-1 py-2 text-xs font-semibold text-stone-600 bg-stone-100 hover:bg-stone-200 rounded-lg"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  onUpdateGeneralNote(generalNoteDraft.trim());
                  setGeneralNoteModalOpen(false);
                }}
                className="flex-1 py-2 text-xs font-semibold text-white bg-[#B8582B] hover:bg-[#A1471F] rounded-lg"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Success Modal */}
      {paymentSuccessMethod && (
        <div className="fixed inset-0 z-50 bg-[#120c09]/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl text-center">
            <div className="w-14 h-14 rounded-full bg-[#a3f69c] text-[#005312] flex items-center justify-center mx-auto mb-3">
              <span className="material-symbols-outlined text-[32px]">
                task_alt
              </span>
            </div>
            <h4 className="font-display text-lg font-bold text-[#110703] mb-1">
              Pembayaran Berhasil!
            </h4>
            <p className="text-sm text-[#4e4540] mb-4">
              Pesanan {queueNumber} ({customerName || 'Pelanggan'}) diproses via{' '}
              <strong>{paymentSuccessMethod}</strong>. Struk tercetak dan antrean dikirim ke Barista.
            </p>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setPaymentSuccessMethod(null);
                  onNavigate('order-queue');
                }}
                className="w-full h-12 rounded-full bg-[#B8582B] text-white font-display font-bold text-sm"
              >
                Lihat Antrean Barista
              </button>
              <button
                type="button"
                onClick={() => {
                  setPaymentSuccessMethod(null);
                  onNavigate('pos-input');
                }}
                className="w-full h-11 rounded-full bg-[#f1ede7] text-[#2b1e16] font-semibold text-xs"
              >
                Buat Pesanan Baru
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
