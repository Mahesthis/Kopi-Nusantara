import { BranchName, QueueOrder, Recipe, StockItem } from '../types';

export type ReportPeriod = 'today' | 'week' | 'month';

export interface BaristaStationMetric {
  station: string;
  leadBarista: string;
  cupsCompleted: number;
  avgBrewSec: number;
  sopCompliancePct: number;
  status: 'Lancar' | 'Padat' | 'Perlu Perhatian';
}

export interface CashierChannelMetric {
  label: string;
  sharePct: number;
  amount: number;
  colorClass: string;
}

export interface ShopComponentProgress {
  id: string;
  name: string;
  category: string;
  scorePct: number;
  growthDelta: string;
  summary: string;
  status: 'Optimal' | 'Pantau' | 'Kritis';
}

export interface BranchReportProfile {
  branch: BranchName;
  address: string;
  managerLabel: string;
  overallHealthPct: number;
  growthPct: string;
  barista: {
    activeStaff: number;
    smoothnessPct: number;
    avgBrewSec: number;
    targetBrewSec: number;
    completedCupsBase: number;
    onTimeRatePct: number;
    bottleneckNote: string;
    stations: BaristaStationMetric[];
  };
  cashier: {
    activeCashier: string;
    revenueToday: number;
    transactionsToday: number;
    avgCheckoutSec: number;
    voidCount: number;
    settlementStatus: 'Terverifikasi' | 'Menunggu Tutup Shift';
    paymentSplit: {
      qrisPct: number;
      cashPct: number;
      edcPct: number;
    };
    channelSplit: {
      dineInPct: number;
      takeawayPct: number;
      deliveryPct: number;
    };
  };
  components: ShopComponentProgress[];
}

