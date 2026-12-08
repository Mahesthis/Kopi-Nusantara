import React, { useMemo, useState } from 'react';
import { QueueOrder, QueueStatus, ScreenId } from '../types';
import { SafeImage } from '../components/SafeImage';

interface OrderQueueScreenProps {
  branchName: string;
  canOpenPos: boolean;
  orders: QueueOrder[];
  onUpdateOrderStatus: (orderId: string, nextStatus: QueueStatus) => void;
  onOpenBrewGuide: (recipeId?: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

type QueueFilter = 'all' | QueueStatus;

export const OrderQueueScreen: React.FC<OrderQueueScreenProps> = ({
  branchName,
  canOpenPos,
  orders,
  onUpdateOrderStatus,
  onOpenBrewGuide,
  onNavigate,
}) => {
  const [activeFilter, setActiveFilter] = useState<QueueFilter>('all');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const counts = useMemo(() => {
    const priority = orders.filter((o) => o.status === 'priority').length;
    const processing = orders.filter((o) => o.status === 'processing').length;
    const done = orders.filter((o) => o.status === 'done').length;
    return { all: orders.length, priority, processing, done };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    if (activeFilter === 'all') return orders;
    return orders.filter((o) => o.status === activeFilter);
  }, [orders, activeFilter]);

  const showNotice = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2200);
  };

  return (
    <div className="min-h-screen w-full bg-[#fdf9f3] text-[#1c1c18] flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 w-full z-40 bg-[#fdf9f3]/95 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="max-w-5xl mx-auto h-20 px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Kembali"
              onClick={() => onNavigate(canOpenPos ? 'pos-input' : 'main-menu')}
              className="w-10 h-10 rounded-full bg-[#ebe8e2]/80 hover:bg-[#e6e2dc] text-[#2b1e16] flex items-center justify-center active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined text-[20px]">
                arrow_back
              </span>
            </button>
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#a23e18] text-[20px]">
                  local_cafe
                </span>
                <span className="font-display text-base sm:text-lg font-bold text-[#2b1e16] tracking-tight">
                  Kopi Rasa Nusantara
                </span>
              </div>
              <span className="text-xs text-[#4e4540] font-medium">
                Cabang {branchName} · Stand Barista
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {canOpenPos && (
              <button
                type="button"
                onClick={() => onNavigate('pos-input')}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f1ede7] text-[#2b1e16] text-xs font-bold hover:bg-[#e6e2dc] transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">
                  add_shopping_cart
                </span>
                <span>Kasir POS</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onNavigate('main-menu')}
              aria-label="Menu Utama"
              className="w-9 h-9 rounded-full bg-[#110703] flex items-center justify-center text-white"
            >
              <span className="material-symbols-outlined text-[18px]">person</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 pt-4 pb-28 flex flex-col gap-5">
        <section className="flex items-center justify-between gap-3 flex-wrap">
          <h1 className="font-display text-2xl sm:text-[28px] font-bold text-[#2b1e16] tracking-tight">
            Antrean Pesanan Kopi
          </h1>
          <span className="px-3 py-1 rounded-full bg-[#a23e18] text-white font-display text-xs font-bold inline-flex items-center gap-1">
            <span className="material-symbols-outlined text-[14px]">bolt</span>
            <span>{counts.priority} Prioritas</span>
          </span>
        </section>

        {/* Filter Tabs */}
        <section className="-mx-4 px-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-full font-display text-xs font-semibold transition-all whitespace-nowrap ${
                activeFilter === 'all'
                  ? 'bg-[#2b1e16] text-white shadow-sm'
                  : 'bg-white text-[#4e4540] border border-[#d2c4bd]/60 hover:bg-[#f7f3ed]'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">apps</span>
              <span>Semua</span>
              <span
                className={`ml-0.5 px-1.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums ${
                  activeFilter === 'all'
                    ? 'bg-white/20 text-white'
                    : 'bg-[#ebe8e2] text-[#1c1c18]'
                }`}
              >
                {counts.all}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter('priority')}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-full font-display text-xs font-bold transition-all whitespace-nowrap ${
                activeFilter === 'priority'
                  ? 'bg-[#a23e18] text-white shadow-sm'
                  : 'bg-white text-[#a23e18] border border-[#a23e18]/40 hover:bg-[#ffdbcf]/30'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">
                local_fire_department
              </span>
              <span>Harus Didahulukan</span>
              <span
                className={`ml-0.5 px-1.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums ${
                  activeFilter === 'priority'
                    ? 'bg-white/20 text-white'
                    : 'bg-[#a23e18] text-white'
                }`}
              >
                {counts.priority}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter('processing')}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-full font-display text-xs font-semibold transition-all whitespace-nowrap ${
                activeFilter === 'processing'
                  ? 'bg-[#2b1e16] text-white shadow-sm'
                  : 'bg-white text-[#4e4540] border border-[#d2c4bd]/60 hover:bg-[#f7f3ed]'
              }`}
            >
              <span className="material-symbols-outlined text-[16px] text-[#fe8357]">
                hourglass_top
              </span>
              <span>Sedang Dibuat</span>
              <span
                className={`ml-0.5 px-1.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums ${
                  activeFilter === 'processing'
                    ? 'bg-white/20 text-white'
                    : 'bg-[#ebe8e2] text-[#1c1c18]'
                }`}
              >
                {counts.processing}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter('done')}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-full font-display text-xs font-semibold transition-all whitespace-nowrap ${
                activeFilter === 'done'
                  ? 'bg-[#002805] text-white shadow-sm'
                  : 'bg-white text-[#4e4540] border border-[#d2c4bd]/60 hover:bg-[#f7f3ed]'
              }`}
            >
              <span className="material-symbols-outlined text-[16px] text-[#4a994a]">
                check_circle
              </span>
              <span>Selesai</span>
              <span
                className={`ml-0.5 px-1.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums ${
                  activeFilter === 'done'
                    ? 'bg-white/20 text-white'
                    : 'bg-[#ebe8e2] text-[#1c1c18]'
                }`}
              >
                {counts.done}
              </span>
            </button>
          </div>
        </section>

