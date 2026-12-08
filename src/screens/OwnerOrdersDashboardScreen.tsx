import React, { useEffect, useMemo, useState } from 'react';
import {
  BranchName,
  QueueOrder,
  QueueStatus,
  ScreenId,
  StaffSession,
} from '../types';
import { formatIDR } from '../data/initialData';
import { buildAllBranchOrders } from '../data/ownerBranchDashboards';
import { SafeImage } from '../components/SafeImage';
import {
  OwnerPageHeader,
  OwnerSectionKey,
} from '../components/OwnerPageHeader';

interface OwnerOrdersDashboardScreenProps {
  session: StaffSession;
  branchScope: 'all' | BranchName;
  queueOrders: QueueOrder[];
  onChangeBranchScope: (scope: 'all' | BranchName) => void;
  onChangeSection: (section: OwnerSectionKey) => void;
  onSwitchBranchAndGo: (branch: BranchName, target: ScreenId) => void;
  onNavigate: (screen: ScreenId) => void;
}

type OrderFilter = 'all' | QueueStatus;

export const OwnerOrdersDashboardScreen: React.FC<
  OwnerOrdersDashboardScreenProps
> = ({
  session,
  branchScope,
  queueOrders,
  onChangeBranchScope,
  onChangeSection,
  onSwitchBranchAndGo,
  onNavigate,
}) => {
  const [statusFilter, setStatusFilter] = useState<OrderFilter>('all');

  useEffect(() => {
    setStatusFilter('all');
  }, [branchScope]);

  const branchOrdersList = useMemo(
    () => buildAllBranchOrders(session.activeBranch, queueOrders),
    [session.activeBranch, queueOrders]
  );

  const consolidated = useMemo(() => {
    const totalOrders = branchOrdersList.reduce((s, b) => s + b.totalOrders, 0);
    const totalCups = branchOrdersList.reduce((s, b) => s + b.totalCups, 0);
    const totalRevenue = branchOrdersList.reduce(
      (s, b) => s + b.totalRevenue,
      0
    );
    const totalPriority = branchOrdersList.reduce(
      (s, b) => s + b.priorityCount,
      0
    );
    const totalProcessing = branchOrdersList.reduce(
      (s, b) => s + b.processingCount,
      0
    );
    const totalDone = branchOrdersList.reduce((s, b) => s + b.doneCount, 0);
    return {
      totalOrders,
      totalCups,
      totalRevenue,
      totalPriority,
      totalProcessing,
      totalDone,
      activeQueue: totalPriority + totalProcessing,
    };
  }, [branchOrdersList]);

  const focusedBranch = useMemo(() => {
    if (branchScope === 'all') return null;
    return (
      branchOrdersList.find((b) => b.branch === branchScope) ||
      branchOrdersList[0]
    );
  }, [branchScope, branchOrdersList]);

  const visibleBranchOrders = useMemo(() => {
    if (!focusedBranch) return [];
    if (statusFilter === 'all') return focusedBranch.orders;
    return focusedBranch.orders.filter((o) => o.status === statusFilter);
  }, [focusedBranch, statusFilter]);

  const statusBadge = (status: QueueStatus) => {
    if (status === 'priority') {
      return {
        label: 'Prioritas',
        cls: 'bg-[#ffdbcf] text-[#822801]',
      };
    }
    if (status === 'processing') {
      return {
        label: 'Sedang Diracik',
        cls: 'bg-[#ebe8e2] text-[#2b1e16]',
      };
    }
    return {
      label: 'Siap / Selesai',
      cls: 'bg-[#a3f69c]/50 text-[#005312]',
    };
  };

  return (
    <div className="min-h-screen w-full bg-[#fdf9f3] text-[#1c1c18] flex flex-col overflow-x-hidden">
      <OwnerPageHeader
        session={session}
        branchScope={branchScope}
        activeSection="orders"
        onChangeBranchScope={onChangeBranchScope}
        onChangeSection={onChangeSection}
        onNavigate={onNavigate}
      />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 pt-5 pb-16 space-y-5">

        {/* Hero Summary */}
        <section className="rounded-3xl bg-[#2b1e16] text-[#fdf9f3] p-5 sm:p-6 shadow-md">
          <div className="flex items-start justify-between gap-3 flex-wrap mb-4">
            <div className="min-w-0">
              <span className="text-[11px] font-display font-bold uppercase tracking-wider text-[#fe8357]">
                {focusedBranch
                  ? `Pesanan Cabang ${focusedBranch.branch} · ${focusedBranch.address}`
                  : 'Konsolidasi Pesanan 3 Cabang · Live Shift'}
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1 tabular-nums">
                {(focusedBranch
                  ? focusedBranch.totalOrders
                  : consolidated.totalOrders
                ).toLocaleString('id-ID')}{' '}
                Pesanan
              </h1>
              <p className="text-xs text-[#d9c2b5] mt-0.5 tabular-nums">
                Omzet Pesanan:{' '}
                {formatIDR(
                  focusedBranch
                    ? focusedBranch.totalRevenue
                    : consolidated.totalRevenue
                )}{' '}
                •{' '}
                {(focusedBranch
                  ? focusedBranch.totalCups
                  : consolidated.totalCups
                ).toLocaleString('id-ID')}{' '}
                cup terjual
              </p>
            </div>

            <div className="px-4 py-2 rounded-2xl bg-white/10 border border-white/15 flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#fe8357] text-[#110703] flex items-center justify-center font-display font-bold text-sm tabular-nums">
                {focusedBranch
                  ? focusedBranch.priorityCount + focusedBranch.processingCount
                  : consolidated.activeQueue}
              </div>
              <div>
                <div className="text-[11px] text-[#d9c2b5]">
                  Antrean Berjalan
                </div>
                <div className="text-xs font-display font-bold text-white">
                  {focusedBranch
                    ? `Rata-rata ${focusedBranch.avgWaitLabel}`
                    : 'Lintas Bar 3 Cabang'}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-white/10">
            <div className="rounded-2xl bg-white/5 p-3">
              <span className="text-[11px] text-[#d9c2b5] block">
                Pesanan Prioritas
              </span>
              <span className="font-display text-xl font-bold text-[#fe8357] tabular-nums">
                {focusedBranch
                  ? focusedBranch.priorityCount
                  : consolidated.totalPriority}{' '}
                order
              </span>
            </div>
            <div className="rounded-2xl bg-white/5 p-3">
              <span className="text-[11px] text-[#d9c2b5] block">
                Sedang Diracik
              </span>
              <span className="font-display text-xl font-bold text-white tabular-nums">
                {focusedBranch
                  ? focusedBranch.processingCount
                  : consolidated.totalProcessing}{' '}
                order
              </span>
            </div>
            <div className="rounded-2xl bg-white/5 p-3">
              <span className="text-[11px] text-[#d9c2b5] block">
                Siap Pickup / Selesai
              </span>
              <span className="font-display text-xl font-bold text-[#a3f69c] tabular-nums">
                {focusedBranch
                  ? focusedBranch.doneCount
                  : consolidated.totalDone}{' '}
                order
              </span>
            </div>
            <div className="rounded-2xl bg-white/5 p-3">
              <span className="text-[11px] text-[#d9c2b5] block">
                Total Cup Disajikan
              </span>
              <span className="font-display text-xl font-bold text-white tabular-nums">
                {(focusedBranch
                  ? focusedBranch.totalCups
                  : consolidated.totalCups
                ).toLocaleString('id-ID')}{' '}
                cup
              </span>
            </div>
          </div>
        </section>

        {/* VIEW A: ALL 3 BRANCHES ORDERS DASHBOARD */}
        {branchScope === 'all' ? (
          <section className="space-y-3">
            <div className="flex items-center justify-between px-1 flex-wrap gap-2">
              <h2 className="font-display text-lg font-bold text-[#110703] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#a23e18]">
                  storefront
                </span>
                <span>Dasbor Pesanan Per Cabang</span>
              </h2>
              <span className="text-xs font-semibold text-[#7a6f68]">
                Pilih cabang untuk daftar antrean lengkap
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {branchOrdersList.map((b) => (
                <article
                  key={b.branch}
                  className="bg-white rounded-3xl p-5 border border-[#e6e2dc] shadow-sm flex flex-col justify-between gap-4 min-w-0"
                >
                  <div className="flex items-start justify-between gap-2 min-h-[54px]">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-display text-lg font-bold text-[#110703]">
                          Cabang {b.branch}
                        </h3>
                        {b.isActiveBranch && (
                          <span className="px-2 py-0.5 rounded-full bg-[#ffdbcf] text-[#822801] text-[10px] font-bold">
                            Aktif
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#4e4540] mt-0.5 leading-snug">
                        {b.address}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#f7f3ed] border border-[#e6e2dc] text-[#2b1e16] font-display text-xs font-bold tabular-nums shrink-0">
                      {b.avgWaitLabel}
                    </span>
                  </div>

                  {/* Queue Breakdown */}
                  <div className="grid grid-cols-3 gap-1.5 text-center">
                    <div className="p-2.5 rounded-2xl bg-[#ffdbcf]/40 border border-[#fe8357]/20">
                      <span className="text-[10px] font-bold text-[#822801] block">
                        Prioritas
                      </span>
                      <span className="font-display text-base font-bold text-[#822801] tabular-nums">
                        {b.priorityCount}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-2xl bg-[#f7f3ed] border border-[#ebe8e2]">
                      <span className="text-[10px] font-bold text-[#4e4540] block">
                        Diracik
                      </span>
                      <span className="font-display text-base font-bold text-[#110703] tabular-nums">
                        {b.processingCount}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-2xl bg-[#a3f69c]/30 border border-[#005312]/15">
                      <span className="text-[10px] font-bold text-[#005312] block">
                        Selesai
                      </span>
                      <span className="font-display text-base font-bold text-[#005312] tabular-nums">
                        {b.doneCount}
                      </span>
                    </div>
                  </div>

                  {/* Channel & Omzet */}
                  <div className="p-3.5 rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2] space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-display font-bold text-[#2b1e16]">
                        {b.totalOrders} pesanan · {b.totalCups} cup
                      </span>
                      <span className="font-display font-bold text-[#a23e18] tabular-nums">
                        {formatIDR(b.totalRevenue)}
                      </span>
                    </div>
                    <div className="flex items-center flex-wrap gap-1.5 text-[10px] font-bold text-[#4e4540]">
                      <span className="px-2 py-0.5 rounded-full bg-white border border-[#e6e2dc]">
                        Dine-In {b.channels.dineInPct}%
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-white border border-[#e6e2dc]">
                        Takeaway {b.channels.takeawayPct}%
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-white border border-[#e6e2dc]">
                        Delivery {b.channels.deliveryPct}%
                      </span>
                    </div>
                  </div>

                  {/* Top Selling & Live Order Preview */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-display font-bold text-[#7a6f68] uppercase tracking-wider block">
                      Antrean Terbaru ({b.branch})
                    </span>
                    <div className="space-y-1.5">
                      {b.orders.slice(0, 2).map((ord) => {
                        const badge = statusBadge(ord.status);
                        return (
                          <div
                            key={ord.id}
                            className="p-2.5 rounded-xl bg-[#f7f3ed] flex items-center justify-between gap-2 min-w-0"
                          >
                            <div className="min-w-0">
                              <div className="font-display text-xs font-bold text-[#110703] truncate">
                                {ord.orderNumber} · {ord.title}
                              </div>
                              <div className="text-[10px] text-[#4e4540] truncate">
                                {ord.channel} • {ord.customerOrDriver}
                              </div>
                            </div>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${badge.cls}`}
                            >
                              {badge.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onChangeBranchScope(b.branch)}
                      className="flex-1 h-10 rounded-full bg-[#2b1e16] hover:bg-[#110703] text-white font-display text-xs font-bold transition-all"
                    >
                      Lihat Pesanan
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onSwitchBranchAndGo(b.branch, 'owner-branch')
                      }
                      className="h-10 px-3.5 rounded-full bg-[#f1ede7] hover:bg-[#e6e2dc] text-[#2b1e16] font-display text-xs font-bold transition-all"
                    >
                      Kinerja Cabang
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : (
          /* VIEW B: SINGLE BRANCH ORDERS DETAIL */
          focusedBranch && (
            <>
              {/* Top Menus & Channel Breakdown */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white rounded-3xl p-5 border border-[#e6e2dc] shadow-sm space-y-3 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-base font-bold text-[#110703]">
                      Menu Terlaris · Cabang {focusedBranch.branch}
                    </h2>
                    <span className="text-xs font-bold text-[#a23e18] tabular-nums">
                      {focusedBranch.totalCups} cup
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {focusedBranch.topMenus.map((tm) => (
                      <div key={tm.name} className="space-y-1">
                        <div className="flex justify-between text-xs font-medium text-[#1c1c18] tabular-nums">
                          <span className="truncate pr-2">{tm.name}</span>
                          <span className="font-bold shrink-0">
                            {tm.cups} cup ({tm.sharePct}%)
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-[#e6e2dc] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#a23e18]"
                            style={{ width: `${tm.sharePct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-5 border border-[#e6e2dc] shadow-sm space-y-3 min-w-0">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h2 className="font-display text-base font-bold text-[#110703]">
                      Kanal &amp; Aksi Terminal Cabang {focusedBranch.branch}
                    </h2>
                    <span className="text-xs font-semibold text-[#005312]">
                      Rata-rata {focusedBranch.avgWaitLabel}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-3 rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2]">
                      <span className="text-[11px] text-[#7a6f68] block">
                        Dine-In
                      </span>
                      <span className="font-display text-base font-bold text-[#110703] tabular-nums">
                        {focusedBranch.channels.dineInPct}%
                      </span>
                    </div>
                    <div className="p-3 rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2]">
                      <span className="text-[11px] text-[#7a6f68] block">
                        Takeaway
                      </span>
                      <span className="font-display text-base font-bold text-[#110703] tabular-nums">
                        {focusedBranch.channels.takeawayPct}%
                      </span>
                    </div>
                    <div className="p-3 rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2]">
                      <span className="text-[11px] text-[#7a6f68] block">
                        Delivery
                      </span>
                      <span className="font-display text-base font-bold text-[#110703] tabular-nums">
                        {focusedBranch.channels.deliveryPct}%
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-1 flex-wrap">
                    <button
                      type="button"
                      onClick={() => onChangeSection('performance')}
                      className="flex-1 h-10 px-4 rounded-full bg-[#a23e18] hover:bg-[#873212] text-white font-display text-xs font-bold transition-all"
                    >
                      Kinerja &amp; Margin {focusedBranch.branch}
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeSection('inventory')}
                      className="flex-1 h-10 px-4 rounded-full bg-[#2b1e16] hover:bg-[#110703] text-white font-display text-xs font-bold transition-all"
                    >
                      Stok Bahan {focusedBranch.branch}
                    </button>
                  </div>
                </div>
              </section>

              {/* Orders Feed */}
              <section className="bg-white rounded-3xl p-5 border border-[#e6e2dc] shadow-sm space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap pb-3 border-b border-[#ebe8e2]">
                  <h2 className="font-display text-base font-bold text-[#110703]">
                    Daftar Pesanan Aktif · Cabang {focusedBranch.branch}
                  </h2>
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full">
                    {(
                      [
                        { key: 'all', label: `Semua (${focusedBranch.orders.length})` },
                        {
                          key: 'priority',
                          label: `Prioritas (${focusedBranch.priorityCount})`,
                        },
                        {
                          key: 'processing',
                          label: `Diracik (${focusedBranch.processingCount})`,
                        },
                        {
                          key: 'done',
                          label: `Selesai (${focusedBranch.doneCount})`,
                        },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.key}
                        type="button"
                        onClick={() => setStatusFilter(f.key)}
                        className={`px-3 py-1.5 rounded-full text-xs font-display font-bold whitespace-nowrap transition-all ${
                          statusFilter === f.key
                            ? 'bg-[#2b1e16] text-white'
                            : 'bg-[#f7f3ed] text-[#4e4540] hover:bg-[#ebe8e2]'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {visibleBranchOrders.length === 0 ? (
                  <div className="p-8 text-center text-sm text-[#7a6f68]">
                    Tidak ada pesanan pada filter status ini di Cabang{' '}
                    {focusedBranch.branch}.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {visibleBranchOrders.map((order) => {
                      const badge = statusBadge(order.status);
                      return (
                        <article
                          key={order.id}
                          className="p-4 rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2] flex items-start gap-3 min-w-0"
                        >
                          <div className="w-16 h-16 rounded-2xl overflow-hidden bg-[#ebe8e2] shrink-0">
                            <SafeImage
                              src={order.image}
                              alt={order.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1 space-y-1.5">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <span className="font-display text-xs font-bold text-[#a23e18]">
                                  {order.orderNumber} · {order.channel} (
                                  {order.tableOrSource})
                                </span>
                                <h3 className="font-display text-sm font-bold text-[#110703] truncate">
                                  {order.title}
                                </h3>
                              </div>
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${badge.cls}`}
                              >
                                {badge.label}
                              </span>
                            </div>
                            <p className="text-xs text-[#4e4540] line-clamp-2">
                              {order.description}
                            </p>
                            <div className="flex items-center justify-between text-[11px] text-[#7a6f68] pt-1">
                              <span>{order.customerOrDriver}</span>
                              <span className="font-semibold text-[#2b1e16]">
                                {order.waitLabel}
                              </span>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>
            </>
          )
        )}
      </main>
    </div>
  );
};
