import { BranchName, QueueOrder, StockItem } from '../types';
import { INITIAL_MENU_ITEMS } from './initialData';

export interface TopMenuStat {
  name: string;
  cups: number;
  sharePct: number;
}

export interface BranchOrdersDashboardData {
  branch: BranchName;
  address: string;
  isActiveBranch: boolean;
  totalOrders: number;
  totalCups: number;
  totalRevenue: number;
  avgWaitLabel: string;
  priorityCount: number;
  processingCount: number;
  doneCount: number;
  channels: {
    dineInPct: number;
    takeawayPct: number;
    deliveryPct: number;
  };
  paymentSplit: {
    qrisPct: number;
    cashPct: number;
    edcPct: number;
  };
  topMenus: TopMenuStat[];
  orders: QueueOrder[];
}

export interface BranchInventoryDashboardData {
  branch: BranchName;
  address: string;
  isActiveBranch: boolean;
  readinessPct: number;
  totalItems: number;
  expiringCount: number;
  okCount: number;
  dailyCount: number;
  estimatedValueIDR: number;
  restockNote: string;
  storageCounts: {
    kulkas: number;
    dryStorage: number;
    freezer: number;
    mejaBar: number;
  };
  items: StockItem[];
}

const BRANCH_ADDRESSES: Record<BranchName, string> = {
  Malang: 'Jl. Soekarno-Hatta No. 48, Malang',
  Batu: 'Jl. Panglima Sudirman No. 19, Kota Batu',
  Surabaya: 'Jl. Dharmawangsa No. 72, Surabaya',
};

