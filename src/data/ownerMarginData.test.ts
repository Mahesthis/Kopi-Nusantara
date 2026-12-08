import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_MENU_ITEMS,
  INITIAL_QUEUE_ORDERS,
  INITIAL_RECIPES,
  INITIAL_STOCK_ITEMS,
} from './initialData';
import {
  buildBranchMarginReport,
  extractMenuIngredientLines,
} from './ownerMarginData';

test('extractMenuIngredientLines resolves realistic ingredient cost breakdown per menu', () => {
  const kopiSusu = INITIAL_MENU_ITEMS.find((m) => m.id === 'kopi-susu')!;
  const lines = extractMenuIngredientLines(kopiSusu, INITIAL_RECIPES);
  assert.ok(lines.length >= 4);
  const sum = lines.reduce((s, l) => s + l.subtotalCost, 0);
  assert.ok(sum > 4000 && sum < kopiSusu.price);
});

test('buildBranchMarginReport computes consistent revenue, ingredient cost, and gross margin for all branches', () => {
  (['Malang', 'Batu', 'Surabaya'] as const).forEach((branch) => {
    const report = buildBranchMarginReport(
      branch,
      'today',
      'Malang',
      INITIAL_MENU_ITEMS,
      INITIAL_RECIPES,
      INITIAL_QUEUE_ORDERS,
      INITIAL_STOCK_ITEMS
    );

    assert.equal(report.branch, branch);
    assert.equal(
      report.estimatedGrossProfit,
      report.totalRevenue - report.totalIngredientCost
    );
    assert.ok(report.grossMarginPct > 45 && report.grossMarginPct < 80);
    assert.equal(report.menuBreakdown.length, INITIAL_MENU_ITEMS.length);
    assert.ok(report.topMarginMenu.marginPct >= report.lowestMarginMenu.marginPct);
  });
});

test('higher menu price increases margin while higher ingredient usage decreases margin', () => {
  const baseline = buildBranchMarginReport(
    'Malang',
    'today',
    'Malang',
    INITIAL_MENU_ITEMS,
    INITIAL_RECIPES,
    INITIAL_QUEUE_ORDERS,
    INITIAL_STOCK_ITEMS
  );

  const higherPrice = buildBranchMarginReport(
    'Malang',
    'today',
    'Malang',
    INITIAL_MENU_ITEMS,
    INITIAL_RECIPES,
    INITIAL_QUEUE_ORDERS,
    INITIAL_STOCK_ITEMS,
    { priceAdjustmentPct: 10 }
  );

  const higherUsage = buildBranchMarginReport(
    'Malang',
    'today',
    'Malang',
    INITIAL_MENU_ITEMS,
    INITIAL_RECIPES,
    INITIAL_QUEUE_ORDERS,
    INITIAL_STOCK_ITEMS,
    { ingredientUsageFactorPct: 115 }
  );

  assert.ok(higherPrice.grossMarginPct > baseline.grossMarginPct);
  assert.ok(higherPrice.estimatedGrossProfit > baseline.estimatedGrossProfit);
  assert.ok(higherUsage.totalIngredientCost > baseline.totalIngredientCost);
  assert.ok(higherUsage.grossMarginPct < baseline.grossMarginPct);
});

test('menuPriceOverrides updates targeted menu item margin and branch total profit', () => {
  const baseline = buildBranchMarginReport(
    'Surabaya',
    'today',
    'Malang',
    INITIAL_MENU_ITEMS,
    INITIAL_RECIPES,
    INITIAL_QUEUE_ORDERS,
    INITIAL_STOCK_ITEMS
  );

  const custom = buildBranchMarginReport(
    'Surabaya',
    'today',
    'Malang',
    INITIAL_MENU_ITEMS,
    INITIAL_RECIPES,
    INITIAL_QUEUE_ORDERS,
    INITIAL_STOCK_ITEMS,
    { menuPriceOverrides: { 'kopi-susu': 22000 } }
  );

  const baseItem = baseline.menuBreakdown.find((m) => m.menuItemId === 'kopi-susu')!;
  const customItem = custom.menuBreakdown.find((m) => m.menuItemId === 'kopi-susu')!;

  assert.equal(customItem.effectivePrice, 22000);
  assert.ok(customItem.marginPct > baseItem.marginPct);
  assert.ok(custom.estimatedGrossProfit > baseline.estimatedGrossProfit);
});
