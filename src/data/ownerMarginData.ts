import {
  BranchName,
  MenuItem,
  QueueOrder,
  Recipe,
  StockItem,
} from '../types';
import { buildIngredientUsageByBranch } from './ownerChartsData';
import { buildBranchSnapshot, ReportPeriod } from './ownerReportData';

export interface IngredientCostLine {
  name: string;
  amount: number;
  unit: string;
  unitCost: number;
  subtotalCost: number;
}

export interface MenuMarginItem {
  menuItemId: string;
  name: string;
  category: MenuItem['category'];
  catalogPrice: number;
  effectivePrice: number;
  baseIngredientCost: number;
  adjustedIngredientCost: number;
  packagingCost: number;
  totalCogsPerCup: number;
  grossProfitPerCup: number;
  marginPct: number;
  estimatedCupsSold: number;
  estimatedRevenue: number;
  estimatedTotalCost: number;
  estimatedTotalProfit: number;
  ingredientBreakdown: IngredientCostLine[];
}

export interface BranchMarginReport {
  branch: BranchName;
  period: ReportPeriod;
  avgIngredientUsagePct: number;
  usageEfficiencyFactor: number;
  totalCupsSold: number;
  avgSellingPrice: number;
  avgCostPerCup: number;
  avgProfitPerCup: number;
  totalRevenue: number;
  totalIngredientCost: number;
  estimatedGrossProfit: number;
  grossMarginPct: number;
  topMarginMenu: MenuMarginItem;
  lowestMarginMenu: MenuMarginItem;
  menuBreakdown: MenuMarginItem[];
}

export interface MarginSimulationInput {
  /** Percentage delta applied to all menu selling prices (e.g. +10 for +10%, -5 for -5%) */
  priceAdjustmentPct?: number;
  /** Multiplier percentage on average ingredient usage per serving (100 = standard SOP, 110 = +10% usage/waste) */
  ingredientUsageFactorPct?: number;
  /** Optional per-menu simulated selling price overrides */
  menuPriceOverrides?: Record<string, number>;
}

const STOCK_UNIT_COSTS: Record<string, number> = {
  'stk-001': 18, // Fresh Milk Pasteurisasi: Rp18/ml (Rp18.000/L)
  'stk-002': 165, // House Blend Espresso: Rp165/gr (Rp165.000/kg)
  'stk-003': 30, // Sirup Gula Aren: Rp30/ml
  'stk-004': 260, // Aceh Gayo Single Origin: Rp260/gr
  'stk-005': 28, // Krimer Kental Manis / Evaporasi: Rp28/ml
  'stk-006': 2, // Es Batu Kristal Tube: Rp2/gr (Rp2.000/kg)
};

// Specific realistic ingredient profiles for menu items that share a fallback recipeId in catalog
const MENU_SPECIFIC_INGREDIENTS: Record<
  string,
  Array<{ name: string; amount: number; unit: string; unitCost: number }>
> = {
  'cokelat-klasik': [
    { name: 'Bubuk Kakao Jawa Pekat', amount: 25, unit: 'gr', unitCost: 175 },
    { name: 'Fresh Milk Pasteurisasi', amount: 130, unit: 'ml', unitCost: 18 },
    { name: 'Gula Cair & Krimer', amount: 20, unit: 'ml', unitCost: 28 },
    { name: 'Es Batu Kristal Tube', amount: 140, unit: 'gr', unitCost: 2 },
  ],
  'kopi-latte': [
    { name: 'Biji Espresso House Blend', amount: 20, unit: 'gr', unitCost: 165 },
    { name: 'Steamed Fresh Milk', amount: 150, unit: 'ml', unitCost: 18 },
  ],
  'matcha-latte': [
    { name: 'Bubuk Matcha Uji Premium', amount: 12, unit: 'gr', unitCost: 370 },
    { name: 'Fresh Milk Pasteurisasi', amount: 130, unit: 'ml', unitCost: 18 },
    { name: 'Simple Syrup Murni', amount: 15, unit: 'ml', unitCost: 22 },
    { name: 'Es Batu Kristal Tube', amount: 140, unit: 'gr', unitCost: 2 },
  ],
  'avocado-choco': [
    { name: 'Puree Alpukat Mentega', amount: 60, unit: 'gr', unitCost: 72 },
    { name: 'Saus Cokelat Pekat', amount: 25, unit: 'ml', unitCost: 95 },
    { name: 'Fresh Milk Pasteurisasi', amount: 90, unit: 'ml', unitCost: 18 },
    { name: 'Es Batu Kristal Tube', amount: 110, unit: 'gr', unitCost: 2 },
  ],
  'thai-tea': [
    { name: 'Daun Teh Thailand Racik', amount: 15, unit: 'gr', unitCost: 135 },
    { name: 'Susu Evaporasi & Kental', amount: 55, unit: 'ml', unitCost: 30 },
    { name: 'Es Batu Kristal Tube', amount: 150, unit: 'gr', unitCost: 2 },
  ],
};