const BRANCH_FALLBACK_ORDERS: Record<BranchName, QueueOrder[]> = {
  Malang: [
    {
      id: 'mlg-q-1',
      orderNumber: '#M-108',
      channel: 'Dine In',
      tableOrSource: 'Meja 05',
      customerOrDriver: 'Pelanggan: Raka',
      status: 'priority',
      priorityBanner: 'PRIORITAS',
      waitLabel: 'Baru masuk 2 mnt',
      estimateLabel: 'Estimasi 45 dtk',
      title: 'Es Kopi Susu Nusantara',
      subtitle: '2 Cup • QRIS',
      description: '2x Es Kopi Susu Nusantara (Less Ice, Aren Organik)',
      image: INITIAL_MENU_ITEMS[0].image,
      metrics: [
        { label: 'Total Cup', value: '2' },
        { label: 'Metode', value: 'QRIS' },
        { label: 'Antrean', value: '#M-108' },
      ],
      statusNote: 'Menunggu Racik',
      recipeId: 'es-kopi-susu-nusantara',
      isUrgent: true,
    },
    {
      id: 'mlg-q-2',
      orderNumber: '#M-107',
      channel: 'Takeaway',
      tableOrSource: 'Pickup Counter',
      customerOrDriver: 'Pelanggan: Tania',
      status: 'processing',
      waitLabel: 'Berjalan 35 dtk',
      estimateLabel: 'Total 75 dtk',
      title: 'Manual Brew V60 Gayo',
      subtitle: '1 Cup • Tunai',
      description: '1x Manual Brew V60 Gayo (Hot 92°C, kertas filter bilas)',
      image: INITIAL_MENU_ITEMS[6].image,
      metrics: [
        { label: 'Bubuk', value: '15g' },
        { label: 'Rasio', value: '1:15' },
        { label: 'Suhu', value: '92°C' },
      ],
      statusNote: 'Sedang pouring',
      recipeId: 'manual-brew-v60',
    },
    {
      id: 'mlg-q-3',
      orderNumber: '#M-106',
      channel: 'GrabFood',
      tableOrSource: 'Online Delivery',
      customerOrDriver: 'Driver: Hendra',
      status: 'done',
      waitLabel: 'Siap dijemput',
      estimateLabel: 'Selesai 1 mnt lalu',
      title: 'Americano Dingin',
      subtitle: '3 Cup • QRIS',
      description: '2x Americano Dingin, 1x Es Cokelat Klasik (Seal cup)',
      image: INITIAL_MENU_ITEMS[1].image,
      metrics: [
        { label: 'Total Cup', value: '3' },
        { label: 'Metode', value: 'QRIS' },
        { label: 'Status', value: 'Siap' },
      ],
      statusNote: 'Di Bar Pickup',
      recipeId: 'americano-dingin',
    },
  ],
  Batu: [
    {
      id: 'btu-q-1',
      orderNumber: '#B-042',
      channel: 'Dine In',
      tableOrSource: 'Teras Panorama #02',
      customerOrDriver: 'Pelanggan: Nisa',
      status: 'priority',
      priorityBanner: 'PRIORITAS',
      waitLabel: 'Waktu tunggu 4 mnt',
      estimateLabel: 'Estimasi 1 mnt',
      title: 'Kopi Latte Panas',
      subtitle: '2 Cup • EDC',
      description: '2x Kopi Latte Panas (Extra Hot, Oat Milk Batu)',
      image: INITIAL_MENU_ITEMS[3].image,
      metrics: [
        { label: 'Total Cup', value: '2' },
        { label: 'Suhu', value: '68°C' },
        { label: 'Antrean', value: '#B-042' },
      ],
      statusNote: 'Menunggu Steam',
      recipeId: 'espresso-double-shot',
      isUrgent: true,
    },
    {
      id: 'btu-q-2',
      orderNumber: '#B-041',
      channel: 'Takeaway',
      tableOrSource: 'Pickup Counter',
      customerOrDriver: 'Pelanggan: Bagas',
      status: 'processing',
      waitLabel: 'Berjalan 50 dtk',
      estimateLabel: 'Total 90 dtk',
      title: 'Es Matcha Latte',
      subtitle: '2 Cup • QRIS',
      description: '1x Es Matcha Latte, 1x Thai Tea Signature',
      image: INITIAL_MENU_ITEMS[4].image,
      metrics: [
        { label: 'Total Cup', value: '2' },
        { label: 'Matcha', value: '4g' },
        { label: 'Metode', value: 'QRIS' },
      ],
      statusNote: 'Sedang whisking',
      recipeId: 'kopi-susu-pandan',
    },
    {
      id: 'btu-q-3',
      orderNumber: '#B-040',
      channel: 'Dine In',
      tableOrSource: 'Meja Kayu #07',
      customerOrDriver: 'Pelanggan: Keluarga Arya',
      status: 'done',
      waitLabel: 'Sudah diantar',
      estimateLabel: 'Selesai 4 mnt lalu',
      title: 'Manual Brew V60 Gayo',
      subtitle: '3 Cup • Tunai',
      description: '2x V60 Gayo, 1x Es Cokelat Klasik',
      image: INITIAL_MENU_ITEMS[6].image,
      metrics: [
        { label: 'Total Cup', value: '3' },
        { label: 'Metode', value: 'Tunai' },
        { label: 'Status', value: 'Selesai' },
      ],
      statusNote: 'Selesai Meja #07',
      recipeId: 'manual-brew-v60',
    },
  ],
  Surabaya: [
    {
      id: 'sby-q-1',
      orderNumber: '#S-214',
      channel: 'GoFood',
      tableOrSource: 'Online Courier',
      customerOrDriver: 'Driver: Mas Agus',
      status: 'priority',
      priorityBanner: 'KURIR MENUNGGU',
      waitLabel: 'Baru masuk 1 mnt',
      estimateLabel: 'Estimasi 2 mnt',
      title: 'Es Kopi Susu Nusantara',
      subtitle: '4 Cup • QRIS',
      description: '4x Es Kopi Susu Nusantara (Es dipisah + paper bag)',
      image: INITIAL_MENU_ITEMS[0].image,
      metrics: [
        { label: 'Total Cup', value: '4' },
        { label: 'Metode', value: 'QRIS' },
        { label: 'Antrean', value: '#S-214' },
      ],
      statusNote: 'Prioritas Sealing',
      recipeId: 'es-kopi-susu-nusantara',
      isUrgent: true,
    },
    {
      id: 'sby-q-2',
      orderNumber: '#S-213',
      channel: 'GrabFood',
      tableOrSource: 'Online Courier',
      customerOrDriver: 'Driver: Pak Eko',
      status: 'priority',
      priorityBanner: 'SEGERA BUAT',
      waitLabel: 'Kurir tiba 3 mnt',
      estimateLabel: 'Estimasi 90 dtk',
      title: 'Americano Dingin',
      subtitle: '2 Cup • QRIS',
      description: '2x Americano Dingin Double Shot (Tanpa gula)',
      image: INITIAL_MENU_ITEMS[1].image,
      metrics: [
        { label: 'Total Cup', value: '2' },
        { label: 'Yield', value: '72ml' },
        { label: 'Antrean', value: '#S-213' },
      ],
      statusNote: 'Menunggu Bar',
      recipeId: 'americano-dingin',
      isUrgent: false,
    },
    {
      id: 'sby-q-3',
      orderNumber: '#S-212',
      channel: 'Takeaway',
      tableOrSource: 'Pickup Counter',
      customerOrDriver: 'Pelanggan: Kevin',
      status: 'processing',
      waitLabel: 'Berjalan 30 dtk',
      estimateLabel: 'Total 60 dtk',
      title: 'Avocado Choco',
      subtitle: '2 Cup • EDC',
      description: '1x Avocado Choco, 1x Es Matcha Latte',
      image: INITIAL_MENU_ITEMS[5].image,
      metrics: [
        { label: 'Total Cup', value: '2' },
        { label: 'Metode', value: 'EDC' },
        { label: 'Antrean', value: '#S-212' },
      ],
      statusNote: 'Blending',
      recipeId: 'es-kopi-susu-nusantara',
    },
    {
      id: 'sby-q-4',
      orderNumber: '#S-211',
      channel: 'Dine In',
      tableOrSource: 'Meja Co-Work #03',
      customerOrDriver: 'Pelanggan: Putri',
      status: 'done',
      waitLabel: 'Siap dijemput',
      estimateLabel: 'Selesai 2 mnt lalu',
      title: 'Thai Tea Signature',
      subtitle: '1 Cup • QRIS',
      description: '1x Thai Tea Signature (Less Sugar)',
      image: INITIAL_MENU_ITEMS[7].image,
      metrics: [
        { label: 'Total Cup', value: '1' },
        { label: 'Metode', value: 'QRIS' },
        { label: 'Status', value: 'Siap' },
      ],
      statusNote: 'Di Bar Pickup',
      recipeId: 'kopi-susu-pandan',
    },
  ],
};

