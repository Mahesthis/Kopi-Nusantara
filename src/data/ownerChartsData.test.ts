import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDailyOrderTrend,
  buildIngredientUsageByBranch,
} from './ownerChartsData';
import { INITIAL_QUEUE_ORDERS, INITIAL_STOCK_ITEMS } from './initialData';

test('buildDailyOrderTrend returns points per period and reflects live queue updates on activeBranch', () => {
  const todayBase = buildDailyOrderTrend(
    'today',
    'Malang',
    INITIAL_QUEUE_ORDERS
  );
  assert.equal(todayBase.length, 7);

  const extraOrders = [
    ...INITIAL_QUEUE_ORDERS,
    {
      ...INITIAL_QUEUE_ORDERS[0],
      id: 'q-live-1',
      orderNumber: '#099',
      status: 'priority' as const,
    },
    {
      ...INITIAL_QUEUE_ORDERS[0],
      id: 'q-live-2',
      orderNumber: '#100',
      status: 'done' as const,
    },
  ];
  const todayUpdated = buildDailyOrderTrend('today', 'Malang', extraOrders);
  const lastBase = todayBase[todayBase.length - 1];
  const lastUpdated = todayUpdated[todayUpdated.length - 1];
  assert.ok(lastUpdated.Malang > lastBase.Malang);
  assert.equal(lastUpdated.Surabaya, lastBase.Surabaya);

  const weekPoints = buildDailyOrderTrend('week', 'Batu', INITIAL_QUEUE_ORDERS);
  assert.equal(weekPoints.length, 7);
  const monthPoints = buildDailyOrderTrend(
    'month',
    'Surabaya',
    INITIAL_QUEUE_ORDERS
  );
  assert.equal(monthPoints.length, 4);
});

test('buildIngredientUsageByBranch computes bounded usage percentages for all 3 branches', () => {
  const usage = buildIngredientUsageByBranch(
    'Malang',
    INITIAL_QUEUE_ORDERS,
    INITIAL_STOCK_ITEMS
  );
  assert.equal(usage.length, 5);
  for (const row of usage) {
    assert.ok(row.Malang >= 12 && row.Malang <= 98);
    assert.ok(row.Batu >= 12 && row.Batu <= 98);
    assert.ok(row.Surabaya >= 12 && row.Surabaya <= 98);
    assert.ok(row.malangDetail.length > 0);
  }
});
