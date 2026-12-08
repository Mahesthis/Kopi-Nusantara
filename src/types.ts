export type ScreenId =
  | 'login'
  | 'main-menu'
  | 'pos-input'
  | 'order-summary'
  | 'order-queue'
  | 'recipe-list'
  | 'recipe-detail'
  | 'brew-guide'
  | 'add-recipe'
  | 'inventory-list'
  | 'edit-stock'
  | 'add-stock'
  | 'owner-dashboard'
  | 'owner-branch'
  | 'owner-orders'
  | 'owner-inventory';

export type OrderType = 'dinein' | 'takeaway' | 'delivery';

export type MenuCategory =
  | 'all'
  | 'kopi'
  | 'manual-brew'
  | 'non-coffee'
  | 'signature-tea';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Exclude<MenuCategory, 'all'>;
  image: string;
  badge?: {
    label: string;
    tone: 'terracotta' | 'emerald' | 'amber' | 'dark';
  };
  variantHint?: string;
  recipeId?: string;
}

export interface CartEntry {
  menuItemId: string;
  name: string;
  price: number;
  qty: number;
  variant?: string;
  note: string;
}

export type QueueStatus = 'priority' | 'processing' | 'done';

export interface QueueMetric {
  label: string;
  value: string;
}

export interface QueueOrder {
  id: string;
  orderNumber: string;
  channel: string;
  tableOrSource: string;
  customerOrDriver: string;
  status: QueueStatus;
  priorityBanner?: string;
  waitLabel: string;
  estimateLabel: string;
  title: string;
  subtitle?: string;
  description: string;
  image: string;
  metrics: [QueueMetric, QueueMetric, QueueMetric];
  statusNote: string;
  recipeId?: string;
  isUrgent?: boolean;
}

export type RecipeCategory =
  | 'all'
  | 'signature'
  | 'single-origin'
  | 'espresso-core'
  | 'cold-signature';

export interface RecipeIngredient {
  id: string;
  name: string;
  amount: string;
  unit: string;
  sourceNote: string;
  linkedStockId?: string;
}

export interface RecipeSubStep {
  code: string;
  title: string;
  detail: string;
}

export interface RecipeStep {
  id: string;
  stepNumber: number;
  title: string;
  stageTag: string;
  summary: string;
  durationSec: number;
  params: { label: string; value: string }[];
  subSteps: RecipeSubStep[];
  warning?: string;
  proTip?: string;
}

export interface Recipe {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  category: Exclude<RecipeCategory, 'all'>;
  categoryLabel: string;
  categoryIcon: string;
  brewTimeSec: number;
  brewTimeLabel: string;
  popularity: number;
  tags: string;
  image: string;
  heroImage?: string;
  isBookmarked?: boolean;
  metrics: [QueueMetric, QueueMetric, QueueMetric];
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
  baristaNotes?: string;
}

export type StorageLocation = 'kulkas' | 'dry-storage' | 'freezer' | 'meja-bar';

export type StockCategory =
  | 'Biji Kopi'
  | 'Susu & Dairy'
  | 'Sirup & Pemanis'
  | 'Bubuk & Teh'
  | 'Topping & Es';

export interface StockItem {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  category: StockCategory;
  quantity: number;
  unit: string;
  storage: StorageLocation;
  storageLabel: string;
  storageDetail: string;
  expiryDays: number;
  expiryUnit: 'Hari' | 'Jam';
  statusLabel: string;
  statusTone: 'warning' | 'ok' | 'daily';
  notes: string;
  lastAudit: string;
  isPriority?: boolean;
}

export interface ToastData {
  id: number;
  title: string;
  subtitle?: string;
  tone?: 'success' | 'info' | 'warning';
}

export type StaffRole = 'Barista' | 'Kasir' | 'Bos';

export type BranchName = 'Malang' | 'Batu' | 'Surabaya';

export interface StaffSession {
  id: string;
  name: string;
  role: StaffRole;
  branch: BranchName | 'Semua Cabang';
  activeBranch: BranchName;
  email?: string;
}