export const BRANCH_REPORT_PROFILES: Record<BranchName, BranchReportProfile> = {
  Malang: {
    branch: 'Malang',
    address: 'Jl. Soekarno-Hatta No. 48, Malang',
    managerLabel: 'Head Barista: Dimas • Kasir Malang',
    overallHealthPct: 95,
    growthPct: '+14.2%',
    barista: {
      activeStaff: 3,
      smoothnessPct: 96,
      avgBrewSec: 42,
      targetBrewSec: 60,
      completedCupsBase: 148,
      onTimeRatePct: 97,
      bottleneckNote:
        'Alur espresso bar dan manual brew berjalan sangat stabil. Antrean puncak pukul 15:00–17:00 tertangani di bawah 3 menit.',
      stations: [
        {
          station: 'Espresso & Milk Bar',
          leadBarista: 'Barista Malang (Shift Sore)',
          cupsCompleted: 96,
          avgBrewSec: 39,
          sopCompliancePct: 98,
          status: 'Lancar',
        },
        {
          station: 'Manual Brew V60',
          leadBarista: 'Farhan',
          cupsCompleted: 28,
          avgBrewSec: 168,
          sopCompliancePct: 95,
          status: 'Lancar',
        },
        {
          station: 'Cold Signature & Tea',
          leadBarista: 'Dian',
          cupsCompleted: 24,
          avgBrewSec: 48,
          sopCompliancePct: 96,
          status: 'Lancar',
        },
      ],
    },
    cashier: {
      activeCashier: 'Kasir Malang (kasirmalang@gmail.com)',
      revenueToday: 3840000,
      transactionsToday: 112,
      avgCheckoutSec: 16,
      voidCount: 0,
      settlementStatus: 'Terverifikasi',
      paymentSplit: { qrisPct: 58, cashPct: 24, edcPct: 18 },
      channelSplit: { dineInPct: 52, takeawayPct: 31, deliveryPct: 17 },
    },
    components: [
      {
        id: 'comp-mlg-1',
        name: 'Stok Bahan Baku & Chiller',
        category: 'Inventaris Bar',
        scorePct: 86,
        growthDelta: '+6%',
        summary: 'Fresh Milk & Gula Aren dalam pemantauan masa simpan ≤ 2 hari.',
        status: 'Pantau',
      },
      {
        id: 'comp-mlg-2',
        name: 'Kepatuhan Resep & QC Rasa',
        category: 'Katalog SOP',
        scorePct: 98,
        growthDelta: '+4%',
        summary: 'Kalibrasi grinder 18g:36g terjaga di seluruh shift.',
        status: 'Optimal',
      },
      {
        id: 'comp-mlg-3',
        name: 'Kesiapan Mesin & Peralatan',
        category: 'Aset Operasional',
        scorePct: 96,
        growthDelta: '+2%',
        summary: 'Mesin 2-Group 9 Bar, Chiller 4°C, dan Freezer -18°C normal.',
        status: 'Optimal',
      },
      {
        id: 'comp-mlg-4',
        name: 'Kecepatan Layanan & Pelanggan',
        category: 'Pengalaman Kedai',
        scorePct: 95,
        growthDelta: '+9%',
        summary: 'Waktu tunggu rata-rata 2,4 menit dari pembayaran hingga pickup.',
        status: 'Optimal',
      },
    ],
  },
  Batu: {
    branch: 'Batu',
    address: 'Jl. Panglima Sudirman No. 19, Kota Batu',
    managerLabel: 'Barista Batu • Kasir Batu',
    overallHealthPct: 91,
    growthPct: '+18.5%',
    barista: {
      activeStaff: 2,
      smoothnessPct: 91,
      avgBrewSec: 49,
      targetBrewSec: 60,
      completedCupsBase: 118,
      onTimeRatePct: 92,
      bottleneckNote:
        'Lonjakan pesanan minuman hangat sore hari karena cuaca dingin Batu. Disarankan pre-heat milk pitcher lebih awal.',
      stations: [
        {
          station: 'Espresso & Hot Latte Bar',
          leadBarista: 'Barista Batu',
          cupsCompleted: 79,
          avgBrewSec: 46,
          sopCompliancePct: 93,
          status: 'Padat',
        },
        {
          station: 'Manual Brew Gayo',
          leadBarista: 'Raka',
          cupsCompleted: 23,
          avgBrewSec: 175,
          sopCompliancePct: 92,
          status: 'Lancar',
        },
        {
          station: 'Non-Coffee & Matcha',
          leadBarista: 'Sinta',
          cupsCompleted: 16,
          avgBrewSec: 54,
          sopCompliancePct: 90,
          status: 'Lancar',
        },
      ],
    },
    cashier: {
      activeCashier: 'Kasir Batu (kasirbatu@gmail.com)',
      revenueToday: 2960000,
      transactionsToday: 89,
      avgCheckoutSec: 19,
      voidCount: 1,
      settlementStatus: 'Terverifikasi',
      paymentSplit: { qrisPct: 51, cashPct: 34, edcPct: 15 },
      channelSplit: { dineInPct: 64, takeawayPct: 24, deliveryPct: 12 },
    },
    components: [
      {
        id: 'comp-btu-1',
        name: 'Stok Bahan Baku & Roastery',
        category: 'Inventaris Bar',
        scorePct: 92,
        growthDelta: '+11%',
        summary: 'Biji Aceh Gayo & House Blend mencukupi untuk 9 hari operasional.',
        status: 'Optimal',
      },
      {
        id: 'comp-btu-2',
        name: 'Kepatuhan Resep & QC Rasa',
        category: 'Katalog SOP',
        scorePct: 93,
        growthDelta: '+5%',
        summary: 'Suhu steam susu terkalibrasi di 60–65°C untuk seri Hot Latte.',
        status: 'Optimal',
      },
      {
        id: 'comp-btu-3',
        name: 'Kesiapan Mesin & Peralatan',
        category: 'Aset Operasional',
        scorePct: 88,
        growthDelta: '+1%',
        summary: 'Perlu jadwal backflush & pembersihan shower screen malam ini.',
        status: 'Pantau',
      },
      {
        id: 'comp-btu-4',
        name: 'Kecepatan Layanan & Pelanggan',
        category: 'Pengalaman Kedai',
        scorePct: 91,
        growthDelta: '+15%',
        summary: 'Okupansi dine-in akhir pekan meningkat 18,5% dibanding minggu lalu.',
        status: 'Optimal',
      },
    ],
  },
  Surabaya: {
    branch: 'Surabaya',
    address: 'Jl. Dharmawangsa No. 72, Surabaya',
    managerLabel: 'Barista Surabaya • Kasir Surabaya',
    overallHealthPct: 93,
    growthPct: '+21.0%',
    barista: {
      activeStaff: 4,
      smoothnessPct: 94,
      avgBrewSec: 40,
      targetBrewSec: 60,
      completedCupsBase: 204,
      onTimeRatePct: 95,
      bottleneckNote:
        'Volume GrabFood & GoFood tinggi di jam makan siang. Sealing cup dan pemisahan es sudah berjalan rapi.',
      stations: [
        {
          station: 'Express Iced Coffee Line',
          leadBarista: 'Barista Surabaya',
          cupsCompleted: 132,
          avgBrewSec: 36,
          sopCompliancePct: 96,
          status: 'Lancar',
        },
        {
          station: 'Online Delivery Packing',
          leadBarista: 'Bima',
          cupsCompleted: 48,
          avgBrewSec: 44,
          sopCompliancePct: 94,
          status: 'Padat',
        },
        {
          station: 'Manual Brew & Filter',
          leadBarista: 'Nadia',
          cupsCompleted: 24,
          avgBrewSec: 165,
          sopCompliancePct: 95,
          status: 'Lancar',
        },
      ],
    },
    cashier: {
      activeCashier: 'Kasir Surabaya (kasirsurabaya@gmail.com)',
      revenueToday: 5420000,
      transactionsToday: 164,
      avgCheckoutSec: 15,
      voidCount: 1,
      settlementStatus: 'Terverifikasi',
      paymentSplit: { qrisPct: 68, cashPct: 14, edcPct: 18 },
      channelSplit: { dineInPct: 33, takeawayPct: 29, deliveryPct: 38 },
    },
    components: [
      {
        id: 'comp-sby-1',
        name: 'Stok Es Kristal & Cup 16oz',
        category: 'Inventaris Bar',
        scorePct: 84,
        growthDelta: '+8%',
        summary: 'Pengiriman es batu shift sore dijadwalkan pukul 16:00 WIB.',
        status: 'Pantau',
      },
      {
        id: 'comp-sby-2',
        name: 'Kepatuhan Resep & QC Rasa',
        category: 'Katalog SOP',
        scorePct: 96,
        growthDelta: '+6%',
        summary: 'Seluruh varian Cold Signature lolos uji konsistensi Brix gula aren.',
        status: 'Optimal',
      },
      {
        id: 'comp-sby-3',
        name: 'Kesiapan Mesin & Peralatan',
        category: 'Aset Operasional',
        scorePct: 95,
        growthDelta: '+3%',
        summary: 'Dual grinder & cup sealer beroperasi penuh tanpa kendala.',
        status: 'Optimal',
      },
      {
        id: 'comp-sby-4',
        name: 'Performa Delivery & Takeaway',
        category: 'Pengalaman Kedai',
        scorePct: 97,
        growthDelta: '+21%',
        summary: 'Rating mitra pengantaran 4.9/5.0 dengan waktu serah kurir 3,1 menit.',
        status: 'Optimal',
      },
    ],
  },
};

