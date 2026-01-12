import { useState } from 'react';
import type { ReactNode } from 'react';
import { Header } from './Header';
import { ActionBar } from './ActionBar';
import { AppSidebar } from './AppSidebar';
import { MobileSidebarDrawer } from './MobileSidebarDrawer';
import { useAppState } from '@/hooks/useAppState';
import { useResponsive } from '@/hooks/use-mobile';
import {
  MarketsListPanel,
  MarketDetailPanel,
  AddMarketModal,
  AddAssetModal
} from '@/components/markets';
import { AddOperatorModal, AddAccountModal } from '@/components/operators';
import type { Region } from '@/types';

interface MainLayoutProps {
  children?: ReactNode;
  showActionBar?: boolean;
  showSidebar?: boolean;
  showMarketsPanel?: boolean;
  showDetailPanel?: boolean;
}

type MobileView = 'markets' | 'detail';

export function MainLayout({
  children,
  showActionBar = true,
  showSidebar = true,
  showMarketsPanel = true,
  showDetailPanel = true
}: MainLayoutProps) {
  const { isMobileOrTablet, isDesktop } = useResponsive();
  const {
    selectedMarketId,
    selectedCompanyId,
    isAddMarketModalOpen,
    closeAddMarketModal,
    isAddOperatorModalOpen,
    closeAddOperatorModal,
    isAddAccountModalOpen,
    closeAddAccountModal,
    isAddAssetModalOpen,
    closeAddAssetModal,
    addMarket
  } = useAppState();

  const [sidebarDrawerOpen, setSidebarDrawerOpen] = useState(false);
  const [mobileView, setMobileView] = useState<MobileView>('markets');
  const [regionFilter, setRegionFilter] = useState<Region>('all');

  const handleMarketAdded = (marketData: any) => {
    addMarket(marketData);
  };

  const handleMarketSelected = () => {
    if (isMobileOrTablet) {
      setMobileView('detail');
    }
  };

  const handleBackToMarkets = () => {
    setMobileView('markets');
  };

  const handleBackToCompanies = () => {
    setSidebarDrawerOpen(true);
  };

  return (
    <div className="min-h-screen h-screen flex flex-col bg-background overflow-x-hidden">
      <Header onSidebarToggle={() => setSidebarDrawerOpen(true)} />

      {showActionBar && (
        <ActionBar
          hasSelection={!!selectedMarketId}
          regionFilter={regionFilter}
          onRegionChange={setRegionFilter}
        />
      )}
      <div className="md:py-5 md:bg-[#F3F3F3]">
        <div className="flex-1 flex overflow-hidden">
          {showSidebar && isDesktop && <AppSidebar />}

          {isMobileOrTablet && (
            <MobileSidebarDrawer
              open={sidebarDrawerOpen}
              onOpenChange={setSidebarDrawerOpen}
            />
          )}

          {showMarketsPanel && selectedCompanyId && (
            <>
              {isDesktop && <MarketsListPanel regionFilter={regionFilter} />}
              {isMobileOrTablet && mobileView === 'markets' && (
                <MarketsListPanel
                  regionFilter={regionFilter}
                  onBack={handleBackToCompanies}
                  onMarketSelect={handleMarketSelected}
                />
              )}
            </>
          )}

          {showDetailPanel &&
            selectedMarketId &&
            (isDesktop || mobileView === 'detail') && (
              <MarketDetailPanel
                onBack={isMobileOrTablet ? handleBackToMarkets : undefined}
              />
            )}

          {!selectedCompanyId && children && (
            <main className="flex-1 flex flex-col overflow-hidden">
              {children}
            </main>
          )}

          {!selectedCompanyId && !children && (
            <div className="flex-1 flex items-center justify-center bg-muted/20 p-6">
              <p className="text-muted-foreground text-center">
                {isMobileOrTablet
                  ? 'Tap the menu to select a company'
                  : 'Select a company from the sidebar'}
              </p>
            </div>
          )}

          {isDesktop && selectedCompanyId && !selectedMarketId && (
            <div className="flex-1 flex items-center justify-center bg-muted/20 p-6">
              <p className="text-muted-foreground text-center">
                Select a market to view details
              </p>
            </div>
          )}
        </div>

        <AddMarketModal
          open={isAddMarketModalOpen}
          onOpenChange={(open: any) => !open && closeAddMarketModal()}
          onMarketAdded={handleMarketAdded}
        />

        <AddOperatorModal
          open={isAddOperatorModalOpen}
          onOpenChange={(open: any) => !open && closeAddOperatorModal()}
        />

        <AddAccountModal
          open={isAddAccountModalOpen}
          onOpenChange={(open: any) => !open && closeAddAccountModal()}
        />

        <AddAssetModal
          open={isAddAssetModalOpen}
          onOpenChange={(open: any) => !open && closeAddAssetModal()}
        />
      </div>
    </div>
  );
}

export default MainLayout;
