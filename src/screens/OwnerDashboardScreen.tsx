import React, { useMemo, useState } from 'react';
import {
  BranchName,
  MenuItem,
  QueueOrder,
  Recipe,
  ScreenId,
  StaffSession,
  StockItem,
} from '../types';
import { formatIDR } from '../data/initialData';
import {
  buildBranchSnapshot,
  getPeriodMultiplier,
  ReportPeriod,
} from '../data/ownerReportData';
import { OwnerAnalyticsCharts } from '../components/OwnerAnalyticsCharts';
import { OwnerProfitMarginSection } from '../components/OwnerProfitMarginSection';
import {
  OwnerPageHeader,
  OwnerSectionKey,
} from '../components/OwnerPageHeader';

interface OwnerDashboardScreenProps {
  session: StaffSession;
  branchScope: 'all' | BranchName;
  menuItems: MenuItem[];
  queueOrders: QueueOrder[];
  recipes: Recipe[];
  stockItems: StockItem[];
  onChangeBranchScope: (scope: 'all' | BranchName) => void;
  onChangeSection: (section: OwnerSectionKey) => void;
  onSwitchBranchAndGo: (branch: BranchName, target: ScreenId) => void;
  onNavigate: (screen: ScreenId) => void;
}

const BRANCHES: BranchName[] = ['Malang', 'Batu', 'Surabaya'];

