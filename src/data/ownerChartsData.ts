import { BranchName, QueueOrder, StockItem } from '../types';
import { ReportPeriod } from './ownerReportData';

export interface DailyOrderTrendPoint {
  label: string;
  Malang: number;
  Batu: number;
  Surabaya: number;
  Total: number;
  target: number;
}

export interface IngredientUsagePoint {
  bahan: string;
  Malang: number;
  Batu: number;
  Surabaya: number;
  malangDetail: string;
  batuDetail: string;
  surabayaDetail: string;
}

const HOURLY_SLOTS = [
  { label: '08:00', m: 10, b: 8, s: 14 },
  { label: '10:00', m: 16, b: 13, s: 24 },
  { label: '12:00', m: 24, b: 17, s: 38 },
  { label: '14:00', m: 21, b: 16, s: 33 },
  { label: '16:00', m: 19, b: 15, s: 27 },
  { label: '18:00', m: 14, b: 12, s: 18 },
  { label: '20:00', m: 8, b: 8, s: 10 },
];

const WEEKLY_SLOTS = [
  { label: 'Sen', m: 94, b: 72, s: 138 },
  { label: 'Sel', m: 98, b: 76, s: 144 },
  { label: 'Rab', m: 106, b: 81, s: 152 },
  { label: 'Kam', m: 102, b: 84, s: 149 },
  { label: 'Jum', m: 118, b: 92, s: 169 },
  { label: 'Sab', m: 126, b: 108, s: 176 },
  { label: 'Min', m: 112, b: 89, s: 164 },
];

const MONTHLY_SLOTS = [
  { label: 'Mgg 1', m: 680, b: 530, s: 980 },
  { label: 'Mgg 2', m: 715, b: 565, s: 1030 },
  { label: 'Mgg 3', m: 742, b: 590, s: 1085 },
  { label: 'Mgg 4', m: 768, b: 620, s: 1125 },
];

export function buildDailyOrderTrend(
  period: ReportPeriod,
  activeBranch: BranchName,
  queueOrders: QueueOrder[]
): DailyOrderTrendPoint[] {
  const extraLiveOrders = Math.max(0, queueOrders.length - 4);
  const doneBonus = Math.max(
    0,
    queueOrders.filter((o) => o.status === 'done').length - 1
  );
  const liveDelta = extraLiveOrders + doneBonus;

  const baseSlots =
    period === 'week'
      ? WEEKLY_SLOTS
      : period === 'month'
      ? MONTHLY_SLOTS
      : HOURLY_SLOTS;

  return baseSlots.map((slot, index) => {
    const isLatestSlot = index === baseSlots.length - 1;
    const malangVal =
      slot.m + (isLatestSlot && activeBranch === 'Malang' ? liveDelta : 0);
    const batuVal =
      slot.b + (isLatestSlot && activeBranch === 'Batu' ? liveDelta : 0);
    const surabayaVal =
      slot.s + (isLatestSlot && activeBranch === 'Surabaya' ? liveDelta : 0);
    const total = malangVal + batuVal + surabayaVal;

    const target =
      period === 'month' ? 2350 : period === 'week' ? 340 : 52;

    return {
      label: slot.label,
      Malang: malangVal,
      Batu: batuVal,
      Surabaya: surabayaVal,
      Total: total,
      target,
    };
  });
}

function clampPct(val: number): number {
  return Math.max(12, Math.min(98, Math.round(val)));
}

export function buildIngredientUsageByBranch(
  activeBranch: BranchName,
  queueOrders: QueueOrder[],
  stockItems: StockItem[]
): IngredientUsagePoint[] {
  const activeOrdersCount = queueOrders.filter((o) => o.status !== 'done').length;
  const orderLoadDelta = Math.max(0, activeOrdersCount - 3) * 4;

  // Compute live remaining ratio adjustments for activeBranch from stockItems
  const calcStockPressure = (
    categoryMatch: string,
    basePct: number
  ): { pct: number; detail: string } => {
    const matched = stockItems.filter((s) =>
      s.category.toLowerCase().includes(categoryMatch.toLowerCase())
    );
    if (matched.length === 0) {
      return { pct: clampPct(basePct + orderLoadDelta), detail: 'Stok normal' };
    }
    const warningCount = matched.filter(
      (s) => s.statusTone === 'warning' || s.statusTone === 'daily'
    ).length;
    const pressure = warningCount * 7 + orderLoadDelta;
    const lead = matched[0];
    return {
      pct: clampPct(basePct + pressure),
      detail: `Sisa ${lead.quantity.toLocaleString('id-ID')} ${lead.unit}`,
    };
  };

  const rows: Array<{
    bahan: string;
    categoryKey: string;
    malangBase: number;
    batuBase: number;
    surabayaBase: number;
    malangFallback: string;
    batuFallback: string;
    surabayaFallback: string;
  }> = [
    {
      bahan: 'Biji Kopi',
      categoryKey: 'Biji Kopi',
      malangBase: 64,
      batuBase: 54,
      surabayaBase: 74,
      malangFallback: 'Sisa 4.500 g',
      batuFallback: 'Sisa 6.200 g',
      surabayaFallback: 'Sisa 5.800 g',
    },
    {
      bahan: 'Fresh Milk',
      categoryKey: 'Susu',
      malangBase: 76,
      batuBase: 62,
      surabayaBase: 79,
      malangFallback: 'Sisa 12 Liter',
      batuFallback: 'Sisa 18 Liter',
      surabayaFallback: 'Sisa 28 Liter',
    },
    {
      bahan: 'Gula Aren',
      categoryKey: 'Sirup',
      malangBase: 72,
      batuBase: 58,
      surabayaBase: 82,
      malangFallback: 'Sisa 1.800 ml',
      batuFallback: 'Sisa 2.600 ml',
      surabayaFallback: 'Sisa 1.400 ml',
    },
    {
      bahan: 'Es Kristal',
      categoryKey: 'Topping',
      malangBase: 70,
      batuBase: 48,
      surabayaBase: 86,
      malangFallback: 'Sisa 15 Kg',
      batuFallback: 'Sisa 18 Kg',
      surabayaFallback: 'Sisa 14 Kg',
    },
    {
      bahan: 'Teh & Bubuk',
      categoryKey: 'Bubuk',
      malangBase: 52,
      batuBase: 66,
      surabayaBase: 61,
      malangFallback: 'Sisa 650 g',
      batuFallback: 'Sisa 420 g',
      surabayaFallback: 'Sisa 12 Kaleng',
    },
  ];

  return rows.map((row) => {
    const malangLive =
      activeBranch === 'Malang'
        ? calcStockPressure(row.categoryKey, row.malangBase)
        : { pct: row.malangBase, detail: row.malangFallback };

    const batuLive =
      activeBranch === 'Batu'
        ? calcStockPressure(row.categoryKey, row.batuBase)
        : { pct: row.batuBase, detail: row.batuFallback };

    const surabayaLive =
      activeBranch === 'Surabaya'
        ? calcStockPressure(row.categoryKey, row.surabayaBase)
        : { pct: row.surabayaBase, detail: row.surabayaFallback };

    return {
      bahan: row.bahan,
      Malang: malangLive.pct,
      Batu: batuLive.pct,
      Surabaya: surabayaLive.pct,
      malangDetail: malangLive.detail,
      batuDetail: batuLive.detail,
      surabayaDetail: surabayaLive.detail,
    };
  });
}
