import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, Plus } from 'lucide-react';
import { useAppState } from '@/hooks/useAppState';
import { useResponsive } from '@/hooks/use-mobile';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Market, Region } from '@/types';

interface MarketsListPanelProps {
  onBack?: () => void;
  onMarketSelect?: (marketId: string) => void;
  regionFilter: Region;
}
interface MarketRowProps {
  market: Market;
  isSelected: boolean;
  onSelect: () => void;
}

export function MarketsListPanel({
  onBack,
  onMarketSelect,
  regionFilter
}: MarketsListPanelProps) {
  const { t } = useTranslation();
  const { isMobileOrTablet } = useResponsive();
  const {
    selectedCompanyId,
    getSelectedCompany,
    selectedMarketId,
    setSelectedMarketId,
    openAddMarketModal
  } = useAppState();

  const handleMarketSelect = (marketId: string) => {
    setSelectedMarketId(marketId);
    onMarketSelect?.(marketId);
  };

  const [includeInactive, setIncludeInactive] = useState(false);

  const selectedCompany = getSelectedCompany();

  const filteredMarkets = useMemo(() => {
    if (!selectedCompany) return [];

    return selectedCompany.markets.filter((market) => {
      const matchesRegion =
        regionFilter === 'all' || market.region === regionFilter;
      const matchesActive = includeInactive || market.active;
      return matchesRegion && matchesActive;
    });
  }, [selectedCompany, regionFilter, includeInactive]);

  if (!selectedCompanyId || !selectedCompany) {
    return (
      <div
        className={cn(
          'bg-muted/50 flex items-center justify-center p-6',
          isMobileOrTablet ? 'flex-1' : 'w-80 border-r'
        )}
      >
        <p className="text-muted-foreground text-center text-sm">
          {t('common.noResults')}
          <br />
          <span className="text-xs">Select a company from the sidebar</span>
        </p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'bg-muted/30 flex flex-col shrink-0',
        isMobileOrTablet ? 'flex-1 w-full' : 'w-80 border-r'
      )}
    >
      <div className="p-3 border-b bg-card space-y-3">
        {isMobileOrTablet && onBack && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="gap-1 -ml-2 mb-2"
          >
            <ChevronLeft className="h-4 w-4" />
            {t('common.back')}
          </Button>
        )}

        {isMobileOrTablet && (
          <h2 className="font-semibold text-sm">{selectedCompany.name}</h2>
        )}

        <div className="flex items-center justify-between gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => openAddMarketModal()}
            className="gap-1.5 h-8"
          >
            <Plus className="h-3.5 w-3.5" />
            {t('common.add')}
          </Button>

          <div className="flex items-center gap-2">
            <Checkbox
              id="include-inactive"
              checked={includeInactive}
              onCheckedChange={(checked) =>
                setIncludeInactive(checked === true)
              }
            />
            <Label
              htmlFor="include-inactive"
              className="text-xs cursor-pointer"
            >
              {t('markets.includeInactive')}
            </Label>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-2">
          {filteredMarkets.length === 0 ? (
            <p className="text-muted-foreground text-center text-sm py-8">
              {t('common.noResults')}
            </p>
          ) : (
            <div className="space-y-1">
              {filteredMarkets.map((market) => (
                <MarketRow
                  key={market.id}
                  market={market}
                  isSelected={selectedMarketId === market.id}
                  onSelect={() => handleMarketSelect(market.id)}
                />
              ))}
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="p-2 border-t bg-card text-xs text-muted-foreground">
        {filteredMarkets.length} of {selectedCompany.markets.length} markets
      </div>
    </div>
  );
}

function MarketRow({ market, isSelected, onSelect }: MarketRowProps) {
  const { t } = useTranslation();

  return (
    <button
      onClick={onSelect}
      className={cn(
        'w-full text-left p-2.5 rounded-md transition-colors',
        'hover:bg-accent/50',
        isSelected
          ? 'bg-accent text-accent-foreground ring-1 ring-accent'
          : 'bg-card'
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-medium truncate">
              #{market.marketNumber}
            </span>
            {!market.active && (
              <Badge variant="secondary" className="text-[10px] px-1 py-0">
                {t('common.inactive')}
              </Badge>
            )}
          </div>
          <p className="text-xs text-muted-foreground truncate mt-0.5">
            {market.account}
          </p>
        </div>
        <span className="text-[10px] text-muted-foreground shrink-0">
          {market.provider.split(' ')[0]}
        </span>
      </div>
    </button>
  );
}

export default MarketsListPanel;