const BRANCH_FALLBACK_STOCK: Record<BranchName, StockItem[]> = {
  Malang: [
    {
      id: 'mlg-stk-1',
      code: 'STK-MLG-01',
      name: 'Fresh Milk Pasteurisasi',
      subtitle: 'Produk Susu & Dairy Barista',
      category: 'Susu & Dairy',
      quantity: 12,
      unit: 'Liter',
      storage: 'kulkas',
      storageLabel: 'Kulkas Bar (Chiller)',
      storageDetail: 'Rak Bawah Barista 1',
      expiryDays: 2,
      expiryUnit: 'Hari',
      statusLabel: 'Perlu Restock',
      statusTone: 'warning',
      notes: 'Stok shift sore disiapkan untuk jam ramai mahasiswa.',
      lastAudit: 'Dimas (Malang) • Hari ini 08:30 WIB',
      isPriority: true,
    },
    {
      id: 'mlg-stk-2',
      code: 'STK-MLG-02',
      name: 'House Blend Gayo & Robusta',
      subtitle: 'Biji Kopi Sangrai (Whole Bean)',
      category: 'Biji Kopi',
      quantity: 4500,
      unit: 'g',
      storage: 'dry-storage',
      storageLabel: 'Dry Storage / Rak Biji',
      storageDetail: 'Ruang Suhu 22°C',
      expiryDays: 21,
      expiryUnit: 'Hari',
      statusLabel: 'Tersedia',
      statusTone: 'ok',
      notes: 'Roast date terkalibrasi, degassing valve aktif.',
      lastAudit: 'Farhan (Malang) • Hari ini 08:15 WIB',
    },
    {
      id: 'mlg-stk-3',
      code: 'STK-MLG-03',
      name: 'Sirup Gula Aren Nira Murni',
      subtitle: 'Sirup & Pemanis Signature Bar',
      category: 'Sirup & Pemanis',
      quantity: 1800,
      unit: 'ml',
      storage: 'kulkas',
      storageLabel: 'Kulkas Bar (Chiller)',
      storageDetail: 'Botol Dispenser Pump',
      expiryDays: 2,
      expiryUnit: 'Hari',
      statusLabel: 'Perlu Stok',
      statusTone: 'warning',
      notes: 'Segera masak batch baru sebelum 17:00 WIB.',
      lastAudit: 'Dian (Malang) • Kemarin 19:00 WIB',
      isPriority: true,
    },
    {
      id: 'mlg-stk-4',
      code: 'STK-MLG-04',
      name: 'Es Batu Kristal Tube Higienis',
      subtitle: 'Bahan Dingin & Frappe',
      category: 'Topping & Es',
      quantity: 15,
      unit: 'Kg',
      storage: 'freezer',
      storageLabel: 'Freezer Es',
      storageDetail: 'Suhu -18°C',
      expiryDays: 1,
      expiryUnit: 'Hari',
      statusLabel: 'Perlu Stok Harian',
      statusTone: 'daily',
      notes: 'Pengiriman harian terjadwal pukul 07:30 dan 16:00 WIB.',
      lastAudit: 'Farhan (Malang) • Hari ini 07:45 WIB',
    },
  ],
  Batu: [
    {
      id: 'btu-stk-1',
      code: 'STK-BTU-01',
      name: 'Fresh Milk Susu Koperasi Batu',
      subtitle: 'Susu Segar Pasteurisasi Lokal',
      category: 'Susu & Dairy',
      quantity: 18,
      unit: 'Liter',
      storage: 'kulkas',
      storageLabel: 'Kulkas Bar (Chiller)',
      storageDetail: 'Chiller 4°C Rak Utama',
      expiryDays: 4,
      expiryUnit: 'Hari',
      statusLabel: 'Tersedia',
      statusTone: 'ok',
      notes: 'Pasokan langsung dari koperasi pagi ini, kondisi sangat segar.',
      lastAudit: 'Rina (Batu) • Hari ini 07:50 WIB',
    },
    {
      id: 'btu-stk-2',
      code: 'STK-BTU-02',
      name: 'Arabika Arjuno & Aceh Gayo',
      subtitle: 'Single Origin & Roastery Batch',
      category: 'Biji Kopi',
      quantity: 6200,
      unit: 'g',
      storage: 'dry-storage',
      storageLabel: 'Dry Storage / Roastery',
      storageDetail: 'Kontainer Kedap Udara',
      expiryDays: 25,
      expiryUnit: 'Hari',
      statusLabel: 'Tersedia',
      statusTone: 'ok',
      notes: 'Batch roasting baru mendukung stok cabang Batu & Malang.',
      lastAudit: 'Yoga (Batu) • Hari ini 08:00 WIB',
    },
    {
      id: 'btu-stk-3',
      code: 'STK-BTU-03',
      name: 'Bubuk Matcha Uji Ceremonial',
      subtitle: 'Bubuk Signature Non-Kopi',
      category: 'Bubuk & Teh',
      quantity: 420,
      unit: 'g',
      storage: 'meja-bar',
      storageLabel: 'Meja Bar (Tin Kedap)',
      storageDetail: 'Rak Whisking Barista',
      expiryDays: 18,
      expiryUnit: 'Hari',
      statusLabel: 'Tersedia',
      statusTone: 'ok',
      notes: 'Permintaan Matcha hangat meningkat saat cuaca sejuk.',
      lastAudit: 'Rina (Batu) • Kemarin 20:00 WIB',
    },
    {
      id: 'btu-stk-4',
      code: 'STK-BTU-04',
      name: 'Krimer & Susu Oat Alternatif',
      subtitle: 'Campuran Susu & Dairy Barista',
      category: 'Susu & Dairy',
      quantity: 5,
      unit: 'Liter',
      storage: 'kulkas',
      storageLabel: 'Kulkas Bar (Chiller)',
      storageDetail: 'Rak Samping Pintu',
      expiryDays: 2,
      expiryUnit: 'Hari',
      statusLabel: 'Perlu Restock',
      statusTone: 'warning',
      notes: 'Permintaan Oat Latte tinggi di akhir pekan, jadwalkan PO.',
      lastAudit: 'Tono (Batu) • Hari ini 09:10 WIB',
      isPriority: true,
    },
    {
      id: 'btu-stk-5',
      code: 'STK-BTU-05',
      name: 'Sirup Gula Aren Organik Batu',
      subtitle: 'Pemanis Signature Bar',
      category: 'Sirup & Pemanis',
      quantity: 2600,
      unit: 'ml',
      storage: 'meja-bar',
      storageLabel: 'Meja Bar (Pump)',
      storageDetail: 'Station Espresso 1',
      expiryDays: 5,
      expiryUnit: 'Hari',
      statusLabel: 'Tersedia',
      statusTone: 'ok',
      notes: 'Batch dimasak kemarin sore, stok aman hingga Kamis.',
      lastAudit: 'Yoga (Batu) • Hari ini 08:05 WIB',
    },
  ],
  Surabaya: [
    {
      id: 'sby-stk-1',
      code: 'STK-SBY-01',
      name: 'Fresh Milk Pasteurisasi UHT',
      subtitle: 'Produk Susu Volume Tinggi',
      category: 'Susu & Dairy',
      quantity: 28,
      unit: 'Liter',
      storage: 'kulkas',
      storageLabel: 'Chiller Besar Surabaya',
      storageDetail: 'Rak 1 & 2 Bar Express',
      expiryDays: 5,
      expiryUnit: 'Hari',
      statusLabel: 'Tersedia',
      statusTone: 'ok',
      notes: 'Stok cadangan siap untuk lonjakan order delivery siang.',
      lastAudit: 'Bima (Surabaya) • Hari ini 07:30 WIB',
    },
    {
      id: 'sby-stk-2',
      code: 'STK-SBY-02',
      name: 'House Blend Espresso Express',
      subtitle: 'Biji Kopi Sangrai (Whole Bean)',
      category: 'Biji Kopi',
      quantity: 5800,
      unit: 'g',
      storage: 'dry-storage',
      storageLabel: 'Dry Storage Surabaya',
      storageDetail: 'Rak Hopper Cadangan',
      expiryDays: 19,
      expiryUnit: 'Hari',
      statusLabel: 'Tersedia',
      statusTone: 'ok',
      notes: 'Dual grinder terisi penuh untuk peak hour 11:30–14:30.',
      lastAudit: 'Nadia (Surabaya) • Hari ini 08:10 WIB',
    },
    {
      id: 'sby-stk-3',
      code: 'STK-SBY-03',
      name: 'Es Batu Kristal Tube 16oz',
      subtitle: 'Bahan Dingin & Delivery Pack',
      category: 'Topping & Es',
      quantity: 14,
      unit: 'Kg',
      storage: 'freezer',
      storageLabel: 'Freezer Kapasitas Ganda',
      storageDetail: 'Suhu -19°C',
      expiryDays: 1,
      expiryUnit: 'Hari',
      statusLabel: 'Perlu Stok Harian',
      statusTone: 'daily',
      notes: 'Pengiriman tambahan es kristal jam 16:00 WIB untuk shift sore.',
      lastAudit: 'Bima (Surabaya) • Hari ini 10:00 WIB',
      isPriority: true,
    },
    {
      id: 'sby-stk-4',
      code: 'STK-SBY-04',
      name: 'Sirup Gula Aren Brix 65',
      subtitle: 'Sirup Signature Cold Brew',
      category: 'Sirup & Pemanis',
      quantity: 1400,
      unit: 'ml',
      storage: 'meja-bar',
      storageLabel: 'Meja Bar Express',
      storageDetail: 'Dispenser Otomatis',
      expiryDays: 2,
      expiryUnit: 'Hari',
      statusLabel: 'Perlu Restock',
      statusTone: 'warning',
      notes: 'Pemakaian es kopi susu delivery sangat tinggi, siapkan batch sore.',
      lastAudit: 'Nadia (Surabaya) • Hari ini 09:45 WIB',
      isPriority: true,
    },
    {
      id: 'sby-stk-5',
      code: 'STK-SBY-05',
      name: 'Daun Teh Thai & Krimer Evaporasi',
      subtitle: 'Bahan Signature Tea',
      category: 'Bubuk & Teh',
      quantity: 12,
      unit: 'Kaleng',
      storage: 'dry-storage',
      storageLabel: 'Dry Storage Surabaya',
      storageDetail: 'Rak Logistik B',
      expiryDays: 28,
      expiryUnit: 'Hari',
      statusLabel: 'Tersedia',
      statusTone: 'ok',
      notes: 'Stok mencukupi untuk 7 hari ke depan.',
      lastAudit: 'Bima (Surabaya) • 2 hari lalu',
    },
  ],
};

