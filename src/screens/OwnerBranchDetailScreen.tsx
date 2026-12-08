import React from 'react';
import {
  BranchName,
  MenuItem,
  QueueOrder,
  Recipe,
  ScreenId,
  StaffSession,
  StockItem,
} from '../types';
import { OwnerSectionKey } from '../components/OwnerPageHeader';
import { OwnerDashboardScreen } from './OwnerDashboardScreen';

interface OwnerBranchDetailScreenProps {
  session: StaffSession;
  branch: BranchName;
  menuItems: MenuItem[];
  queueOrders: QueueOrder[];
  recipes: Recipe[];
  stockItems: StockItem[];
  onChangeBranchScope: (scope: 'all' | BranchName) => void;
  onChangeSection: (section: OwnerSectionKey) => void;
  onSwitchBranchAndGo: (branch: BranchName, target: ScreenId) => void;
  onNavigate: (screen: ScreenId) => void;
}

export const OwnerBranchDetailScreen: React.FC<
  OwnerBranchDetailScreenProps
> = ({
  session,
  branch,
  menuItems,
  queueOrders,
  recipes,
  stockItems,
  onChangeBranchScope,
  onChangeSection,
  onSwitchBranchAndGo,
  onNavigate,
}) => {
  return (
    <OwnerDashboardScreen
      session={session}
      branchScope={branch}
      menuItems={menuItems}
      queueOrders={queueOrders}
      recipes={recipes}
      stockItems={stockItems}
      onChangeBranchScope={onChangeBranchScope}
      onChangeSection={onChangeSection}
      onSwitchBranchAndGo={onSwitchBranchAndGo}
      onNavigate={onNavigate}
    />
  );
};
