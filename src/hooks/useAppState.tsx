import { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { Operator, Account, Market, PosAsset } from '@/types';
import { mockOperators, mockMarkets, mockPosAssets } from '@/data/mockData';

interface AppStateContextType {
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleSidebar: () => void;

  expandedOperators: string[];
  toggleOperator: (operatorId: string) => void;

  selectedAccountId: string | null;
  setSelectedAccountId: (id: string | null) => void;
  selectedMarketId: string | null;
  setSelectedMarketId: (id: string | null) => void;

  selectedCompanyId: string | null;
  setSelectedCompanyId: (id: string | null) => void;

  isAddMarketModalOpen: boolean;
  openAddMarketModal: () => void;
  closeAddMarketModal: () => void;
  isAddOperatorModalOpen: boolean;
  openAddOperatorModal: () => void;
  closeAddOperatorModal: () => void;
  isAddAccountModalOpen: boolean;
  openAddAccountModal: () => void;
  closeAddAccountModal: () => void;
  isAddAssetModalOpen: boolean;
  openAddAssetModal: () => void;
  closeAddAssetModal: () => void;

  operators: Operator[];
  markets: Market[];
  assets: PosAsset[];
  getSelectedAccount: () => Account | null;
  getSelectedMarket: () => Market | null;
  addMarket: (market: Partial<Market>) => void;
  deleteMarket: (marketId: string) => void;
  addOperator: (data: { name: string; parentId: string }) => void;
  addAccount: (data: { name: string; operatorId: string }) => void;
  addAsset: (asset: Partial<PosAsset>) => void;

  getSelectedCompany: () => Account | null;
}

const AppStateContext = createContext<AppStateContextType | null>(null);

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return context;
}

interface AppStateProviderProps {
  children: ReactNode;
}