const BRANCH_ORDER_PROFILES: Record<
  BranchName,
  {
    baseOrders: number;
    baseCups: number;
    baseRevenue: number;
    avgWaitLabel: string;
    channels: { dineInPct: number; takeawayPct: number; deliveryPct: number };
    paymentSplit: { qrisPct: number; cashPct: number; edcPct: number };
    topMenus: TopMenuStat[];
  }
> = {
  Malang: {
    baseOrders: 112,
    baseCups: 148,
    baseRevenue: 3840000,
    avgWaitLabel: '2,4 mnt',
    channels: { dineInPct: 52, takeawayPct: 31, deliveryPct: 17 },
    paymentSplit: { qrisPct: 58, cashPct: 24, edcPct: 18 },
    topMenus: [
      { name: 'Es Kopi Susu Nusantara', cups: 54, sharePct: 36 },
      { name: 'Americano Dingin', cups: 34, sharePct: 23 },
      { name: 'Manual Brew V60 Gayo', cups: 28, sharePct: 19 },
    ],
  },
  Batu: {
    baseOrders: 89,
    baseCups: 118,
    baseRevenue: 2960000,
    avgWaitLabel: '2,8 mnt',
    channels: { dineInPct: 64, takeawayPct: 24, deliveryPct: 12 },
    paymentSplit: { qrisPct: 51, cashPct: 34, edcPct: 15 },
    topMenus: [
      { name: 'Kopi Latte Panas', cups: 42, sharePct: 35 },
      { name: 'Es Kopi Susu Nusantara', cups: 31, sharePct: 26 },
      { name: 'Es Matcha Latte', cups: 21, sharePct: 18 },
    ],
  },
  Surabaya: {
    baseOrders: 164,
    baseCups: 204,
    baseRevenue: 5420000,
    avgWaitLabel: '2,1 mnt',
    channels: { dineInPct: 33, takeawayPct: 29, deliveryPct: 38 },
    paymentSplit: { qrisPct: 68, cashPct: 14, edcPct: 18 },
    topMenus: [
      { name: 'Es Kopi Susu Nusantara', cups: 82, sharePct: 40 },
      { name: 'Americano Dingin', cups: 49, sharePct: 24 },
      { name: 'Avocado Choco', cups: 31, sharePct: 15 },
    ],
  },
};

