import test from 'node:test';
import assert from 'node:assert/strict';
import { canAccessScreen, getRequiredRoleLabel } from '../auth/accounts';
import { buildBranchSnapshot, getPeriodMultiplier } from './ownerReportData';
import { INITIAL_QUEUE_ORDERS, INITIAL_RECIPES, INITIAL_STOCK_ITEMS } from './initialData';

test('owner-dashboard is strictly restricted to Bos role', () => {
  assert.equal(canAccessScreen('Bos', 'owner-dashboard'), true);
  assert.equal(canAccessScreen('Kasir', 'owner-dashboard'), false);
  assert.equal(canAccessScreen('Barista', 'owner-dashboard'), false);
  assert.equal(getRequiredRoleLabel('owner-dashboard'), 'Bos');
});

test('getPeriodMultiplier scales consistently across periods', () => {
  assert.equal(getPeriodMultiplier('today').factor, 1);
  assert.equal(getPeriodMultiplier('week').factor, 6.4);
  assert.equal(getPeriodMultiplier('month').factor, 26.5);
});

test('buildBranchSnapshot produces metrics for Malang, Batu, and Surabaya', () => {
  const branches = ['Malang', 'Batu', 'Surabaya'] as const;
  for (const branch of branches) {
    const snap = buildBranchSnapshot(
      branch,
      'today',
      'Malang',
      INITIAL_QUEUE_ORDERS,
      INITIAL_RECIPES,
      INITIAL_STOCK_ITEMS
    );
    assert.equal(snap.branch, branch);
    assert.ok(snap.revenue > 0);
    assert.ok(snap.barista.stations.length >= 3);
    assert.ok(snap.components.length >= 4);
    assert.equal(
      snap.cashier.paymentSplit.qrisPct +
        snap.cashier.paymentSplit.cashPct +
        snap.cashier.paymentSplit.edcPct,
      100
    );
  }
});
