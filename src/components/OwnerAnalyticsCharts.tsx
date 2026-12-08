import React, { useMemo } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BranchName, QueueOrder, StockItem } from '../types';
import { ReportPeriod } from '../data/ownerReportData';
import {
  buildDailyOrderTrend,
  buildIngredientUsageByBranch,
} from '../data/ownerChartsData';

interface OwnerAnalyticsChartsProps {
  branchScope: 'all' | BranchName;
  period: ReportPeriod;
  activeBranch: BranchName;
  queueOrders: QueueOrder[];
  stockItems: StockItem[];
}

const BRANCH_COLORS: Record<BranchName, string> = {
  Malang: '#a23e18',
  Batu: '#005312',
  Surabaya: '#2b1e16',
};

export const OwnerAnalyticsCharts: React.FC<OwnerAnalyticsChartsProps> = ({
  branchScope,
  period,
  activeBranch,
  queueOrders,
  stockItems,
}) => {
  const orderTrendData = useMemo(
    () => buildDailyOrderTrend(period, activeBranch, queueOrders),
    [period, activeBranch, queueOrders]
  );

  const ingredientUsageData = useMemo(
    () => buildIngredientUsageByBranch(activeBranch, queueOrders, stockItems),
    [activeBranch, queueOrders, stockItems]
  );

  const singleBranchUsageData = useMemo(() => {
    if (branchScope === 'all') return [];
    return ingredientUsageData.map((row) => {
      const usedPct = row[branchScope];
      const detail =
        branchScope === 'Malang'
          ? row.malangDetail
          : branchScope === 'Batu'
          ? row.batuDetail
          : row.surabayaDetail;
      return {
        bahan: row.bahan,
        terpakaiPct: usedPct,
        sisaPct: Math.max(0, 100 - usedPct),
        detail,
      };
    });
  }, [branchScope, ingredientUsageData]);

  const trendSubtitle =
    period === 'week'
      ? 'Volume pesanan 7 hari terakhir'
      : period === 'month'
      ? 'Volume pesanan mingguan (30 hari)'
      : 'Pergerakan pesanan harian per jam (shift aktif)';

  return (
    <section
      aria-label="Visualisasi Tren Pesanan dan Penggunaan Bahan Baku"
      className="grid grid-cols-1 lg:grid-cols-2 gap-4"
    >
      {/* Chart 1: Tren Pesanan Harian */}
      <article className="bg-white rounded-3xl p-4 sm:p-5 border border-[#e6e2dc] shadow-sm space-y-3 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-base font-bold text-[#110703] flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-[#a23e18] shrink-0">
                show_chart
              </span>
              <span className="truncate">
                Tren Pesanan Harian{' '}
                {branchScope === 'all' ? 'Per Cabang' : `· ${branchScope}`}
              </span>
            </h2>
            <p className="text-xs text-[#4e4540] mt-0.5 truncate">
              {trendSubtitle}
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#ffdbcf]/60 text-[#822801] font-display text-[11px] font-bold shrink-0">
            Real-Time Shift
          </span>
        </div>

        <div className="w-full h-[250px] sm:h-[265px] min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={orderTrendData}
              margin={{ top: 8, right: 10, left: -18, bottom: 0 }}
            >
              <defs>
                <linearGradient id="gradMalang" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a23e18" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="#a23e18" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="gradBatu" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#005312" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#005312" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="gradSurabaya" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2b1e16" stopOpacity={0.24} />
                  <stop offset="95%" stopColor="#2b1e16" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#ebe8e2"
                vertical={false}
              />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 11, fill: '#4e4540' }}
                axisLine={{ stroke: '#e6e2dc' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#4e4540' }}
                axisLine={false}
                tickLine={false}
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
                  `${Number(value).toLocaleString('id-ID')} pesanan`,
                  String(name),
                ]}
              />
              <Legend
                wrapperStyle={{ fontSize: '11px', paddingTop: '6px' }}
                iconType="circle"
              />
              {branchScope === 'all' ? (
                <>
                  <Area
                    type="monotone"
                    dataKey="Surabaya"
                    name="Surabaya"
                    stroke={BRANCH_COLORS.Surabaya}
                    strokeWidth={2.4}
                    fill="url(#gradSurabaya)"
                    activeDot={{ r: 5 }}
                  />
                  <Area
                    type="monotone"
                    dataKey="Malang"
                    name="Malang"
                    stroke={BRANCH_COLORS.Malang}
                    strokeWidth={2.4}
                    fill="url(#gradMalang)"
                    activeDot={{ r: 5 }}
                  />
                  <Area
                    type="monotone"
                    dataKey="Batu"
                    name="Batu"
                    stroke={BRANCH_COLORS.Batu}
                    strokeWidth={2.4}
                    fill="url(#gradBatu)"
                    activeDot={{ r: 5 }}
                  />
                </>
              ) : (
                <Area
                  type="monotone"
                  dataKey={branchScope}
                  name={`Cabang ${branchScope}`}
                  stroke={BRANCH_COLORS[branchScope]}
                  strokeWidth={2.6}
                  fill={
                    branchScope === 'Malang'
                      ? 'url(#gradMalang)'
                      : branchScope === 'Batu'
                      ? 'url(#gradBatu)'
                      : 'url(#gradSurabaya)'
                  }
                  activeDot={{ r: 6 }}
                />
              )}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </article>

      {/* Chart 2: Tingkat Penggunaan Bahan Baku */}
      <article className="bg-white rounded-3xl p-4 sm:p-5 border border-[#e6e2dc] shadow-sm space-y-3 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-base font-bold text-[#110703] flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-[#a23e18] shrink-0">
                bar_chart
              </span>
              <span className="truncate">
                Penggunaan Bahan Baku{' '}
                {branchScope === 'all' ? 'Per Cabang' : `· ${branchScope}`}
              </span>
            </h2>
            <p className="text-xs text-[#4e4540] mt-0.5 truncate">
              Pemakaian bahan harian dari stok &amp; racikan aktif
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#a3f69c]/50 text-[#005312] font-display text-[11px] font-bold shrink-0">
            % Terpakai
          </span>
        </div>

        <div className="w-full h-[250px] sm:h-[265px] min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            {branchScope === 'all' ? (
              <BarChart
                data={ingredientUsageData}
                margin={{ top: 8, right: 10, left: -18, bottom: 0 }}
                barGap={4}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#ebe8e2"
                  vertical={false}
                />
                <XAxis
                  dataKey="bahan"
                  tick={{ fontSize: 11, fill: '#4e4540' }}
                  axisLine={{ stroke: '#e6e2dc' }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tickFormatter={(v) => `${v}%`}
                  tick={{ fontSize: 11, fill: '#4e4540' }}
                  axisLine={false}
                  tickLine={false}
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
                    `${value}% terpakai`,
                    String(name),
                  ]}
                />
                <Legend
                  wrapperStyle={{ fontSize: '11px', paddingTop: '6px' }}
                  iconType="circle"
                />
                <Bar
                  dataKey="Malang"
                  name="Malang"
                  fill={BRANCH_COLORS.Malang}
                  radius={[6, 6, 0, 0]}
                  maxBarSize={18}
                />
                <Bar
                  dataKey="Batu"
                  name="Batu"
                  fill={BRANCH_COLORS.Batu}
                  radius={[6, 6, 0, 0]}
                  maxBarSize={18}
                />
                <Bar
                  dataKey="Surabaya"
                  name="Surabaya"
                  fill={BRANCH_COLORS.Surabaya}
                  radius={[6, 6, 0, 0]}
                  maxBarSize={18}
                />
              </BarChart>
            ) : (
              <BarChart
                data={singleBranchUsageData}
                margin={{ top: 8, right: 10, left: -18, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#ebe8e2"
                  vertical={false}
                />
                <XAxis
                  dataKey="bahan"
                  tick={{ fontSize: 11, fill: '#4e4540' }}
                  axisLine={{ stroke: '#e6e2dc' }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tickFormatter={(v) => `${v}%`}
                  tick={{ fontSize: 11, fill: '#4e4540' }}
                  axisLine={false}
                  tickLine={false}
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
                  formatter={(value: unknown) => [
                    `${value}% terpakai`,
                    `Cabang ${branchScope}`,
                  ]}
                />
                <Bar
                  dataKey="terpakaiPct"
                  name={`Pemakaian (${branchScope})`}
                  radius={[8, 8, 0, 0]}
                  maxBarSize={36}
                >
                  {singleBranchUsageData.map((entry) => (
                    <Cell
                      key={entry.bahan}
                      fill={entry.terpakaiPct >= 80 ? '#a23e18' : '#005312'}
                    />
                  ))}
                </Bar>
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </article>
    </section>
  );
};