// Branch sales weight per menu item (sums normalized inside calculation)
const BRANCH_MENU_MIX_WEIGHTS: Record<BranchName, Record<string, number>> = {
  Malang: {
    'kopi-susu': 30,
    americano: 16,
    'cokelat-klasik': 11,
    'kopi-latte': 12,
    'matcha-latte': 10,
    'avocado-choco': 6,
    'v60-gayo': 9,
    'thai-tea': 6,
  },
  Batu: {
    'kopi-susu': 22,
    americano: 10,
    'cokelat-klasik': 15,
    'kopi-latte': 20,
    'matcha-latte': 13,
    'avocado-choco': 5,
    'v60-gayo': 11,
    'thai-tea': 4,
  },
  Surabaya: {
    'kopi-susu': 34,
    americano: 18,
    'cokelat-klasik': 8,
    'kopi-latte': 7,
    'matcha-latte': 9,
    'avocado-choco': 10,
    'v60-gayo': 5,
    'thai-tea': 9,
  },
};

function resolveIngredientUnitCost(
  name: string,
  unit: string,
  linkedStockId?: string
): number {
  if (linkedStockId && STOCK_UNIT_COSTS[linkedStockId] !== undefined) {
    return STOCK_UNIT_COSTS[linkedStockId];
  }
  const lower = name.toLowerCase();
  if (lower.includes('gayo') || lower.includes('single origin')) return 260;
  if (lower.includes('kopi') || lower.includes('espresso') || lower.includes('biji'))
    return 165;
  if (lower.includes('matcha')) return 370;
  if (lower.includes('cokelat') || lower.includes('kakao')) return 170;
  if (lower.includes('alpukat') || lower.includes('avocado')) return 72;
  if (lower.includes('milk') || lower.includes('susu')) return 18;
  if (lower.includes('pandan')) return 36;
  if (lower.includes('aren') || lower.includes('sirup')) return 30;
  if (lower.includes('krimer')) return 28;
  if (lower.includes('teh')) return 135;
  if (lower.includes('es ')) return 2;
  if (lower.includes('air')) return 2;

  const u = unit.toLowerCase();
  if (u === 'gr' || u === 'g') return 90;
  if (u === 'ml') return 22;
  return 150;
}

export function extractMenuIngredientLines(
  menuItem: MenuItem,
  recipes: Recipe[]
): IngredientCostLine[] {
  const specific = MENU_SPECIFIC_INGREDIENTS[menuItem.id];
  if (specific) {
    return specific.map((item) => ({
      name: item.name,
      amount: item.amount,
      unit: item.unit,
      unitCost: item.unitCost,
      subtotalCost: Math.round(item.amount * item.unitCost),
    }));
  }

  const recipe = recipes.find((r) => r.id === menuItem.recipeId);
  if (recipe && recipe.ingredients.length > 0) {
    return recipe.ingredients.map((ing) => {
      const parsedAmount = parseFloat(ing.amount.replace(',', '.'));
      const amount = Number.isFinite(parsedAmount) && parsedAmount > 0 ? parsedAmount : 1;
      const unitCost = resolveIngredientUnitCost(
        ing.name,
        ing.unit,
        ing.linkedStockId
      );
      return {
        name: ing.name,
        amount,
        unit: ing.unit,
        unitCost,
        subtotalCost: Math.round(amount * unitCost),
      };
    });
  }

  return [
    {
      name: 'Racikan Bahan Standar',
      amount: 1,
      unit: 'porsi',
      unitCost: Math.round(menuItem.price * 0.34),
      subtotalCost: Math.round(menuItem.price * 0.34),
    },
  ];
}

