import { useEffect, useMemo, useState } from 'react';
import {
  INITIAL_MENU_ITEMS,
  INITIAL_QUEUE_ORDERS,
  INITIAL_RECIPES,
  INITIAL_STOCK_ITEMS,
} from './data/initialData';
import {
  BranchName,
  CartEntry,
  MenuItem,
  OrderType,
  QueueOrder,
  QueueStatus,
  Recipe,
  ScreenId,
  StaffSession,
  StockItem,
} from './types';
import {
  canAccessPos,
  canAccessScreen,
  canAddRecipe,
  canAddStock,
  canDeleteStock,
  getRequiredRoleLabel,
} from './auth/accounts';
import { LoginScreen } from './screens/LoginScreen';
import { MainMenuScreen } from './screens/MainMenuScreen';
import { PosOrderScreen } from './screens/PosOrderScreen';
import { OrderSummaryScreen } from './screens/OrderSummaryScreen';
import { OrderQueueScreen } from './screens/OrderQueueScreen';
import { RecipeListScreen } from './screens/RecipeListScreen';
import { RecipeDetailScreen } from './screens/RecipeDetailScreen';
import { BrewGuideScreen } from './screens/BrewGuideScreen';
import { AddRecipeScreen } from './screens/AddRecipeScreen';
import { InventoryListScreen } from './screens/InventoryListScreen';
import { EditStockScreen } from './screens/EditStockScreen';
import { AddStockScreen } from './screens/AddStockScreen';
import { OwnerDashboardScreen } from './screens/OwnerDashboardScreen';
import { OwnerBranchDetailScreen } from './screens/OwnerBranchDetailScreen';
import { OwnerOrdersDashboardScreen } from './screens/OwnerOrdersDashboardScreen';
import { OwnerInventoryDashboardScreen } from './screens/OwnerInventoryDashboardScreen';
import { OwnerSectionKey } from './components/OwnerPageHeader';

