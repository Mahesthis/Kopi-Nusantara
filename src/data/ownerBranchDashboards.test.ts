import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canAccessPos,
  canAccessScreen,
  canAddStock,
  getRequiredRoleLabel,
} from '../auth/accounts';
import {
  buildAllBranchInventory,
  buildAllBranchOrders,
} from './ownerBranchDashboards';
import { INITIAL_QUEUE_ORDERS, INITIAL_STOCK_ITEMS } from './initialData';

test('owner-orders, owner-inventory, and owner-branch are strictly restricted to Bos role', () => {
  assert.equal(canAccessScreen('Bos', 'owner-orders'), true);
  assert.equal(canAccessScreen('Bos', 'owner-inventory'), true);
  assert.equal(canAccessScreen('Bos', 'owner-branch'), true);
  assert.equal(canAccessScreen('Kasir', 'owner-orders'), false);
  assert.equal(canAccessScreen('Kasir', 'owner-inventory'), false);
  assert.equal(canAccessScreen('Kasir', 'owner-branch'), false);
  assert.equal(canAccessScreen('Barista', 'owner-orders'), false);
  assert.equal(canAccessScreen('Barista', 'owner-inventory'), false);
  assert.equal(canAccessScreen('Barista', 'owner-branch'), false);
  assert.equal(getRequiredRoleLabel('owner-orders'), 'Bos');
  assert.equal(getRequiredRoleLabel('owner-inventory'), 'Bos');
  assert.equal(getRequiredRoleLabel('owner-branch'), 'Bos');
});

test('Bos cannot access Kasir POS or Tambah Stok while Kasir and Barista keep their permissions', () => {
  assert.equal(canAccessScreen('Bos', 'pos-input'), false);
  assert.equal(canAccessScreen('Bos', 'order-summary'), false);
  assert.equal(canAccessScreen('Bos', 'add-stock'), false);
  assert.equal(canAccessPos('Bos'), false);
  assert.equal(canAddStock('Bos'), false);

  assert.equal(canAccessPos('Kasir'), true);
  assert.equal(canAccessScreen('Kasir', 'pos-input'), true);
  assert.equal(canAddStock('Kasir'), true);
  assert.equal(canAddStock('Barista'), true);
  assert.equal(canAccessScreen('Barista', 'add-stock'), true);
});

test('buildAllBranchOrders returns data for all 3 branches and binds live orders to activeBranch', () => {
  const customOrders = [
    ...INITIAL_QUEUE_ORDERS,
    {
      ...INITIAL_QUEUE_ORDERS[0],
      id: 'q-extra-99',
      orderNumber: '#099',
      title: 'Pesanan Baru Test',
    },
  ];
  const result = buildAllBranchOrders('Batu', customOrders);
  assert.equal(result.length, 3);
  const batu = result.find((b) => b.branch === 'Batu');
  const malang = result.find((b) => b.branch === 'Malang');
  assert.ok(batu && malang);
  assert.equal(batu.isActiveBranch, true);
  assert.equal(batu.orders.length, customOrders.length);
  assert.equal(malang.isActiveBranch, false);
  assert.ok(malang.orders.length > 0);
});

test('buildAllBranchInventory returns data for all 3 branches and binds live stock to activeBranch', () => {
  const result = buildAllBranchInventory('Surabaya', INITIAL_STOCK_ITEMS);
  assert.equal(result.length, 3);
  const sby = result.find((b) => b.branch === 'Surabaya');
  const batu = result.find((b) => b.branch === 'Batu');
  assert.ok(sby && batu);
  assert.equal(sby.isActiveBranch, true);
  assert.equal(sby.totalItems, INITIAL_STOCK_ITEMS.length);
  assert.equal(batu.isActiveBranch, false);
  assert.ok(batu.items.length > 0);
});