export function buildBranchMarginReport(
  branch: BranchName,
  period: ReportPeriod,
  activeBranch: BranchName,
  menuItems: MenuItem[],
  recipes: Recipe[],
  queueOrders: QueueOrder[],
  stockItems: StockItem[],
  simulation: MarginSimulationInput = {}
): BranchMarginReport {
  const snapshot = buildBranchSnapshot(
    branch,
    period,
    activeBranch,
    queueOrders,
    recipes,
    stockItems
  );
  const usageRows = buildIngredientUsageByBranch(
    activeBranch,
    queueOrders,
    stockItems
  );

  const avgIngredientUsagePct =
    usageRows.length > 0
      ? Number(
          (
            usageRows.reduce((sum, r) => sum + r[branch], 0) / usageRows.length
          ).toFixed(1)
        )
      : 65;

  // Baseline wastage/over-pour drift from branch ingredient usage pressure (~0.97 to ~1.05)
  const branchPressureMultiplier =
    1 + ((avgIngredientUsagePct - 65) * 0.0018);

  const userUsageFactor =
    (simulation.ingredientUsageFactorPct ?? 100) / 100;
  const usageEfficiencyFactor = Number(
    (branchPressureMultiplier * userUsageFactor).toFixed(4)
  );

  const priceDeltaFactor = 1 + (simulation.priceAdjustmentPct ?? 0) / 100;
  const packagingBase =
    branch === 'Surabaya' ? 1050 : branch === 'Batu' ? 850 : 900;

  const mixWeights = BRANCH_MENU_MIX_WEIGHTS[branch];
  const rawWeights = menuItems.map((m) => mixWeights[m.id] ?? 8);
  const weightSum = rawWeights.reduce((s, w) => s + w, 0) || 1;

  // Allocate exact totalCups across menu items proportionally
  const totalCupsTarget = Math.max(1, snapshot.totalCups);
  let allocatedCups = 0;
  const cupAllocations = menuItems.map((_, idx) => {
    if (idx === menuItems.length - 1) {
      return Math.max(1, totalCupsTarget - allocatedCups);
    }
    const count = Math.max(
      1,
      Math.round((rawWeights[idx] / weightSum) * totalCupsTarget)
    );
    allocatedCups += count;
    return count;
  });

  const menuBreakdown: MenuMarginItem[] = menuItems.map((item, idx) => {
    const rawLines = extractMenuIngredientLines(item, recipes);
    const adjustedLines = rawLines.map((line) => ({
      ...line,
      subtotalCost: Math.round(line.subtotalCost * usageEfficiencyFactor),
    }));

    const baseIngredientCost = rawLines.reduce(
      (s, l) => s + l.subtotalCost,
      0
    );
    const adjustedIngredientCost = adjustedLines.reduce(
      (s, l) => s + l.subtotalCost,
      0
    );
    const packagingCost =
      item.id === 'kopi-latte' ? packagingBase + 100 : packagingBase;
    const totalCogsPerCup = adjustedIngredientCost + packagingCost;

    const overridden = simulation.menuPriceOverrides?.[item.id];
    const effectivePrice = Math.max(
      1000,
      Math.round(
        (overridden !== undefined ? overridden : item.price) * priceDeltaFactor
      )
    );

    const grossProfitPerCup = effectivePrice - totalCogsPerCup;
    const marginPct =
      effectivePrice > 0
        ? Number(((grossProfitPerCup / effectivePrice) * 100).toFixed(1))
        : 0;

    const estimatedCupsSold = cupAllocations[idx];
    const estimatedRevenue = effectivePrice * estimatedCupsSold;
    const estimatedTotalCost = totalCogsPerCup * estimatedCupsSold;
    const estimatedTotalProfit = estimatedRevenue - estimatedTotalCost;

    return {
      menuItemId: item.id,
      name: item.name,
      category: item.category,
      catalogPrice: item.price,
      effectivePrice,
      baseIngredientCost,
      adjustedIngredientCost,
      packagingCost,
      totalCogsPerCup,
      grossProfitPerCup,
      marginPct,
      estimatedCupsSold,
      estimatedRevenue,
      estimatedTotalCost,
      estimatedTotalProfit,
      ingredientBreakdown: adjustedLines,
    };
  });

  const totalCupsSold = menuBreakdown.reduce(
    (s, m) => s + m.estimatedCupsSold,
    0
  );
  const totalRevenue = menuBreakdown.reduce(
    (s, m) => s + m.estimatedRevenue,
    0
  );
  const totalIngredientCost = menuBreakdown.reduce(
    (s, m) => s + m.estimatedTotalCost,
    0
  );
  const estimatedGrossProfit = totalRevenue - totalIngredientCost;
  const grossMarginPct =
    totalRevenue > 0
      ? Number(((estimatedGrossProfit / totalRevenue) * 100).toFixed(1))
      : 0;

  const avgSellingPrice =
    totalCupsSold > 0 ? Math.round(totalRevenue / totalCupsSold) : 0;
  const avgCostPerCup =
    totalCupsSold > 0 ? Math.round(totalIngredientCost / totalCupsSold) : 0;
  const avgProfitPerCup = avgSellingPrice - avgCostPerCup;

  const sortedByMargin = [...menuBreakdown].sort(
    (a, b) => b.marginPct - a.marginPct
  );

  return {
    branch,
    period,
    avgIngredientUsagePct,
    usageEfficiencyFactor,
    totalCupsSold,
    avgSellingPrice,
    avgCostPerCup,
    avgProfitPerCup,
    totalRevenue,
    totalIngredientCost,
    estimatedGrossProfit,
    grossMarginPct,
    topMarginMenu: sortedByMargin[0],
    lowestMarginMenu: sortedByMargin[sortedByMargin.length - 1],
    menuBreakdown,
  };
}