const INITIAL_CART: Record<string, CartEntry> = {
  'kopi-susu': {
    menuItemId: 'kopi-susu',
    name: 'Es Kopi Susu Nusantara',
    price: 18000,
    qty: 2,
    variant: '1x ICED • Aren Organik',
    note: '',
  },
  'cokelat-klasik': {
    menuItemId: 'cokelat-klasik',
    name: 'Es Cokelat Klasik',
    price: 20000,
    qty: 1,
    variant: '1x ICED • Signature Cocoa',
    note: 'Sedikit gula, es normal',
  },
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('login');
  const [staffSession, setStaffSession] = useState<StaffSession | null>(null);
  const [authBanner, setAuthBanner] = useState<string | null>(null);

  const [menuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);
  const [cart, setCart] = useState<Record<string, CartEntry>>(INITIAL_CART);
  const [orderType, setOrderType] = useState<OrderType>('dinein');
  const [customerName, setCustomerName] = useState<string>('Budi Santoso');
  const [queueNumber, setQueueNumber] = useState<string>('#026');
  const [generalNote, setGeneralNote] = useState<string>('');

  const [queueOrders, setQueueOrders] =
    useState<QueueOrder[]>(INITIAL_QUEUE_ORDERS);
  const [recipes, setRecipes] = useState<Recipe[]>(INITIAL_RECIPES);
  const [selectedRecipeId, setSelectedRecipeId] = useState<string>(
    INITIAL_RECIPES[0].id
  );
  const [stockItems, setStockItems] =
    useState<StockItem[]>(INITIAL_STOCK_ITEMS);
  const [editingStockId, setEditingStockId] = useState<string>(
    INITIAL_STOCK_ITEMS[0].id
  );
  const [ownerScopeBranch, setOwnerScopeBranch] = useState<'all' | BranchName>(
    'all'
  );
  const [stockEditReturnScreen, setStockEditReturnScreen] =
    useState<ScreenId>('inventory-list');
  const [recipeReturnScreen, setRecipeReturnScreen] =
    useState<ScreenId>('main-menu');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentScreen]);

  const activeQueueCount = useMemo(
    () => queueOrders.filter((o) => o.status !== 'done').length,
    [queueOrders]
  );

  const expiringStockCount = useMemo(
    () =>
      stockItems.filter(
        (s) =>
          (s.expiryUnit === 'Hari' && s.expiryDays <= 2) ||
          s.expiryUnit === 'Jam'
      ).length,
    [stockItems]
  );

  const selectedRecipe = useMemo(
    () => recipes.find((r) => r.id === selectedRecipeId) || recipes[0],
    [recipes, selectedRecipeId]
  );

  const editingStockItem = useMemo(
    () => stockItems.find((s) => s.id === editingStockId) || stockItems[0],
    [stockItems, editingStockId]
  );

  const showAuthNotice = (message: string) => {
    setAuthBanner(message);
    setTimeout(() => setAuthBanner(null), 2800);
  };

  const handleLoginSuccess = (session: StaffSession) => {
    setStaffSession(session);
    setAuthBanner(null);
    setOwnerScopeBranch('all');
    setStockEditReturnScreen('inventory-list');
    setRecipeReturnScreen('main-menu');
    setCurrentScreen('main-menu');
  };

  const handleLogout = () => {
    setStaffSession(null);
    setAuthBanner(null);
    setOwnerScopeBranch('all');
    setStockEditReturnScreen('inventory-list');
    setRecipeReturnScreen('main-menu');
    setCurrentScreen('login');
  };

  const handleChangeActiveBranch = (branch: BranchName) => {
    setStaffSession((prev) => {
      if (!prev || prev.role !== 'Bos') return prev;
      return { ...prev, activeBranch: branch };
    });
  };

  const handleChangeOwnerBranchScope = (scope: 'all' | BranchName) => {
    setOwnerScopeBranch(scope);
    if (scope !== 'all') {
      handleChangeActiveBranch(scope);
    }
    if (currentScreen === 'owner-dashboard' && scope !== 'all') {
      setCurrentScreen('owner-branch');
    } else if (currentScreen === 'owner-branch' && scope === 'all') {
      setCurrentScreen('owner-dashboard');
    }
  };

  const handleChangeOwnerSection = (section: OwnerSectionKey) => {
    if (section === 'orders') {
      setCurrentScreen('owner-orders');
    } else if (section === 'inventory') {
      setCurrentScreen('owner-inventory');
    } else {
      setCurrentScreen(
        ownerScopeBranch === 'all' ? 'owner-dashboard' : 'owner-branch'
      );
    }
  };

  const handleSwitchBranchAndGo = (branch: BranchName, target: ScreenId) => {
    if (!staffSession || staffSession.role !== 'Bos') return;
    setStaffSession((prev) => {
      if (!prev || prev.role !== 'Bos') return prev;
      return { ...prev, activeBranch: branch };
    });
    if (!canAccessScreen(staffSession.role, target)) {
      showAuthNotice(
        `Akses ditolak: fitur ini memerlukan otorisasi ${getRequiredRoleLabel(target)}.`
      );
      return;
    }
    if (
      target === 'owner-branch' ||
      target === 'owner-orders' ||
      target === 'owner-inventory'
    ) {
      setOwnerScopeBranch(branch);
    }
    setCurrentScreen(target);
  };

  const handleOpenOwnerBranchPage = (branch: BranchName) => {
    handleSwitchBranchAndGo(branch, 'owner-branch');
  };

  const handleSwitchBranchAndEditStock = (
    branch: BranchName,
    stockId: string
  ) => {
    if (!staffSession || staffSession.role !== 'Bos') return;
    setStaffSession((prev) => {
      if (!prev || prev.role !== 'Bos') return prev;
      return { ...prev, activeBranch: branch };
    });
    setOwnerScopeBranch(branch);
    setStockEditReturnScreen(currentScreen);
    setEditingStockId(stockId);
    setCurrentScreen('edit-stock');
  };

  const handleNavigate = (screen: ScreenId) => {
    if (screen === 'login') {
      handleLogout();
      return;
    }
    if (!staffSession) {
      setCurrentScreen('login');
      return;
    }
    if (!canAccessScreen(staffSession.role, screen)) {
      showAuthNotice(
        `Akses ditolak: fitur ini memerlukan otorisasi ${getRequiredRoleLabel(screen)}.`
      );
      return;
    }
    const isCurrentlyOwnerScreen =
      currentScreen === 'owner-dashboard' ||
      currentScreen === 'owner-branch' ||
      currentScreen === 'owner-orders' ||
      currentScreen === 'owner-inventory';

    if (
      currentScreen === 'main-menu' &&
      (screen === 'owner-dashboard' ||
        screen === 'owner-orders' ||
        screen === 'owner-inventory')
    ) {
      setOwnerScopeBranch('all');
    }

    if (screen === 'recipe-list') {
      if (isCurrentlyOwnerScreen) {
        setRecipeReturnScreen(currentScreen);
      } else if (currentScreen === 'main-menu') {
        setRecipeReturnScreen('main-menu');
      }
    }

    setCurrentScreen(screen);
  };

  const handleUpdateCartQty = (item: MenuItem, delta: number) => {
    setCart((prev) => {
      const existing = prev[item.id];
      const nextQty = Math.max(0, (existing?.qty || 0) + delta);
      if (nextQty === 0) {
        const copy = { ...prev };
        delete copy[item.id];
        return copy;
      }
      return {
        ...prev,
        [item.id]: {
          menuItemId: item.id,
          name: item.name,
          price: item.price,
          qty: nextQty,
          variant: item.variantHint,
          note: existing?.note || '',
        },
      };
    });
  };

  const handleUpdateCartItemQtyById = (menuItemId: string, delta: number) => {
    setCart((prev) => {
      const existing = prev[menuItemId];
      if (!existing) return prev;
      const nextQty = Math.max(0, existing.qty + delta);
      if (nextQty === 0) {
        const copy = { ...prev };
        delete copy[menuItemId];
        return copy;
      }
      return {
        ...prev,
        [menuItemId]: { ...existing, qty: nextQty },
      };
    });
  };

  const handleUpdateItemNote = (menuItemId: string, note: string) => {
    setCart((prev) => {
      const existing = prev[menuItemId];
      if (!existing) return prev;
      return {
        ...prev,
        [menuItemId]: { ...existing, note },
      };
    });
  };

  const handleCompletePayment = (paymentMethod: string) => {
    const entries = Object.values(cart).filter((i) => i.qty > 0);
    if (entries.length === 0) return;

    const leadEntry = entries[0];
    const leadMenu = menuItems.find((m) => m.id === leadEntry.menuItemId);
    const totalCupCount = entries.reduce((sum, e) => sum + e.qty, 0);
    const summaryText = entries
      .map((e) => `${e.qty}x ${e.name}${e.note ? ` (${e.note})` : ''}`)
      .join(', ');

    const newOrder: QueueOrder = {
      id: `q-${Date.now()}`,
      orderNumber: queueNumber,
      channel:
        orderType === 'dinein'
          ? 'Dine In'
          : orderType === 'takeaway'
          ? 'Takeaway'
          : 'Delivery',
      tableOrSource:
        orderType === 'dinein'
          ? 'Meja #04'
          : orderType === 'takeaway'
          ? 'Pickup Counter'
          : 'Online Courier',
      customerOrDriver: `Pelanggan: ${customerName || 'Tamu'}`,
      status: 'priority',
      priorityBanner: 'PESANAN BARU',
      waitLabel: 'Baru masuk',
      estimateLabel: 'Estimasi 2 mnt',
      title:
        entries.length > 1
          ? `${leadEntry.name} +${entries.length - 1} Menu`
          : leadEntry.name,
      subtitle: `${totalCupCount} Cup • ${paymentMethod}`,
      description: generalNote
        ? `${summaryText} — Catatan: ${generalNote}`
        : summaryText,
      image: leadMenu?.image || INITIAL_MENU_ITEMS[0].image,
      metrics: [
        { label: 'Total Cup', value: `${totalCupCount}` },
        { label: 'Metode', value: paymentMethod.split(' ')[0] },
        { label: 'Antrean', value: queueNumber },
      ],
      statusNote: 'Menunggu Racik',
      recipeId: leadMenu?.recipeId || 'es-kopi-susu-nusantara',
      isUrgent: true,
    };

    setQueueOrders((prev) => [newOrder, ...prev]);

    const parsedNum = parseInt(queueNumber.replace(/\D/g, ''), 10);
    const nextNum = Number.isFinite(parsedNum) ? parsedNum + 1 : 27;
    setQueueNumber(`#${String(nextNum).padStart(3, '0')}`);
    setCart({});
    setGeneralNote('');
  };

  const handleUpdateOrderStatus = (
    orderId: string,
    nextStatus: QueueStatus
  ) => {
    setQueueOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        if (nextStatus === 'processing') {
          return {
            ...order,
            status: 'processing',
            priorityBanner: undefined,
            waitLabel: 'Berjalan 05 dtk',
            statusNote: 'Sedang diracik',
            isUrgent: false,
          };
        }
        if (nextStatus === 'done') {
          return {
            ...order,
            status: 'done',
            priorityBanner: undefined,
            waitLabel: 'Siap dijemput',
            estimateLabel: 'Baru selesai',
            statusNote: 'Di Bar Pickup',
            isUrgent: false,
          };
        }
        return {
          ...order,
          status: 'priority',
          priorityBanner: 'PRIORITAS',
          statusNote: 'Menunggu Racik',
        };
      })
    );
  };

  const handleOpenBrewGuideFromQueue = (recipeId?: string) => {
    if (recipeId && recipes.some((r) => r.id === recipeId)) {
      setSelectedRecipeId(recipeId);
    } else if (recipes[0]) {
      setSelectedRecipeId(recipes[0].id);
    }
    handleNavigate('brew-guide');
  };

  const handleToggleBookmark = (recipeId: string) => {
    setRecipes((prev) =>
      prev.map((r) =>
        r.id === recipeId ? { ...r, isBookmarked: !r.isBookmarked } : r
      )
    );
  };

  const handleSelectRecipe = (recipeId: string) => {
    setSelectedRecipeId(recipeId);
    handleNavigate('recipe-detail');
  };

  const handleSaveRecipe = (newRecipe: Recipe) => {
    if (!staffSession || !canAddRecipe(staffSession.role)) {
      showAuthNotice('Penambahan resep baru memerlukan otorisasi Bos.');
      return;
    }
    setRecipes((prev) => [newRecipe, ...prev]);
    setSelectedRecipeId(newRecipe.id);
    setCurrentScreen('recipe-list');
  };

  const handleEditStock = (stockId: string) => {
    setStockEditReturnScreen('inventory-list');
    setEditingStockId(stockId);
    handleNavigate('edit-stock');
  };

  const handleSaveStock = (updated: StockItem) => {
    setStockItems((prev) =>
      prev.map((s) => (s.id === updated.id ? updated : s))
    );
    setCurrentScreen(stockEditReturnScreen);
  };

  const handleDeleteStock = (stockId: string) => {
    if (!staffSession || !canDeleteStock(staffSession.role)) {
      showAuthNotice('Penghapusan stok memerlukan otorisasi Bos.');
      return;
    }
    setStockItems((prev) => prev.filter((s) => s.id !== stockId));
    setCurrentScreen(stockEditReturnScreen);
  };

  const handleAddStock = (newItem: StockItem) => {
    if (!staffSession || !canAddStock(staffSession.role)) {
      showAuthNotice('Penambahan stok hanya tersedia untuk akun Barista atau Kasir.');
      return;
    }
    setStockItems((prev) => [newItem, ...prev]);
    setCurrentScreen('inventory-list');
  };

  if (!staffSession || currentScreen === 'login') {
    return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
  }

  const branchName = staffSession.activeBranch;
  const posAllowed = canAccessPos(staffSession.role);
  const addRecipeAllowed = canAddRecipe(staffSession.role);
  const addStockAllowed = canAddStock(staffSession.role);
  const deleteStockAllowed = canDeleteStock(staffSession.role);

  const renderScreen = () => {
    if (currentScreen === 'main-menu') {
      return (
        <MainMenuScreen
          session={staffSession}
          activeQueueCount={activeQueueCount}
          recipeCount={recipes.length}
          alertStockCount={expiringStockCount}
          onChangeActiveBranch={handleChangeActiveBranch}
          onOpenBranchPage={
            staffSession.role === 'Bos' ? handleOpenOwnerBranchPage : undefined
          }
          onNavigate={handleNavigate}
          onLogout={handleLogout}
        />
      );
    }

    if (currentScreen === 'owner-dashboard' && staffSession.role === 'Bos') {
      return (
        <OwnerDashboardScreen
          session={staffSession}
          branchScope={ownerScopeBranch}
          menuItems={menuItems}
          queueOrders={queueOrders}
          recipes={recipes}
          stockItems={stockItems}
          onChangeBranchScope={handleChangeOwnerBranchScope}
          onChangeSection={handleChangeOwnerSection}
          onSwitchBranchAndGo={handleSwitchBranchAndGo}
          onNavigate={handleNavigate}
        />
      );
    }

    if (currentScreen === 'owner-branch' && staffSession.role === 'Bos') {
      const targetBranch: BranchName =
        ownerScopeBranch === 'all' ? staffSession.activeBranch : ownerScopeBranch;
      return (
        <OwnerBranchDetailScreen
          session={staffSession}
          branch={targetBranch}
          menuItems={menuItems}
          queueOrders={queueOrders}
          recipes={recipes}
          stockItems={stockItems}
          onChangeBranchScope={handleChangeOwnerBranchScope}
          onChangeSection={handleChangeOwnerSection}
          onSwitchBranchAndGo={handleSwitchBranchAndGo}
          onNavigate={handleNavigate}
        />
      );
    }

    if (currentScreen === 'owner-orders' && staffSession.role === 'Bos') {
      return (
        <OwnerOrdersDashboardScreen
          session={staffSession}
          branchScope={ownerScopeBranch}
          queueOrders={queueOrders}
          onChangeBranchScope={handleChangeOwnerBranchScope}
          onChangeSection={handleChangeOwnerSection}
          onSwitchBranchAndGo={handleSwitchBranchAndGo}
          onNavigate={handleNavigate}
        />
      );
    }

    if (currentScreen === 'owner-inventory' && staffSession.role === 'Bos') {
      return (
        <OwnerInventoryDashboardScreen
          session={staffSession}
          branchScope={ownerScopeBranch}
          stockItems={stockItems}
          onChangeBranchScope={handleChangeOwnerBranchScope}
          onChangeSection={handleChangeOwnerSection}
          onSwitchBranchAndGo={handleSwitchBranchAndGo}
          onSwitchBranchAndEditStock={handleSwitchBranchAndEditStock}
          onNavigate={handleNavigate}
        />
      );
    }

    if (currentScreen === 'pos-input' && posAllowed) {
      return (
        <PosOrderScreen
          branchName={branchName}
          staffName={staffSession.name}
          menuItems={menuItems}
          cart={cart}
          orderType={orderType}
          customerName={customerName}
          queueNumber={queueNumber}
          activeQueueCount={activeQueueCount}
          onUpdateCartQty={handleUpdateCartQty}
          onChangeOrderType={setOrderType}
          onChangeCustomerName={setCustomerName}
          onChangeQueueNumber={setQueueNumber}
          onNavigate={handleNavigate}
        />
      );
    }

    if (currentScreen === 'order-summary' && posAllowed) {
      return (
        <OrderSummaryScreen
          branchName={branchName}
          cart={cart}
          orderType={orderType}
          customerName={customerName}
          queueNumber={queueNumber}
          generalNote={generalNote}
          onUpdateCartItemQty={handleUpdateCartItemQtyById}
          onUpdateItemNote={handleUpdateItemNote}
          onUpdateGeneralNote={setGeneralNote}
          onCompletePayment={handleCompletePayment}
          onNavigate={handleNavigate}
        />
      );
    }

    if (currentScreen === 'order-queue') {
      return (
        <OrderQueueScreen
          branchName={branchName}
          canOpenPos={posAllowed}
          orders={queueOrders}
          onUpdateOrderStatus={handleUpdateOrderStatus}
          onOpenBrewGuide={handleOpenBrewGuideFromQueue}
          onNavigate={handleNavigate}
        />
      );
    }

    if (currentScreen === 'recipe-list') {
      return (
        <RecipeListScreen
          branchName={branchName}
          canCreateRecipe={addRecipeAllowed}
          recipes={recipes}
          returnScreen={recipeReturnScreen}
          onToggleBookmark={handleToggleBookmark}
          onSelectRecipe={handleSelectRecipe}
          onNavigate={handleNavigate}
        />
      );
    }

    if (currentScreen === 'recipe-detail' && selectedRecipe) {
      return (
        <RecipeDetailScreen
          branchName={branchName}
          recipe={selectedRecipe}
          stockItems={stockItems}
          onNavigate={handleNavigate}
        />
      );
    }

    if (currentScreen === 'brew-guide' && selectedRecipe) {
      return (
        <BrewGuideScreen
          recipe={selectedRecipe}
          onFinishBrewing={() =>
            handleNavigate(
              staffSession.role === 'Bos' ? 'recipe-list' : 'order-queue'
            )
          }
          onNavigate={handleNavigate}
        />
      );
    }

    if (currentScreen === 'add-recipe' && addRecipeAllowed) {
      return (
        <AddRecipeScreen
          existingCount={recipes.length}
          onSaveRecipe={handleSaveRecipe}
          onNavigate={handleNavigate}
        />
      );
    }

    if (currentScreen === 'inventory-list') {
      return (
        <InventoryListScreen
          stockItems={stockItems}
          canAddStock={addStockAllowed}
          onEditStock={handleEditStock}
          onNavigate={handleNavigate}
        />
      );
    }

    if (currentScreen === 'edit-stock' && editingStockItem) {
      return (
        <EditStockScreen
          staffName={staffSession.name}
          canDelete={deleteStockAllowed}
          item={editingStockItem}
          totalStockCount={stockItems.length}
          expiringCount={expiringStockCount}
          returnScreen={stockEditReturnScreen}
          onSaveStock={handleSaveStock}
          onDeleteStock={handleDeleteStock}
          onNavigate={handleNavigate}
        />
      );
    }

    if (currentScreen === 'add-stock' && addStockAllowed) {
      return (
        <AddStockScreen
          staffName={staffSession.name}
          existingCount={stockItems.length}
          onAddStock={handleAddStock}
          onNavigate={handleNavigate}
        />
      );
    }

    return (
      <MainMenuScreen
        session={staffSession}
        activeQueueCount={activeQueueCount}
        recipeCount={recipes.length}
        alertStockCount={expiringStockCount}
        onChangeActiveBranch={handleChangeActiveBranch}
        onOpenBranchPage={
          staffSession.role === 'Bos' ? handleOpenOwnerBranchPage : undefined
        }
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      />
    );
  };

  return (
    <>
      {renderScreen()}
      {authBanner && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-[#93000a] text-white px-4 py-2.5 rounded-full text-xs font-semibold shadow-xl flex items-center gap-2 max-w-[90%]">
          <span className="material-symbols-outlined text-[16px]">lock</span>
          <span>{authBanner}</span>
        </div>
      )}
    </>
  );
}