export function getPeriodMultiplier(period: ReportPeriod): {
  factor: number;
  label: string;
} {
  if (period === 'week') return { factor: 6.4, label: '7 Hari Terakhir' };
  if (period === 'month') return { factor: 26.5, label: '30 Hari Terakhir' };
  return { factor: 1, label: 'Hari Ini (Live Shift)' };
}

export function buildBranchSnapshot(
  branch: BranchName,
  period: ReportPeriod,
  activeBranch: BranchName,
  queueOrders: QueueOrder[],
  recipes: Recipe[],
  stockItems: StockItem[]
) {
  const base = BRANCH_REPORT_PROFILES[branch];
  const { factor } = getPeriodMultiplier(period);

  const isCurrentActiveBranch = branch === activeBranch;
  const liveQueuePending = isCurrentActiveBranch
    ? queueOrders.filter((o) => o.status !== 'done').length
    : branch === 'Malang'
    ? 3
    : branch === 'Batu'
    ? 2
    : 5;

  const liveQueueDone = isCurrentActiveBranch
    ? queueOrders.filter((o) => o.status === 'done').length
    : 1;

  const extraCompleted = isCurrentActiveBranch ? Math.max(0, liveQueueDone - 1) : 0;
  const totalCups =
    Math.round(base.barista.completedCupsBase * factor) + extraCompleted;

  const revenue = Math.round(base.cashier.revenueToday * factor);
  const transactions = Math.round(base.cashier.transactionsToday * factor);

  const expiringStockCount = isCurrentActiveBranch
    ? stockItems.filter(
        (s) =>
          (s.expiryUnit === 'Hari' && s.expiryDays <= 2) ||
          s.expiryUnit === 'Jam'
      ).length
    : branch === 'Malang'
    ? 2
    : branch === 'Batu'
    ? 1
    : 2;

  const totalStockCount = isCurrentActiveBranch ? stockItems.length : 6;
  const calibratedRecipesCount = recipes.length;

  return {
    ...base,
    isCurrentActiveBranch,
    liveQueuePending,
    liveQueueDone,
    totalCups,
    revenue,
    transactions,
    avgTicket: transactions > 0 ? Math.round(revenue / transactions) : 0,
    expiringStockCount,
    totalStockCount,
    calibratedRecipesCount,
  };
}
