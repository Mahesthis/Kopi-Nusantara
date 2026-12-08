import { BranchName, ScreenId, StaffRole, StaffSession } from '../types';

interface PinAccount {
  id: string;
  pin: string;
  name: string;
  branch: BranchName;
}

interface EmailAccount {
  id: string;
  email: string;
  password: string;
  name: string;
  role: Extract<StaffRole, 'Kasir' | 'Bos'>;
  branch: BranchName | 'Semua Cabang';
  defaultActiveBranch: BranchName;
}

const BARISTA_PIN_ACCOUNTS: PinAccount[] = [
  {
    id: 'bar-malang',
    pin: '1234',
    name: 'Barista Malang',
    branch: 'Malang',
  },
  {
    id: 'bar-batu',
    pin: '2345',
    name: 'Barista Batu',
    branch: 'Batu',
  },
  {
    id: 'bar-surabaya',
    pin: '3456',
    name: 'Barista Surabaya',
    branch: 'Surabaya',
  },
];

const EMAIL_ACCOUNTS: EmailAccount[] = [
  {
    id: 'kasir-malang',
    email: 'kasirmalang@gmail.com',
    password: '12345678',
    name: 'Kasir Malang',
    role: 'Kasir',
    branch: 'Malang',
    defaultActiveBranch: 'Malang',
  },
  {
    id: 'kasir-batu',
    email: 'kasirbatu@gmail.com',
    password: '12345678',
    name: 'Kasir Batu',
    role: 'Kasir',
    branch: 'Batu',
    defaultActiveBranch: 'Batu',
  },
  {
    id: 'kasir-surabaya',
    email: 'kasirsurabaya@gmail.com',
    password: '12345678',
    name: 'Kasir Surabaya',
    role: 'Kasir',
    branch: 'Surabaya',
    defaultActiveBranch: 'Surabaya',
  },
  {
    id: 'owner-kopi',
    email: 'ownerkopi@gmail.com',
    password: '12345678',
    name: 'Owner Kopi (Bos)',
    role: 'Bos',
    branch: 'Semua Cabang',
    defaultActiveBranch: 'Malang',
  },
];

export function verifyBaristaPin(pin: string): StaffSession | null {
  const matched = BARISTA_PIN_ACCOUNTS.find((acc) => acc.pin === pin.trim());
  if (!matched) return null;
  return {
    id: matched.id,
    name: matched.name,
    role: 'Barista',
    branch: matched.branch,
    activeBranch: matched.branch,
  };
}

export function verifyEmailPassword(
  email: string,
  password: string
): StaffSession | null {
  const normalizedEmail = email.trim().toLowerCase();
  const matched = EMAIL_ACCOUNTS.find(
    (acc) => acc.email === normalizedEmail && acc.password === password
  );
  if (!matched) return null;
  return {
    id: matched.id,
    name: matched.name,
    role: matched.role,
    branch: matched.branch,
    activeBranch: matched.defaultActiveBranch,
    email: matched.email,
  };
}

const ROLE_ALLOWED_SCREENS: Record<StaffRole, ScreenId[]> = {
  Barista: [
    'login',
    'main-menu',
    'order-queue',
    'recipe-list',
    'recipe-detail',
    'brew-guide',
    'inventory-list',
    'edit-stock',
    'add-stock',
  ],
  Kasir: [
    'login',
    'main-menu',
    'pos-input',
    'order-summary',
    'order-queue',
    'recipe-list',
    'recipe-detail',
    'brew-guide',
    'inventory-list',
    'edit-stock',
    'add-stock',
  ],
  Bos: [
    'login',
    'main-menu',
    'order-queue',
    'recipe-list',
    'recipe-detail',
    'brew-guide',
    'add-recipe',
    'inventory-list',
    'edit-stock',
    'owner-dashboard',
    'owner-branch',
    'owner-orders',
    'owner-inventory',
  ],
};

export function canAccessScreen(role: StaffRole, screen: ScreenId): boolean {
  return ROLE_ALLOWED_SCREENS[role].includes(screen);
}

export function getRequiredRoleLabel(screen: ScreenId): string {
  if (
    screen === 'add-recipe' ||
    screen === 'owner-dashboard' ||
    screen === 'owner-branch' ||
    screen === 'owner-orders' ||
    screen === 'owner-inventory'
  ) {
    return 'Bos';
  }
  if (screen === 'pos-input' || screen === 'order-summary') {
    return 'Kasir';
  }
  if (screen === 'add-stock') {
    return 'Barista atau Kasir';
  }
  return 'Staf Terdaftar';
}

export function canAccessPos(role: StaffRole): boolean {
  return role === 'Kasir';
}

export function canAddStock(role: StaffRole): boolean {
  return role === 'Barista' || role === 'Kasir';
}

export function canAddRecipe(role: StaffRole): boolean {
  return role === 'Bos';
}

export function canDeleteStock(role: StaffRole): boolean {
  return role === 'Bos';
}