export const OwnerDashboardScreen: React.FC<OwnerDashboardScreenProps> = ({
  session,
  branchScope,
  menuItems,
  queueOrders,
  recipes,
  stockItems,
  onChangeBranchScope,
  onChangeSection,
  onSwitchBranchAndGo,
  onNavigate,
}) => {
  const [period, setPeriod] = useState<ReportPeriod>('today');
  const [exportModalOpen, setExportModalOpen] = useState(false);

  const snapshots = useMemo(
    () =>
      BRANCHES.map((b) =>
        buildBranchSnapshot(
          b,
          period,
          session.activeBranch,
          queueOrders,
          recipes,
          stockItems
        )
      ),
    [period, session.activeBranch, queueOrders, recipes, stockItems]
  );

  const consolidated = useMemo(() => {
    const totalRevenue = snapshots.reduce((s, b) => s + b.revenue, 0);
    const totalTransactions = snapshots.reduce((s, b) => s + b.transactions, 0);
    const totalCups = snapshots.reduce((s, b) => s + b.totalCups, 0);
    const avgSmoothness = Math.round(
      snapshots.reduce((s, b) => s + b.barista.smoothnessPct, 0) /
        snapshots.length
    );
    const avgBrewSec = Math.round(
      snapshots.reduce((s, b) => s + b.barista.avgBrewSec, 0) / snapshots.length
    );
    const avgCheckoutSec = Math.round(
      snapshots.reduce((s, b) => s + b.cashier.avgCheckoutSec, 0) /
        snapshots.length
    );
    const totalPendingQueue = snapshots.reduce(
      (s, b) => s + b.liveQueuePending,
      0
    );
    const totalExpiringStock = snapshots.reduce(
      (s, b) => s + b.expiringStockCount,
      0
    );
    const avgHealth = Math.round(
      snapshots.reduce((s, b) => s + b.overallHealthPct, 0) / snapshots.length
    );

    return {
      totalRevenue,
      totalTransactions,
      totalCups,
      avgSmoothness,
      avgBrewSec,
      avgCheckoutSec,
      totalPendingQueue,
      totalExpiringStock,
      avgHealth,
    };
  }, [snapshots]);

  const focusedSnapshot = useMemo(() => {
    if (branchScope === 'all') return null;
    return snapshots.find((s) => s.branch === branchScope) || snapshots[0];
  }, [branchScope, snapshots]);

  const periodMeta = getPeriodMultiplier(period);

  return (
    <div className="min-h-screen w-full bg-[#fdf9f3] text-[#1c1c18] flex flex-col overflow-x-hidden">
      <OwnerPageHeader
        session={session}
        branchScope={branchScope}
        activeSection="performance"
        onChangeBranchScope={onChangeBranchScope}
        onChangeSection={onChangeSection}
        onNavigate={onNavigate}
        rightAction={
          <button
            type="button"
            onClick={() => setExportModalOpen(true)}
            className="h-9 sm:h-10 px-3 sm:px-4 rounded-full bg-[#2b1e16] hover:bg-[#110703] text-white font-display text-xs font-bold flex items-center gap-1.5 shadow-sm active:scale-95 transition-all whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]">
              summarize
            </span>
            <span className="sm:hidden">Ringkasan</span>
            <span className="hidden sm:inline">Ringkasan Laporan</span>
          </button>
        }
      />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 pt-3 pb-16 space-y-5">
        {/* Period Filter */}
        <section className="flex items-center justify-between gap-3 flex-wrap">
          <span className="text-xs font-semibold text-[#7a6f68]">
            {branchScope === 'all'
              ? 'Menampilkan konsolidasi seluruh cabang'
              : `Fokus laporan khusus Cabang ${branchScope}`}
          </span>

          <div className="inline-flex p-1 rounded-full bg-[#ebe8e2]">
            {(
              [
                { key: 'today', label: 'Hari Ini' },
                { key: 'week', label: '7 Hari' },
                { key: 'month', label: '30 Hari' },
              ] as const
            ).map((p) => {
              const active = period === p.key;
              return (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => setPeriod(p.key)}
                  className={`px-3.5 py-1.5 rounded-full font-display text-xs font-bold transition-all whitespace-nowrap ${
                    active
                      ? 'bg-[#110703] text-white shadow-sm'
                      : 'text-[#4e4540] hover:text-[#110703]'
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Executive Hero KPI Summary */}
        <section className="rounded-3xl bg-[#2b1e16] text-[#fdf9f3] p-5 sm:p-6 shadow-md">
          <div className="flex items-start justify-between gap-3 flex-wrap mb-4">
            <div>
              <span className="text-[11px] font-display font-bold uppercase tracking-wider text-[#fe8357]">
                {branchScope === 'all'
                  ? 'Konsolidasi 3 Cabang · Kopi Rasa Nusantara'
                  : `Cabang ${branchScope} · ${focusedSnapshot?.address}`}
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1 tabular-nums">
                {formatIDR(
                  focusedSnapshot
                    ? focusedSnapshot.revenue
                    : consolidated.totalRevenue
                )}
              </h1>
              <p className="text-xs text-[#d9c2b5] mt-0.5">
                Periode: {periodMeta.label} •{' '}
                {focusedSnapshot
                  ? `${focusedSnapshot.transactions.toLocaleString('id-ID')} transaksi (${focusedSnapshot.growthPct})`
                  : `${consolidated.totalTransactions.toLocaleString('id-ID')} total transaksi lintas cabang`}
              </p>
            </div>

            <div className="px-4 py-2 rounded-2xl bg-white/10 border border-white/15 flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#a3f69c] text-[#002204] flex items-center justify-center font-display font-bold text-sm tabular-nums">
                {focusedSnapshot
                  ? focusedSnapshot.overallHealthPct
                  : consolidated.avgHealth}
                %
              </div>
              <div>
                <div className="text-[11px] text-[#d9c2b5]">
                  Skor Kesehatan Kedai
                </div>
                <div className="text-xs font-display font-bold text-white">
                  Operasional Lancar
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-white/10">
            <div className="rounded-2xl bg-white/5 p-3">
              <span className="text-[11px] text-[#d9c2b5] block">
                Kelancaran Barista
              </span>
              <span className="font-display text-xl font-bold text-white tabular-nums">
                {focusedSnapshot
                  ? focusedSnapshot.barista.smoothnessPct
                  : consolidated.avgSmoothness}
                %
              </span>
              <span className="text-[11px] text-[#a3f69c] block mt-0.5 tabular-nums">
                Rata-rata{' '}
                {focusedSnapshot
                  ? focusedSnapshot.barista.avgBrewSec
                  : consolidated.avgBrewSec}{' '}
                dtk/cup
              </span>
            </div>

            <div className="rounded-2xl bg-white/5 p-3">
              <span className="text-[11px] text-[#d9c2b5] block">
                Cup Disajikan
              </span>
              <span className="font-display text-xl font-bold text-white tabular-nums">
                {(focusedSnapshot
                  ? focusedSnapshot.totalCups
                  : consolidated.totalCups
                ).toLocaleString('id-ID')}
              </span>
              <span className="text-[11px] text-[#fe8357] block mt-0.5 tabular-nums">
                {focusedSnapshot
                  ? focusedSnapshot.liveQueuePending
                  : consolidated.totalPendingQueue}{' '}
                antrean aktif
              </span>
            </div>

            <div className="rounded-2xl bg-white/5 p-3">
              <span className="text-[11px] text-[#d9c2b5] block">
                Kecepatan Kasir
              </span>
              <span className="font-display text-xl font-bold text-white tabular-nums">
                {focusedSnapshot
                  ? focusedSnapshot.cashier.avgCheckoutSec
                  : consolidated.avgCheckoutSec}{' '}
                dtk
              </span>
              <span className="text-[11px] text-[#d9c2b5] block mt-0.5 tabular-nums">
                Rata-rata struk{' '}
                {formatIDR(
                  focusedSnapshot
                    ? focusedSnapshot.avgTicket
                    : Math.round(
                        consolidated.totalRevenue /
                          Math.max(1, consolidated.totalTransactions)
                      )
                )}
              </span>
            </div>

            <div className="rounded-2xl bg-white/5 p-3">
              <span className="text-[11px] text-[#d9c2b5] block">
                Kesiapan Stok &amp; Resep
              </span>
              <span className="font-display text-xl font-bold text-white tabular-nums">
                {recipes.length} SOP
              </span>
              <span className="text-[11px] text-[#ffdbcf] block mt-0.5 tabular-nums">
                {focusedSnapshot
                  ? focusedSnapshot.expiringStockCount
                  : consolidated.totalExpiringStock}{' '}
                bahan perlu restock
              </span>
            </div>
          </div>
        </section>

        {/* Real-Time Recharts Analytics */}
        <OwnerAnalyticsCharts
          branchScope={branchScope}
          period={period}
          activeBranch={session.activeBranch}
          queueOrders={queueOrders}
          stockItems={stockItems}
        />

        {/* Profit Margin Estimator per Branch */}
        <OwnerProfitMarginSection
          branchScope={branchScope}
          period={period}
          activeBranch={session.activeBranch}
          menuItems={menuItems}
          recipes={recipes}
          queueOrders={queueOrders}
          stockItems={stockItems}
        />

        {/* VIEW A: ALL BRANCHES COMPARISON */}
        {branchScope === 'all' ? (
          <>
            <section className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h2 className="font-display text-lg font-bold text-[#110703] flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#a23e18]">
                    storefront
                  </span>
                  <span>Perbandingan Progres Barista &amp; Kasir Per Cabang</span>
                </h2>
                <span className="text-xs font-semibold text-[#7a6f68]">
                  Klik cabang untuk detail
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {snapshots.map((snap) => (
                  <article
                    key={snap.branch}
                    className="bg-white rounded-3xl p-5 border border-[#e6e2dc] shadow-sm flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-start justify-between gap-2 min-h-[54px]">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-display text-lg font-bold text-[#110703]">
                            Cabang {snap.branch}
                          </h3>
                          {snap.isCurrentActiveBranch && (
                            <span className="px-2 py-0.5 rounded-full bg-[#ffdbcf] text-[#822801] text-[10px] font-bold">
                              Aktif
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#4e4540] mt-0.5 leading-snug">
                          {snap.address}
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#a3f69c]/40 text-[#005312] font-display text-xs font-bold tabular-nums shrink-0">
                        {snap.growthPct}
                      </span>
                    </div>

                    {/* Barista Progress Bar */}
                    <div className="space-y-2.5 bg-[#fdf9f3] p-3.5 rounded-2xl border border-[#ebe8e2]">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-display font-bold text-[#2b1e16] flex items-center gap-1">
                          <span className="material-symbols-outlined text-[15px] text-[#a23e18]">
                            coffee_maker
                          </span>
                          <span>Kelancaran Barista</span>
                        </span>
                        <span className="font-display font-bold text-[#005312] tabular-nums">
                          {snap.barista.smoothnessPct}%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[#e6e2dc] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#005312]"
                          style={{ width: `${snap.barista.smoothnessPct}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-[#4e4540] tabular-nums">
                        <span>
                          Seduh: {snap.barista.avgBrewSec} dtk · {snap.totalCups}{' '}
                          cup
                        </span>
                        <span>{snap.liveQueuePending} antrean</span>
                      </div>
                    </div>

                    {/* Cashier Summary */}
                    <div className="space-y-2 bg-[#fdf9f3] p-3.5 rounded-2xl border border-[#ebe8e2]">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-display font-bold text-[#2b1e16] flex items-center gap-1">
                          <span className="material-symbols-outlined text-[15px] text-[#a23e18]">
                            point_of_sale
                          </span>
                          <span>Kinerja Kasir</span>
                        </span>
                        <span className="font-display font-bold text-[#a23e18] tabular-nums">
                          {formatIDR(snap.revenue)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-[#4e4540] tabular-nums">
                        <span>
                          {snap.transactions.toLocaleString('id-ID')} transaksi
                        </span>
                        <span>Proses {snap.cashier.avgCheckoutSec} dtk</span>
                      </div>
                      <div className="flex items-center flex-wrap gap-1.5 text-[10px] font-bold">
                        <span className="px-2 py-0.5 rounded-full bg-white border border-[#e6e2dc] text-[#2b1e16] tabular-nums">
                          QRIS {snap.cashier.paymentSplit.qrisPct}%
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-white border border-[#e6e2dc] text-[#2b1e16] tabular-nums">
                          Tunai {snap.cashier.paymentSplit.cashPct}%
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-white border border-[#e6e2dc] text-[#2b1e16] tabular-nums">
                          EDC {snap.cashier.paymentSplit.edcPct}%
                        </span>
                      </div>
                    </div>

                    {/* Shop Components Mini Health */}
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-display font-bold text-[#7a6f68] uppercase tracking-wider">
                        Komponen Kedai ({snap.overallHealthPct}%)
                      </span>
                      <div className="grid grid-cols-2 gap-1.5">
                        {snap.components.map((comp) => (
                          <div
                            key={comp.id}
                            className="px-2.5 py-2 rounded-xl bg-[#f7f3ed] flex items-center justify-between gap-1.5 min-w-0"
                          >
                            <span className="text-[10.5px] leading-tight font-medium text-[#2b1e16]">
                              {comp.category === 'Aset Operasional'
                                ? 'Aset Mesin'
                                : comp.category === 'Pengalaman Kedai'
                                ? 'Layanan Kedai'
                                : comp.category}
                            </span>
                            <span
                              className={`text-[11px] font-display font-bold shrink-0 tabular-nums ${
                                comp.status === 'Optimal'
                                  ? 'text-[#005312]'
                                  : comp.status === 'Pantau'
                                  ? 'text-[#a23e18]'
                                  : 'text-[#ba1a1a]'
                              }`}
                            >
                              {comp.scorePct}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => onChangeBranchScope(snap.branch)}
                        className="flex-1 h-10 rounded-full bg-[#2b1e16] hover:bg-[#110703] text-white font-display text-xs font-bold transition-all"
                      >
                        Halaman Khusus {snap.branch}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onSwitchBranchAndGo(snap.branch, 'owner-orders')
                        }
                        className="h-10 px-3.5 rounded-full bg-[#f1ede7] hover:bg-[#e6e2dc] text-[#2b1e16] font-display text-xs font-bold transition-all"
                      >
                        Pesanan
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </>
        ) : (
          /* VIEW B: SINGLE BRANCH DEEP REPORT */
          focusedSnapshot && (
            <>
              {/* Barista & Cashier Deep Cards */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 1. Barista Progress Report */}
                <article className="bg-white rounded-3xl p-4 sm:p-5 border border-[#e6e2dc] shadow-sm space-y-4 min-w-0">
                  <div className="flex items-start sm:items-center justify-between gap-2 flex-wrap pb-3 border-b border-[#ebe8e2]">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-10 h-10 rounded-2xl bg-[#ffdbcf] text-[#a23e18] flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[22px]">
                          coffee_maker
                        </span>
                      </div>
                      <div className="min-w-0">
                        <h2 className="font-display text-base font-bold text-[#110703]">
                          Kelancaran Progres Barista
                        </h2>
                        <p className="text-xs text-[#4e4540]">
                          {focusedSnapshot.barista.activeStaff} barista aktif ·
                          Target seduh ≤ {focusedSnapshot.barista.targetBrewSec}{' '}
                          dtk
                        </p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#a3f69c] text-[#002204] font-display text-xs font-bold tabular-nums shrink-0">
                      {focusedSnapshot.barista.smoothnessPct}% Lancar
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="p-3 rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2] text-center">
                      <span className="text-[11px] text-[#7a6f68] block">
                        Rata-rata Seduh
                      </span>
                      <span className="font-display text-base font-bold text-[#110703] tabular-nums">
                        {focusedSnapshot.barista.avgBrewSec} dtk
                      </span>
                    </div>
                    <div className="p-3 rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2] text-center">
                      <span className="text-[11px] text-[#7a6f68] block">
                        Tepat Waktu SOP
                      </span>
                      <span className="font-display text-base font-bold text-[#005312] tabular-nums">
                        {focusedSnapshot.barista.onTimeRatePct}%
                      </span>
                    </div>
                    <div className="p-3 rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2] text-center">
                      <span className="text-[11px] text-[#7a6f68] block">
                        Antrean Aktif
                      </span>
                      <span className="font-display text-base font-bold text-[#a23e18] tabular-nums">
                        {focusedSnapshot.liveQueuePending} order
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <span className="text-xs font-display font-bold text-[#4e4540] uppercase tracking-wider block">
                      Progres Per Stasiun Bar
                    </span>
                    {focusedSnapshot.barista.stations.map((st) => (
                      <div
                        key={st.station}
                        className="p-3 rounded-2xl bg-[#f7f3ed] space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <div className="font-display text-sm font-bold text-[#110703]">
                              {st.station}
                            </div>
                            <div className="text-[11px] text-[#4e4540]">
                              PIC: {st.leadBarista}
                            </div>
                          </div>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                              st.status === 'Lancar'
                                ? 'bg-[#a3f69c]/50 text-[#005312]'
                                : 'bg-[#ffdbcf] text-[#822801]'
                            }`}
                          >
                            {st.status}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs text-[#4e4540] tabular-nums pt-1">
                          <span>{st.cupsCompleted} cup selesai</span>
                          <span>Rata-rata {st.avgBrewSec} dtk</span>
                          <span className="font-bold text-[#110703]">
                            SOP {st.sopCompliancePct}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-3 rounded-2xl bg-[#ffdbcf]/40 border border-[#fe8357]/30 text-xs text-[#390c00] flex items-start gap-2">
                    <span className="material-symbols-outlined text-[18px] text-[#a23e18] shrink-0">
                      lightbulb
                    </span>
                    <p className="leading-relaxed">
                      {focusedSnapshot.barista.bottleneckNote}
                    </p>
                  </div>
                </article>

                {/* 2. Cashier Performance Report */}
                <article className="bg-white rounded-3xl p-4 sm:p-5 border border-[#e6e2dc] shadow-sm space-y-4 min-w-0">
                  <div className="flex items-start sm:items-center justify-between gap-2 flex-wrap pb-3 border-b border-[#ebe8e2]">
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <div className="w-10 h-10 rounded-2xl bg-[#ebe8e2] text-[#2b1e16] flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[22px]">
                          point_of_sale
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <h2 className="font-display text-base font-bold text-[#110703]">
                          Laporan Kinerja Kasir
                        </h2>
                        <p className="text-xs text-[#4e4540] truncate">
                          {focusedSnapshot.cashier.activeCashier}
                        </p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#a3f69c]/50 text-[#005312] font-display text-xs font-bold shrink-0">
                      {focusedSnapshot.cashier.settlementStatus}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="p-3 rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2] text-center">
                      <span className="text-[11px] text-[#7a6f68] block">
                        Transaksi
                      </span>
                      <span className="font-display text-base font-bold text-[#110703] tabular-nums">
                        {focusedSnapshot.transactions.toLocaleString('id-ID')}
                      </span>
                    </div>
                    <div className="p-3 rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2] text-center">
                      <span className="text-[11px] text-[#7a6f68] block">
                        Kecepatan Kasir
                      </span>
                      <span className="font-display text-base font-bold text-[#005312] tabular-nums">
                        {focusedSnapshot.cashier.avgCheckoutSec} dtk
                      </span>
                    </div>
                    <div className="p-3 rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2] text-center">
                      <span className="text-[11px] text-[#7a6f68] block">
                        Void / Batal
                      </span>
                      <span className="font-display text-base font-bold text-[#110703] tabular-nums">
                        {focusedSnapshot.cashier.voidCount} struk
                      </span>
                    </div>
                  </div>

                  {/* Payment Method Distribution */}
                  <div className="space-y-2.5 p-3.5 rounded-2xl bg-[#f7f3ed]">
                    <span className="text-xs font-display font-bold text-[#2b1e16] block">
                      Distribusi Metode Pembayaran
                    </span>
                    {[
                      {
                        label: 'QRIS Instan',
                        pct: focusedSnapshot.cashier.paymentSplit.qrisPct,
                        bar: 'bg-[#a23e18]',
                      },
                      {
                        label: 'Tunai / Cash',
                        pct: focusedSnapshot.cashier.paymentSplit.cashPct,
                        bar: 'bg-[#2b1e16]',
                      },
                      {
                        label: 'Kartu Debit / Kredit EDC',
                        pct: focusedSnapshot.cashier.paymentSplit.edcPct,
                        bar: 'bg-[#c9933e]',
                      },
                    ].map((pm) => (
                      <div key={pm.label} className="space-y-1">
                        <div className="flex justify-between text-xs font-medium text-[#1c1c18] tabular-nums">
                          <span>{pm.label}</span>
                          <span className="font-bold">
                            {pm.pct}% (
                            {formatIDR(
                              Math.round((focusedSnapshot.revenue * pm.pct) / 100)
                            )}
                            )
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-[#e6e2dc] overflow-hidden">
                          <div
                            className={`h-full rounded-full ${pm.bar}`}
                            style={{ width: `${pm.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Channel Distribution */}
                  <div className="space-y-2">
                    <span className="text-xs font-display font-bold text-[#4e4540] uppercase tracking-wider block">
                      Kanal Penjualan Cabang
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="p-2.5 rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2] text-center">
                        <span className="text-[11px] text-[#7a6f68] block">
                          Dine-In
                        </span>
                        <span className="font-display text-sm font-bold text-[#110703] tabular-nums">
                          {focusedSnapshot.cashier.channelSplit.dineInPct}%
                        </span>
                      </div>
                      <div className="p-2.5 rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2] text-center">
                        <span className="text-[11px] text-[#7a6f68] block">
                          Takeaway
                        </span>
                        <span className="font-display text-sm font-bold text-[#110703] tabular-nums">
                          {focusedSnapshot.cashier.channelSplit.takeawayPct}%
                        </span>
                      </div>
                      <div className="p-2.5 rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2] text-center">
                        <span className="text-[11px] text-[#7a6f68] block">
                          Delivery
                        </span>
                        <span className="font-display text-sm font-bold text-[#110703] tabular-nums">
                          {focusedSnapshot.cashier.channelSplit.deliveryPct}%
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </section>

              {/* 3. All Coffee Shop Components Growth */}
              <section className="bg-white rounded-3xl p-5 border border-[#e6e2dc] shadow-sm space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap pb-3 border-b border-[#ebe8e2]">
                  <div>
                    <h2 className="font-display text-lg font-bold text-[#110703] flex items-center gap-2">
                      <span className="material-symbols-outlined text-[#a23e18]">
                        analytics
                      </span>
                      <span>
                        Perkembangan Seluruh Komponen Kedai · Cabang{' '}
                        {focusedSnapshot.branch}
                      </span>
                    </h2>
                    <p className="text-xs text-[#4e4540] mt-0.5">
                      Ringkasan kesehatan inventaris, standar resep, kesiapan
                      mesin, dan kepuasan layanan.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onSwitchBranchAndGo(
                          focusedSnapshot.branch,
                          'owner-inventory'
                        )
                      }
                      className="px-3.5 py-2 rounded-full bg-[#f1ede7] hover:bg-[#e6e2dc] text-xs font-display font-bold text-[#2b1e16]"
                    >
                      Dasbor Bahan ({focusedSnapshot.totalStockCount})
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onSwitchBranchAndGo(
                          focusedSnapshot.branch,
                          'owner-orders'
                        )
                      }
                      className="px-3.5 py-2 rounded-full bg-[#a23e18] hover:bg-[#873212] text-xs font-display font-bold text-white"
                    >
                      Dasbor Pesanan
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {focusedSnapshot.components.map((comp) => (
                    <div
                      key={comp.id}
                      className="p-4 rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2] space-y-2.5 min-w-0"
                    >
                      <div className="flex items-start justify-between gap-2 flex-wrap">
                        <div className="min-w-0 flex-1">
                          <span className="text-[10px] font-display font-bold uppercase tracking-wider text-[#7a6f68]">
                            {comp.category}
                          </span>
                          <h3 className="font-display text-sm font-bold text-[#110703]">
                            {comp.name}
                          </h3>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="px-2 py-0.5 rounded-full bg-white border border-[#e6e2dc] text-[11px] font-bold text-[#005312] tabular-nums">
                            {comp.growthDelta}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                              comp.status === 'Optimal'
                                ? 'bg-[#a3f69c]/50 text-[#005312]'
                                : comp.status === 'Pantau'
                                ? 'bg-[#ffdbcf] text-[#822801]'
                                : 'bg-[#ffdad6] text-[#93000a]'
                            }`}
                          >
                            {comp.status}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2.5 rounded-full bg-[#e6e2dc] overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              comp.status === 'Optimal'
                                ? 'bg-[#005312]'
                                : 'bg-[#a23e18]'
                            }`}
                            style={{ width: `${comp.scorePct}%` }}
                          />
                        </div>
                        <span className="font-display text-sm font-bold text-[#110703] tabular-nums">
                          {comp.scorePct}%
                        </span>
                      </div>

                      <p className="text-xs text-[#4e4540] leading-relaxed">
                        {comp.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )
        )}

        {/* Consolidated Components Matrix when viewing All Branches */}
        {branchScope === 'all' && (
          <section className="bg-white rounded-3xl p-5 border border-[#e6e2dc] shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap pb-3 border-b border-[#ebe8e2]">
              <div>
                <h2 className="font-display text-lg font-bold text-[#110703] flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#a23e18]">
                    hub
                  </span>
                  <span>Perkembangan Komponen Jaringan Kedai</span>
                </h2>
                <p className="text-xs text-[#4e4540] mt-0.5">
                  Ringkasan kesiapan bahan baku, standar resep SOP, mesin bar,
                  dan kanal layanan di Malang, Batu, dan Surabaya.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('recipe-list')}
                className="px-4 py-2 rounded-full bg-[#f1ede7] hover:bg-[#e6e2dc] text-xs font-display font-bold text-[#2b1e16]"
              >
                Kelola {recipes.length} Resep SOP
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {snapshots.map((snap) => (
                <div
                  key={snap.branch}
                  className="rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2] p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold text-[#110703]">
                      Komponen · {snap.branch}
                    </span>
                    <span className="text-xs font-display font-bold text-[#a23e18] tabular-nums">
                      {snap.overallHealthPct}%
                    </span>
                  </div>
                  <div className="space-y-2">
                    {snap.components.map((comp) => (
                      <div key={comp.id} className="space-y-1">
                        <div className="flex justify-between text-[11px] font-medium text-[#4e4540]">
                          <span className="truncate pr-2">{comp.name}</span>
                          <span className="font-bold text-[#110703] shrink-0 tabular-nums">
                            {comp.scorePct}% ({comp.growthDelta})
                          </span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[#e6e2dc] overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              comp.status === 'Optimal'
                                ? 'bg-[#005312]'
                                : 'bg-[#a23e18]'
                            }`}
                            style={{ width: `${comp.scorePct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Executive Summary Export Modal */}
      {exportModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#110703]/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setExportModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-[#e6e2dc] space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-[#ffdbcf] text-[#a23e18] flex items-center justify-center">
                  <span className="material-symbols-outlined text-[22px]">
                    fact_check
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#110703]">
                    Ringkasan Laporan Owner
                  </h3>
                  <p className="text-xs text-[#4e4540]">{periodMeta.label}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setExportModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#f1ede7] text-[#4e4540] flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[18px]">
                  close
                </span>
              </button>
            </div>

            <div className="rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2] p-4 space-y-2 text-xs text-[#2b1e16]">
              <div className="flex justify-between font-bold text-sm pb-2 border-b border-[#ebe8e2]">
                <span>Total Omzet 3 Cabang</span>
                <span className="text-[#a23e18] tabular-nums">
                  {formatIDR(consolidated.totalRevenue)}
                </span>
              </div>
              {snapshots.map((s) => (
                <div
                  key={s.branch}
                  className="flex justify-between items-center py-1 tabular-nums"
                >
                  <span>
                    <strong>{s.branch}</strong> · Barista{' '}
                    {s.barista.smoothnessPct}% ·{' '}
                    {s.transactions.toLocaleString('id-ID')} trx
                  </span>
                  <span className="font-bold">{formatIDR(s.revenue)}</span>
                </div>
              ))}
              <div className="pt-2 border-t border-[#ebe8e2] text-[11px] text-[#4e4540]">
                Total Cup:{' '}
                <strong>
                  {consolidated.totalCups.toLocaleString('id-ID')}
                </strong>{' '}
                • Rata-rata Seduh: <strong>{consolidated.avgBrewSec} dtk</strong>{' '}
                • Kesehatan Komponen: <strong>{consolidated.avgHealth}%</strong>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setExportModalOpen(false)}
              className="w-full h-11 rounded-full bg-[#2b1e16] text-white font-display text-sm font-bold"
            >
              Tutup Ringkasan
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