const BRANCH_INVENTORY_META: Record<
  BranchName,
  { readinessPct: number; estimatedValueIDR: number; restockNote: string }
> = {
  Malang: {
    readinessPct: 86,
    estimatedValueIDR: 9450000,
    restockNote:
      'Fresh Milk & Sirup Gula Aren berada pada batas ≤ 2 hari. Jadwalkan pengiriman sore dari gudang pusat.',
  },
  Batu: {
    readinessPct: 92,
    estimatedValueIDR: 11200000,
    restockNote:
      'Stok biji roastery dan susu koperasi sangat aman. Hanya Susu Oat yang perlu PO tambahan.',
  },
  Surabaya: {
    readinessPct: 84,
    estimatedValueIDR: 12850000,
    restockNote:
      'Permintaan es kristal dan gula aren melonjak karena order delivery siang. Pengiriman es tambahan tiba pukul 16:00 WIB.',
  },
};

export function buildAllBranchOrders(
  activeBranch: BranchName,
  liveQueueOrders: QueueOrder[]
): BranchOrdersDashboardData[] {
  const branches: BranchName[] = ['Malang', 'Batu', 'Surabaya'];
  return branches.map((branch) => {
    const isActiveBranch = branch === activeBranch;
    const profile = BRANCH_ORDER_PROFILES[branch];
    const orders = isActiveBranch ? liveQueueOrders : BRANCH_FALLBACK_ORDERS[branch];

    const priorityCount = orders.filter((o) => o.status === 'priority').length;
    const processingCount = orders.filter((o) => o.status === 'processing').length;
    const doneCount = orders.filter((o) => o.status === 'done').length;

    const extraOrders = isActiveBranch ? Math.max(0, liveQueueOrders.length - 4) : 0;

    return {
      branch,
      address: BRANCH_ADDRESSES[branch],
      isActiveBranch,
      totalOrders: profile.baseOrders + extraOrders,
      totalCups: profile.baseCups + extraOrders * 2,
      totalRevenue: profile.baseRevenue + extraOrders * 36000,
      avgWaitLabel: profile.avgWaitLabel,
      priorityCount,
      processingCount,
      doneCount,
      channels: profile.channels,
      paymentSplit: profile.paymentSplit,
      topMenus: profile.topMenus,
      orders,
    };
  });
}