export function AppStateProvider({ children }: AppStateProviderProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [expandedOperators, setExpandedOperators] = useState<string[]>(['op1']); // Nayax expanded by default

  const [selectedAccountId, setSelectedAccountId] = useState<string | null>(
    null
  );
  const [selectedMarketId, setSelectedMarketId] = useState<string | null>(null);

  const [isAddMarketModalOpen, setIsAddMarketModalOpen] = useState(false);
  const [isAddOperatorModalOpen, setIsAddOperatorModalOpen] = useState(false);
  const [isAddAccountModalOpen, setIsAddAccountModalOpen] = useState(false);
  const [isAddAssetModalOpen, setIsAddAssetModalOpen] = useState(false);

  const [operators, setOperators] = useState<Operator[]>(mockOperators);
  const [markets, setMarkets] = useState<Market[]>(mockMarkets);
  const [assets, setAssets] = useState<PosAsset[]>(mockPosAssets);

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed((prev) => !prev);
  }, []);

  const toggleOperator = useCallback((operatorId: string) => {
    setExpandedOperators((prev) =>
      prev.includes(operatorId)
        ? prev.filter((id) => id !== operatorId)
        : [...prev, operatorId]
    );
  }, []);

  const getSelectedAccount = useCallback((): Account | null => {
    if (!selectedAccountId) return null;
    for (const operator of operators) {
      const account = operator.accounts.find(
        (a: { id: string }) => a.id === selectedAccountId
      );
      if (account) return account;
    }
    return null;
  }, [selectedAccountId, operators]);

  const getSelectedMarket = useCallback((): Market | null => {
    if (!selectedMarketId) return null;
    return markets.find((m) => m.id === selectedMarketId) || null;
  }, [selectedMarketId, markets]);

  const openAddMarketModal = useCallback(() => {
    setIsAddMarketModalOpen(true);
  }, []);

  const closeAddMarketModal = useCallback(() => {
    setIsAddMarketModalOpen(false);
  }, []);

  const openAddOperatorModal = useCallback(() => {
    setIsAddOperatorModalOpen(true);
  }, []);

  const closeAddOperatorModal = useCallback(() => {
    setIsAddOperatorModalOpen(false);
  }, []);

  const openAddAccountModal = useCallback(() => {
    setIsAddAccountModalOpen(true);
  }, []);

  const closeAddAccountModal = useCallback(() => {
    setIsAddAccountModalOpen(false);
  }, []);

  const openAddAssetModal = useCallback(() => {
    setIsAddAssetModalOpen(true);
  }, []);

  const closeAddAssetModal = useCallback(() => {
    setIsAddAssetModalOpen(false);
  }, []);

  const addMarket = useCallback((marketData: Partial<Market>) => {
    const newMarket: Market = {
      id: `market-${Date.now()}`,
      marketNumber: marketData.marketNumber || '',
      mgmtNumber: marketData.mgmtNumber || '',
      account: marketData.account || '',
      location: marketData.location || '',
      provider: marketData.provider || '',
      providerConfig: '',
      active: marketData.active ?? true,
      hasPriceTags: marketData.hasPriceTags ?? false,
      applyFeeToTopUps: false,
      creditCardFee: marketData.creditCardFee ?? 0,
      creditCardFeePercent: marketData.creditCardFeePercent ?? 0,
      lastVdiMarketPush: '-',
      lastVdiProductPush: '-',
      lastSaleReceived: '-',
      vdiProductsInQueue: 0,
      region: 'north'
    };
    setMarkets((prev) => [newMarket, ...prev]);
  }, []);

  const deleteMarket = useCallback(
    (marketId: string) => {
      setMarkets((prev) => prev.filter((m) => m.id !== marketId));
      if (selectedMarketId === marketId) {
        setSelectedMarketId(null);
      }
    },
    [selectedMarketId]
  );

  const addOperator = useCallback(
    (data: { name: string; parentId: string }) => {
      const newOperator: Operator = {
        id: `op-${Date.now()}`,
        name: data.name,
        accounts: []
      };

      // Insert the new operator after its parent
      setOperators((prev) => {
        const parentIndex = prev.findIndex((op) => op.id === data.parentId);
        if (parentIndex === -1) return [...prev, newOperator];

        const newOperators = [...prev];
        newOperators.splice(parentIndex + 1, 0, newOperator);
        return newOperators;
      });

      setExpandedOperators((prev) => [...prev, newOperator.id]);
    },
    []
  );

  const addAccount = useCallback(
    (data: { name: string; operatorId: string }) => {
      const newAccount: Account = {
        id: `acc-${Date.now()}`,
        name: data.name,
        markets: []
      };

      setOperators((prev) =>
        prev.map((op) =>
          op.id === data.operatorId
            ? { ...op, accounts: [...op.accounts, newAccount] }
            : op
        )
      );

      setExpandedOperators((prev) =>
        prev.includes(data.operatorId) ? prev : [...prev, data.operatorId]
      );
      setSelectedAccountId(newAccount.id);
    },
    []
  );

  const addAsset = useCallback(
    (assetData: Partial<PosAsset>) => {
      const newAsset: PosAsset = {
        id: `asset-${Date.now()}`,
        marketId: assetData.marketId || selectedMarketId || '',
        assetNumber: assetData.assetNumber || '',
        kioskId: assetData.kioskId || '',
        serialNumber: assetData.serialNumber || '',
        category: assetData.category || '',
        model: assetData.model || '',
        active: assetData.active ?? true,
        isCash: assetData.isCash ?? false
      };
      setAssets((prev) => [newAsset, ...prev]);
    },
    [selectedMarketId]
  );

  return (
    <AppStateContext.Provider
      value={{
        sidebarCollapsed,
        setSidebarCollapsed,
        toggleSidebar,
        expandedOperators,
        toggleOperator,
        selectedAccountId,
        setSelectedAccountId,
        selectedMarketId,
        setSelectedMarketId,
        selectedCompanyId: selectedAccountId,
        setSelectedCompanyId: setSelectedAccountId,
        isAddMarketModalOpen,
        openAddMarketModal,
        closeAddMarketModal,
        isAddOperatorModalOpen,
        openAddOperatorModal,
        closeAddOperatorModal,
        isAddAccountModalOpen,
        openAddAccountModal,
        closeAddAccountModal,
        isAddAssetModalOpen,
        openAddAssetModal,
        closeAddAssetModal,
        operators,
        markets,
        assets,
        getSelectedAccount,
        getSelectedMarket,
        addMarket,
        deleteMarket,
        addOperator,
        addAccount,
        addAsset,
        getSelectedCompany: getSelectedAccount
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}
