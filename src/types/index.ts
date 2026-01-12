// Market Types
export interface Market {
  id: string;
  marketNumber: string;
  mgmtNumber: string;
  account: string;
  location: string;
  provider: string;
  providerConfig: string;
  active: boolean;
  hasPriceTags: boolean;
  applyFeeToTopUps: boolean;
  creditCardFee: number;
  creditCardFeePercent: number;
  lastVdiMarketPush: string;
  lastVdiProductPush: string;
  lastSaleReceived: string;
  vdiProductsInQueue: number;
  region: Region;
}

export type Region = 'all' | 'north' | 'south' | 'east' | 'west';

// Point of Sale Asset Types
export interface PosAsset {
  id: string;
  marketId: string;
  assetNumber: string;
  kioskId: string;
  serialNumber: string;
  category: string;
  model: string;
  active: boolean;
  isCash: boolean;
}

// Account 
export interface Account {
  id: string;
  name: string;
  markets: Market[];
}

// Operator
export interface Operator {
  id: string;
  name: string;
  accounts: Account[];
}

//Company 
export type Company = Account;


export interface SidebarState {
  isCollapsed: boolean;
  expandedOperators: string[];
  selectedAccountId: string | null;
}

export interface PanelState {
  selectedMarketId: string | null;
  activeTab: 'markets' | 'assets';
  regionFilter: Region;
  includeInactive: boolean;
}

// Form Types
export interface MarketFormData {
  mgmtNumber: string;
  account: string;
  location: string;
  provider: string;
  providerConfig: string;
  active: boolean;
  hasPriceTags: boolean;
  applyFeeToTopUps: boolean;
  creditCardFee: number;
  creditCardFeePercent: number;
}

export interface AssetFormData {
  assetNumber: string;
  kioskId: string;
  serialNumber: string;
  category: string;
  model: string;
  active: boolean;
  isCash: boolean;
}

// Notification Types
export type NotificationType = 'success' | 'error' | 'info' | 'warning';

export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
}