export function buildAllBranchInventory(
  activeBranch: BranchName,
  liveStockItems: StockItem[]
): BranchInventoryDashboardData[] {
  const branches: BranchName[] = ['Malang', 'Batu', 'Surabaya'];
  return branches.map((branch) => {
    const isActiveBranch = branch === activeBranch;
    const items = isActiveBranch ? liveStockItems : BRANCH_FALLBACK_STOCK[branch];
    const meta = BRANCH_INVENTORY_META[branch];

    const expiringCount = items.filter(
      (s) => (s.expiryUnit === 'Hari' && s.expiryDays <= 2) || s.expiryUnit === 'Jam'
    ).length;
    const okCount = items.filter((s) => s.statusTone === 'ok').length;
    const dailyCount = items.filter((s) => s.statusTone === 'daily').length;

    const storageCounts = {
      kulkas: items.filter((s) => s.storage === 'kulkas').length,
      dryStorage: items.filter((s) => s.storage === 'dry-storage').length,
      freezer: items.filter((s) => s.storage === 'freezer').length,
      mejaBar: items.filter((s) => s.storage === 'meja-bar').length,
    };

    const computedReadiness =
      items.length > 0
        ? Math.max(
            65,
            Math.min(
              99,
              Math.round(((items.length - expiringCount * 0.4) / items.length) * 100)
            )
          )
        : meta.readinessPct;

    return {
      branch,
      address: BRANCH_ADDRESSES[branch],
      isActiveBranch,
      readinessPct: isActiveBranch ? computedReadiness : meta.readinessPct,
      totalItems: items.length,
      expiringCount,
      okCount,
      dailyCount,
      estimatedValueIDR: meta.estimatedValueIDR,
      restockNote: meta.restockNote,
      storageCounts,
      items,
    };
  });
}
