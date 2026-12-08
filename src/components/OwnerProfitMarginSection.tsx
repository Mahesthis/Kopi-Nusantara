import React, { useEffect, useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  BranchName,
  MenuItem,
  QueueOrder,
  Recipe,
  StockItem,
} from '../types';
import { formatIDR } from '../data/initialData';
import { ReportPeriod } from '../data/ownerReportData';
import {
  BranchMarginReport,
  buildBranchMarginReport,
} from '../data/ownerMarginData';

interface OwnerProfitMarginSectionProps {
  branchScope: 'all' | BranchName;
  period: ReportPeriod;
  activeBranch: BranchName;
  menuItems: MenuItem[];
  recipes: Recipe[];
  queueOrders: QueueOrder[];
  stockItems: StockItem[];
  onReportsChange?: (reports: BranchMarginReport[]) => void;
}

const BRANCHES: BranchName[] = ['Malang', 'Batu', 'Surabaya'];

export const OwnerProfitMarginSection: React.FC<
  OwnerProfitMarginSectionProps
> = ({
  branchScope,
  period,
  activeBranch,
  menuItems,
  recipes,
  queueOrders,
  stockItems,
  onReportsChange,
}) => {
  const [priceAdjustmentPct, setPriceAdjustmentPct] = useState<number>(0);
  const [ingredientUsageFactorPct, setIngredientUsageFactorPct] =
    useState<number>(100);
  const [menuPriceOverrides, setMenuPriceOverrides] = useState<
    Record<string, number>
  >({});
  const [detailBranch, setDetailBranch] = useState<BranchName>('Malang');
  const [expandedMenuId, setExpandedMenuId] = useState<string>(
    menuItems[0]?.id || 'kopi-susu'
  );

  const effectiveDetailBranch: BranchName =
    branchScope === 'all' ? detailBranch : branchScope;

  const branchReports = useMemo(
    () =>
      BRANCHES.map((branch) =>
        buildBranchMarginReport(
          branch,
          period,
          activeBranch,
          menuItems,
          recipes,
          queueOrders,
          stockItems,
          {
            priceAdjustmentPct,
            ingredientUsageFactorPct,
            menuPriceOverrides,
          }
        )
      ),
    [
      period,
      activeBranch,
      menuItems,
      recipes,
      queueOrders,
      stockItems,
      priceAdjustmentPct,
      ingredientUsageFactorPct,
      menuPriceOverrides,
    ]
  );

  useEffect(() => {
    if (onReportsChange) {
      onReportsChange(branchReports);
    }
  }, [branchReports, onReportsChange]);

  const consolidatedMargin = useMemo(() => {
    const totalRevenue = branchReports.reduce((s, r) => s + r.totalRevenue, 0);
    const totalIngredientCost = branchReports.reduce(
      (s, r) => s + r.totalIngredientCost,
      0
    );
    const estimatedGrossProfit = totalRevenue - totalIngredientCost;
    const grossMarginPct =
      totalRevenue > 0
        ? Number(((estimatedGrossProfit / totalRevenue) * 100).toFixed(1))
        : 0;
    return {
      totalRevenue,
      totalIngredientCost,
      estimatedGrossProfit,
      grossMarginPct,
    };
  }, [branchReports]);

  const focusedReport = useMemo(
    () =>
      branchReports.find((r) => r.branch === effectiveDetailBranch) ||
      branchReports[0],
    [branchReports, effectiveDetailBranch]
  );

  const branchChartData = useMemo(
    () =>
      branchReports.map((r) => ({
        cabang: r.branch,
        labaKotor: Math.round(r.estimatedGrossProfit / 1000),
        biayaBahan: Math.round(r.totalIngredientCost / 1000),
        marginPct: r.grossMarginPct,
      })),
    [branchReports]
  );

  const hasSimulationChanges =
    priceAdjustmentPct !== 0 ||
    ingredientUsageFactorPct !== 100 ||
    Object.keys(menuPriceOverrides).length > 0;

  const handleResetSimulation = () => {
    setPriceAdjustmentPct(0);
    setIngredientUsageFactorPct(100);
    setMenuPriceOverrides({});
  };

  const handleAdjustMenuPrice = (
    menuId: string,
    catalogPrice: number,
    delta: number
  ) => {
    setMenuPriceOverrides((prev) => {
      const current = prev[menuId] ?? catalogPrice;
      const next = Math.max(5000, current + delta);
      if (next === catalogPrice) {
        const copy = { ...prev };
        delete copy[menuId];
        return copy;
      }
      return { ...prev, [menuId]: next };
    });
  };

  return (
    <section
      aria-label="Kalkulator Estimasi Margin Keuntungan Per Cabang"
      className="bg-white rounded-3xl p-4 sm:p-5 border border-[#e6e2dc] shadow-sm space-y-5 min-w-0"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#ebe8e2]">
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-base sm:text-lg font-bold text-[#110703] flex items-center gap-2">
            <span className="material-symbols-outlined text-[22px] text-[#a23e18] shrink-0">
              calculate
            </span>
            <span>Estimasi Margin Keuntungan Per Cabang</span>
          </h2>
          <p className="text-xs text-[#4e4540] mt-0.5">
            Kalkulasi real-time berdasarkan harga jual menu katalog &amp;
            rata-rata penggunaan bahan baku tiap cabang
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          {hasSimulationChanges && (
            <button
              type="button"
              onClick={handleResetSimulation}
              className="px-3 py-1.5 rounded-full bg-[#f1ede7] hover:bg-[#e6e2dc] text-[#2b1e16] font-display text-[11px] font-bold flex items-center gap-1 transition-all"
            >
              <span className="material-symbols-outlined text-[14px]">
                restart_alt
              </span>
              <span>Reset Simulasi</span>
            </button>
          )}
          <span className="px-3 py-1.5 rounded-full bg-[#a3f69c]/50 text-[#005312] font-display text-xs font-bold tabular-nums">
            Margin{' '}
            {branchScope === 'all'
              ? consolidatedMargin.grossMarginPct
              : focusedReport.grossMarginPct}
            %
          </span>
        </div>
      </div>

      {/* Interactive Simulation Levers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 bg-[#fdf9f3] p-3.5 sm:p-4 rounded-2xl border border-[#ebe8e2]">
        <div className="space-y-2 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="sim-price-slider"
              className="text-xs font-display font-bold text-[#2b1e16] flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px] text-[#a23e18]">
                sell
              </span>
              <span>Simulasi Harga Jual Menu</span>
            </label>
            <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#e6e2dc] text-[11px] font-display font-bold text-[#a23e18] tabular-nums shrink-0">
              {priceAdjustmentPct > 0
                ? `+${priceAdjustmentPct}%`
                : `${priceAdjustmentPct}%`}{' '}
              {priceAdjustmentPct === 0 ? '(Katalog)' : ''}
            </span>
          </div>
          <input
            id="sim-price-slider"
            type="range"
            min={-10}
            max={20}
            step={1}
            value={priceAdjustmentPct}
            onChange={(e) => setPriceAdjustmentPct(Number(e.target.value))}
            className="w-full accent-[#a23e18] cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-[#7a6f68] tabular-nums">
            <span>Diskon -10%</span>
            <span>Standar 0%</span>
            <span>Naik +20%</span>
          </div>
        </div>

        <div className="space-y-2 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="sim-usage-slider"
              className="text-xs font-display font-bold text-[#2b1e16] flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px] text-[#005312]">
                science
              </span>
              <span>Rata-rata Penggunaan Bahan Baku</span>
            </label>
            <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#e6e2dc] text-[11px] font-display font-bold text-[#005312] tabular-nums shrink-0">
              {ingredientUsageFactorPct}%{' '}
              {ingredientUsageFactorPct === 100 ? '(Takaran SOP)' : ''}
            </span>
          </div>
          <input
            id="sim-usage-slider"
            type="range"
            min={85}
            max={120}
            step={1}
            value={ingredientUsageFactorPct}
            onChange={(e) =>
              setIngredientUsageFactorPct(Number(e.target.value))
            }
            className="w-full accent-[#005312] cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-[#7a6f68] tabular-nums">
            <span>Hemat 85%</span>
            <span>SOP 100%</span>
            <span>Boros 120%</span>
          </div>
        </div>
      </div>

      {/* Per-Branch Margin Summary Cards */}
      {branchScope === 'all' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {branchReports.map((report) => {
            const cogsPct = Number((100 - report.grossMarginPct).toFixed(1));
            const isSelectedDetail = detailBranch === report.branch;
            return (
              <article
                key={report.branch}
                className={`rounded-2xl p-4 border transition-all space-y-3 min-w-0 ${
                  isSelectedDetail
                    ? 'bg-[#fdf9f3] border-[#a23e18]/50 shadow-sm'
                    : 'bg-[#fdf9f3]/70 border-[#ebe8e2]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold text-[#110703]">
                      Cabang {report.branch}
                    </h3>
                    <span className="text-[11px] text-[#7a6f68] tabular-nums">
                      Pakai bahan rata-rata {report.avgIngredientUsagePct}%
                    </span>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full font-display text-xs font-bold tabular-nums shrink-0 ${
                      report.grossMarginPct >= 58
                        ? 'bg-[#a3f69c]/50 text-[#005312]'
                        : 'bg-[#ffdbcf] text-[#822801]'
                    }`}
                  >
                    {report.grossMarginPct}% Margin
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-display font-bold uppercase tracking-wider text-[#7a6f68] block">
                    Estimasi Laba Kotor
                  </span>
                  <div className="font-display text-xl font-bold text-[#005312] tabular-nums">
                    {formatIDR(report.estimatedGrossProfit)}
                  </div>
                </div>

                {/* Margin vs COGS bar */}
                <div className="space-y-1">
                  <div className="w-full h-2.5 rounded-full bg-[#e6e2dc] overflow-hidden flex">
                    <div
                      className="h-full bg-[#005312]"
                      style={{ width: `${report.grossMarginPct}%` }}
                      title={`Margin ${report.grossMarginPct}%`}
                    />
                    <div
                      className="h-full bg-[#a23e18]"
                      style={{ width: `${cogsPct}%` }}
                      title={`Modal Bahan ${cogsPct}%`}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] font-medium text-[#4e4540] tabular-nums">
                    <span>Laba {report.grossMarginPct}%</span>
                    <span>HPP Bahan {cogsPct}%</span>
                  </div>
                </div>

                <div className="space-y-1 pt-1 border-t border-[#ebe8e2] text-xs tabular-nums">
                  <div className="flex justify-between text-[#4e4540]">
                    <span>Omzet ({report.totalCupsSold} cup)</span>
                    <span className="font-semibold text-[#110703]">
                      {formatIDR(report.totalRevenue)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#4e4540]">
                    <span>Estimasi Biaya Bahan</span>
                    <span className="font-semibold text-[#a23e18]">
                      -{formatIDR(report.totalIngredientCost)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#4e4540]">
                    <span>Rata-rata Jual / HPP</span>
                    <span className="font-semibold text-[#110703]">
                      {formatIDR(report.avgSellingPrice)} /{' '}
                      {formatIDR(report.avgCostPerCup)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setDetailBranch(report.branch)}
                  className={`w-full h-8 rounded-full font-display text-[11px] font-bold transition-all ${
                    isSelectedDetail
                      ? 'bg-[#2b1e16] text-white'
                      : 'bg-white border border-[#e6e2dc] text-[#2b1e16] hover:bg-[#f1ede7]'
                  }`}
                >
                  {isSelectedDetail
                    ? `Menampilkan Rincian ${report.branch}`
                    : `Lihat Rincian Menu ${report.branch}`}
                </button>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2]">
            <span className="text-[11px] text-[#7a6f68] block">
              Estimasi Laba Kotor
            </span>
            <span className="font-display text-lg font-bold text-[#005312] tabular-nums">
              {formatIDR(focusedReport.estimatedGrossProfit)}
            </span>
            <span className="text-[11px] text-[#4e4540] block mt-0.5 tabular-nums">
              Margin {focusedReport.grossMarginPct}%
            </span>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2]">
            <span className="text-[11px] text-[#7a6f68] block">
              Total Biaya Bahan Baku
            </span>
            <span className="font-display text-lg font-bold text-[#a23e18] tabular-nums">
              {formatIDR(focusedReport.totalIngredientCost)}
            </span>
            <span className="text-[11px] text-[#4e4540] block mt-0.5 tabular-nums">
              Pakai stok {focusedReport.avgIngredientUsagePct}%
            </span>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2]">
            <span className="text-[11px] text-[#7a6f68] block">
              Rata-rata Harga / Cup
            </span>
            <span className="font-display text-lg font-bold text-[#110703] tabular-nums">
              {formatIDR(focusedReport.avgSellingPrice)}
            </span>
            <span className="text-[11px] text-[#4e4540] block mt-0.5 tabular-nums">
              {focusedReport.totalCupsSold} cup terjual
            </span>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2]">
            <span className="text-[11px] text-[#7a6f68] block">
              Rata-rata Profit / Cup
            </span>
            <span className="font-display text-lg font-bold text-[#005312] tabular-nums">
              {formatIDR(focusedReport.avgProfitPerCup)}
            </span>
            <span className="text-[11px] text-[#4e4540] block mt-0.5 tabular-nums">
              HPP {formatIDR(focusedReport.avgCostPerCup)}/cup
            </span>
          </div>
        </div>
      )}

      {/* Comparison Chart + Per-Menu Margin Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-1">
        {/* Left: Recharts Profit vs COGS Comparison */}
        <div className="lg:col-span-5 rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2] p-4 flex flex-col justify-between space-y-3 min-w-0">
          <div>
            <h3 className="font-display text-sm font-bold text-[#110703]">
              Perbandingan Laba Kotor vs Biaya Bahan
            </h3>
            <p className="text-[11px] text-[#4e4540]">
              Dalam ribuan Rupiah (Rp rb) per cabang
            </p>
          </div>

          <div className="w-full h-[220px] min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={branchChartData}
                margin={{ top: 8, right: 8, left: -14, bottom: 0 }}
                barGap={6}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#e6e2dc"
                  vertical={false}
                />
                <XAxis
                  dataKey="cabang"
                  tick={{ fontSize: 11, fill: '#4e4540' }}
                  axisLine={{ stroke: '#e6e2dc' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: '#4e4540' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${v}rb`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#2b1e16',
                    borderColor: '#110703',
                    borderRadius: '14px',
                    color: '#fdf9f3',
                    fontSize: '12px',
                  }}
                  itemStyle={{ color: '#fdf9f3' }}
                  labelStyle={{ color: '#fe8357', fontWeight: 700 }}
                  formatter={(value: unknown, name: unknown) => [
                    formatIDR(Number(value) * 1000),
                    String(name),
                  ]}
                />
                <Legend
                  wrapperStyle={{ fontSize: '11px', paddingTop: '4px' }}
                  iconType="circle"
                />
                <Bar
                  dataKey="labaKotor"
                  name="Laba Kotor"
                  fill="#005312"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={28}
                />
                <Bar
                  dataKey="biayaBahan"
                  name="Biaya Bahan"
                  fill="#a23e18"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={28}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-xl bg-white border border-[#ebe8e2] p-3 text-[11px] text-[#4e4540] flex items-center justify-between gap-2">
            <span>Menu Margin Tertinggi ({focusedReport.branch}):</span>
            <span className="font-display font-bold text-[#005312] text-right">
              {focusedReport.topMarginMenu.name} (
              {focusedReport.topMarginMenu.marginPct}%)
            </span>
          </div>
        </div>

        {/* Right: Menu Price vs Ingredient Cost Breakdown */}
        <div className="lg:col-span-7 rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2] p-4 space-y-3 min-w-0">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <h3 className="font-display text-sm font-bold text-[#110703]">
                Rincian Margin Menu · Cabang {focusedReport.branch}
              </h3>
              <p className="text-[11px] text-[#4e4540]">
                Klik menu untuk melihat rincian penggunaan bahan baku per cup,
                atau ubah harga jual simulasi
              </p>
            </div>
            {branchScope === 'all' && (
              <div className="inline-flex p-0.5 rounded-full bg-[#ebe8e2]">
                {BRANCHES.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setDetailBranch(b)}
                    className={`px-2.5 py-1 rounded-full font-display text-[11px] font-bold transition-all ${
                      effectiveDetailBranch === b
                        ? 'bg-[#2b1e16] text-white'
                        : 'text-[#4e4540] hover:text-[#110703]'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-2 max-h-[340px] overflow-y-auto pr-0.5">
            {focusedReport.menuBreakdown.map((item) => {
              const isExpanded = expandedMenuId === item.menuItemId;
              const isOverridden =
                menuPriceOverrides[item.menuItemId] !== undefined;
              return (
                <div
                  key={item.menuItemId}
                  className="rounded-2xl bg-white border border-[#ebe8e2] p-3 transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedMenuId(isExpanded ? '' : item.menuItemId)
                      }
                      className="text-left min-w-0 flex-1 flex items-start gap-2"
                    >
                      <span className="material-symbols-outlined text-[18px] text-[#a23e18] shrink-0 mt-0.5">
                        {isExpanded ? 'expand_less' : 'expand_more'}
                      </span>
                      <div className="min-w-0">
                        <div className="font-display text-xs sm:text-sm font-bold text-[#110703] truncate">
                          {item.name}
                        </div>
                        <div className="text-[11px] text-[#4e4540] tabular-nums">
                          {item.estimatedCupsSold} cup · HPP{' '}
                          {formatIDR(item.totalCogsPerCup)} · Laba{' '}
                          <strong className="text-[#005312]">
                            {formatIDR(item.grossProfitPerCup)}/cup
                          </strong>
                        </div>
                      </div>
                    </button>

                    <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0 pl-6 sm:pl-0">
                      {/* Quick Price Stepper */}
                      <div className="inline-flex items-center gap-1 rounded-full bg-[#fdf9f3] border border-[#e6e2dc] px-1.5 py-0.5">
                        <button
                          type="button"
                          aria-label={`Turunkan harga ${item.name}`}
                          onClick={() =>
                            handleAdjustMenuPrice(
                              item.menuItemId,
                              item.catalogPrice,
                              -1000
                            )
                          }
                          className="w-5 h-5 rounded-full bg-[#ebe8e2] hover:bg-[#e6e2dc] text-[#2b1e16] text-xs font-bold flex items-center justify-center"
                        >
                          -
                        </button>
                        <span
                          className={`px-1 font-display text-[11px] font-bold tabular-nums ${
                            isOverridden ? 'text-[#a23e18]' : 'text-[#110703]'
                          }`}
                        >
                          {formatIDR(item.effectivePrice)}
                        </span>
                        <button
                          type="button"
                          aria-label={`Naikkan harga ${item.name}`}
                          onClick={() =>
                            handleAdjustMenuPrice(
                              item.menuItemId,
                              item.catalogPrice,
                              1000
                            )
                          }
                          className="w-5 h-5 rounded-full bg-[#ebe8e2] hover:bg-[#e6e2dc] text-[#2b1e16] text-xs font-bold flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>

                      <span
                        className={`px-2.5 py-1 rounded-full font-display text-[11px] font-bold tabular-nums ${
                          item.marginPct >= 60
                            ? 'bg-[#a3f69c]/50 text-[#005312]'
                            : item.marginPct >= 48
                            ? 'bg-[#f1ede7] text-[#2b1e16]'
                            : 'bg-[#ffdbcf] text-[#822801]'
                        }`}
                      >
                        {item.marginPct}%
                      </span>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="mt-2.5 pt-2.5 border-t border-[#ebe8e2] space-y-1.5 text-[11px]">
                      <div className="font-display font-bold text-[#7a6f68] uppercase tracking-wider text-[10px]">
                        Rincian Penggunaan Bahan Baku / Cup (Faktor{' '}
                        {(focusedReport.usageEfficiencyFactor * 100).toFixed(0)}
                        %)
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {item.ingredientBreakdown.map((ing) => (
                          <div
                            key={ing.name}
                            className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-[#fdf9f3] text-[#2b1e16] tabular-nums"
                          >
                            <span className="truncate pr-2">
                              {ing.name} ({ing.amount} {ing.unit})
                            </span>
                            <span className="font-semibold shrink-0">
                              {formatIDR(ing.subtotalCost)}
                            </span>
                          </div>
                        ))}
                        <div className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-[#fdf9f3] text-[#2b1e16] tabular-nums">
                          <span className="truncate pr-2">
                            Cup, Lid &amp; Kemasan ({focusedReport.branch})
                          </span>
                          <span className="font-semibold shrink-0">
                            {formatIDR(item.packagingCost)}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-1 text-[#4e4540] tabular-nums">
                        <span>
                          Total Kontribusi Profit ({item.estimatedCupsSold}{' '}
                          porsi)
                        </span>
                        <span className="font-display font-bold text-[#005312]">
                          {formatIDR(item.estimatedTotalProfit)}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