        {/* Queue Cards */}
        {filteredOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-12 px-4 bg-white rounded-3xl border border-dashed border-[#d2c4bd]">
            <div className="w-16 h-16 rounded-full bg-[#ebe8e2] flex items-center justify-center text-[#a23e18] mb-3">
              <span className="material-symbols-outlined text-[32px]">
                task_alt
              </span>
            </div>
            <h3 className="font-display text-lg font-bold text-[#2b1e16] mb-1">
              Tidak Ada Pesanan
            </h3>
            <p className="text-sm text-[#4e4540] max-w-xs mb-4">
              Semua pesanan di kategori status ini telah selesai atau belum ada pesanan baru.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className="h-10 px-5 rounded-full bg-[#a23e18] text-white font-display text-sm font-semibold flex items-center gap-1.5 shadow-sm"
            >
              <span className="material-symbols-outlined text-[16px]">refresh</span>
              <span>Lihat Semua Pesanan</span>
            </button>
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredOrders.map((order) => {
              const isPriority = order.status === 'priority';
              const isProcessing = order.status === 'processing';
              const isDone = order.status === 'done';

              return (
                <article
                  key={order.id}
                  className={`flex flex-col rounded-3xl p-4 gap-3 transition-all ${
                    isPriority && order.isUrgent
                      ? 'bg-white border-2 border-[#a23e18] shadow-md'
                      : isPriority
                      ? 'bg-white border-2 border-[#fe8357] shadow-sm'
                      : isProcessing
                      ? 'bg-white border border-[#a23e18]/40 shadow-sm'
                      : 'bg-[#f7f3ed]/80 border border-[#d2c4bd]/40 opacity-90'
                  }`}
                >
                  {/* Card Top Status Header */}
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#f1ede7]">
                    <div className="flex items-center gap-2 flex-wrap">
                      {isPriority && (
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-display text-[11px] font-bold tracking-wider ${
                            order.isUrgent
                              ? 'bg-[#a23e18] text-white'
                              : 'bg-[#ffdbcf] text-[#822801]'
                          }`}
                        >
                          <span className="material-symbols-outlined text-[14px]">
                            {order.isUrgent ? 'local_fire_department' : 'warning'}
                          </span>
                          <span>{order.priorityBanner || 'PRIORITAS'}</span>
                        </span>
                      )}
                      {isProcessing && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2b1e16] text-white font-display text-[11px] font-bold tracking-wider">
                          <span className="material-symbols-outlined text-[14px] text-[#fe8357]">
                            hourglass_top
                          </span>
                          <span>SEDANG DIRACIK</span>
                        </span>
                      )}
                      {isDone && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#e6e2dc] text-[#4a994a] font-display text-[11px] font-bold tracking-wider">
                          <span className="material-symbols-outlined text-[14px]">
                            check_circle
                          </span>
                          <span>SELESAI</span>
                        </span>
                      )}
                      <span
                        className={`text-[11px] font-semibold ${
                          isPriority && order.isUrgent
                            ? 'text-[#a23e18]'
                            : 'text-[#4e4540]'
                        }`}
                      >
                        {order.waitLabel}
                      </span>
                    </div>

                    <span className="font-display text-xs font-bold text-[#2b1e16] px-2.5 py-1 rounded-full bg-[#ebe8e2] whitespace-nowrap tabular-nums">
                      {order.orderNumber} · {order.channel}
                    </span>
                  </div>

                  {/* Table / Driver Meta */}
                  <div className="flex items-center justify-between text-xs text-[#4e4540] font-display">
                    <div className="flex items-center gap-1.5 min-w-0 truncate">
                      <span className="material-symbols-outlined text-[15px] text-[#a23e18]">
                        {order.channel.toLowerCase().includes('grab') ||
                        order.channel.toLowerCase().includes('delivery')
                          ? 'moped'
                          : isDone
                          ? 'takeout_dining'
                          : 'table_restaurant'}
                      </span>
                      <span className="font-semibold text-[#1c1c18]">
                        {order.tableOrSource}
                      </span>
                      <span>·</span>
                      <span className="truncate">{order.customerOrDriver}</span>
                    </div>
                    <span className="text-[11px] text-[#4e4540] whitespace-nowrap shrink-0">
                      {order.estimateLabel}
                    </span>
                  </div>

                  {/* Drink Thumbnail + Title */}
                  <div className="flex gap-3.5 items-center">
                    <div className="relative w-20 h-20 flex-shrink-0 rounded-2xl overflow-hidden bg-[#f1ede7] border border-[#d2c4bd]/30">
                      <SafeImage
                        src={order.image}
                        alt={order.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col min-w-0 flex-1">
                      <h2 className="font-display text-lg font-semibold text-[#2b1e16] leading-snug">
                        {order.title}
                      </h2>
                      {order.subtitle && (
                        <span className="text-xs font-semibold text-[#a23e18]">
                          {order.subtitle}
                        </span>
                      )}
                      <p className="text-xs text-[#4e4540] line-clamp-2 mt-1 leading-relaxed">
                        {order.description}
                      </p>
                    </div>
                  </div>

                  {/* Spec Grid */}
                  <div className="grid grid-cols-3 gap-2 bg-[#f7f3ed] p-2 rounded-2xl">
                    {order.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="flex flex-col items-center justify-center text-center py-2 px-1 rounded-xl bg-white border border-[#d2c4bd]/30"
                      >
                        <span className="font-display text-[10px] text-[#80756f] uppercase tracking-wider font-bold">
                          {m.label}
                        </span>
                        <span className="font-display text-base font-bold text-[#2b1e16] mt-0.5 tabular-nums">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Action Footer */}
                  <div className="flex items-center justify-between pt-1 gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={() => onOpenBrewGuide(order.recipeId)}
                      className="text-xs font-display text-[#a23e18] hover:underline font-semibold inline-flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-[15px]">
                        menu_book
                      </span>
                      <span>Panduan Seduh</span>
                    </button>

                    <div className="flex items-center gap-2 ml-auto">
                      {isPriority && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              onUpdateOrderStatus(order.id, 'processing');
                              showNotice(`${order.title} (${order.orderNumber}) mulai diracik.`);
                            }}
                            className="h-10 px-4 rounded-full bg-[#a23e18] text-white font-display text-xs font-bold flex items-center gap-1 active:scale-95 transition-transform shadow-sm"
                          >
                            <span className="material-symbols-outlined text-[16px]">
                              play_arrow
                            </span>
                            <span>Mulai Racik</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onUpdateOrderStatus(order.id, 'done');
                              showNotice(`Pesanan ${order.orderNumber} selesai diracik!`);
                            }}
                            className="h-10 px-3.5 rounded-full bg-[#ebe8e2] hover:bg-[#e6e2dc] text-[#2b1e16] border border-[#d2c4bd]/60 font-display text-xs font-semibold flex items-center gap-1 active:scale-95 transition-transform"
                          >
                            <span className="material-symbols-outlined text-[16px] text-[#4a994a]">
                              check_circle
                            </span>
                            <span>Selesai</span>
                          </button>
                        </>
                      )}

                      {isProcessing && (
                        <button
                          type="button"
                          onClick={() => {
                            onUpdateOrderStatus(order.id, 'done');
                            showNotice(`Pesanan ${order.orderNumber} siap disajikan!`);
                          }}
                          className="h-10 px-4 rounded-full bg-[#a23e18] text-white font-display text-xs font-bold flex items-center gap-1.5 active:scale-95 transition-transform shadow-sm"
                        >
                          <span>Tandai Selesai</span>
                          <span className="material-symbols-outlined text-[16px]">
                            check
                          </span>
                        </button>
                      )}

                      {isDone && (
                        <button
                          type="button"
                          onClick={() =>
                            showNotice(
                              `Memanggil ${order.customerOrDriver} (${order.orderNumber}) ke Bar Pickup!`
                            )
                          }
                          className="h-10 px-4 rounded-full bg-[#ebe8e2] text-[#2b1e16] font-display text-xs font-semibold flex items-center gap-1.5 active:scale-95 transition-transform hover:bg-[#e6e2dc] border border-[#d2c4bd]/40"
                        >
                          <span>Panggil Pelanggan</span>
                          <span className="material-symbols-outlined text-[16px]">
                            campaign
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </main>

      {/* Bottom Status Bar */}
      <nav className="fixed bottom-0 w-full z-40 bg-[#fdf9f3]/95 backdrop-blur-xl shadow-[0_-2px_12px_rgba(43,30,22,0.06)] border-t border-[#e6e2dc]">
        <div className="max-w-5xl mx-auto h-20 px-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-[#ffdbcf] text-[#822801] flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20px]">
                coffee_maker
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xs text-[#2b1e16] font-bold">
                Barista Bar 1 Aktif
              </span>
              <span className="text-[11px] text-[#a23e18] font-semibold">
                {counts.priority} Pesanan Harus Didahulukan
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setActiveFilter((prev) =>
                prev === 'priority' ? 'all' : 'priority'
              )
            }
            className="h-10 px-4 rounded-full bg-[#2b1e16] text-white font-display text-xs font-semibold flex items-center gap-1.5 shadow-sm active:scale-95 transition-transform whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[16px] text-[#fe8357]">
              priority_high
            </span>
            <span>
              {activeFilter === 'priority' ? 'Semua Antrean' : 'Fokus Prioritas'}
            </span>
          </button>
        </div>
      </nav>

      {/* Toast */}
      {toastMsg && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-[#2b1e16] text-white px-5 py-2.5 rounded-full text-xs font-semibold shadow-xl z-50">
          {toastMsg}
        </div>
      )}
    </div>
  );
};
