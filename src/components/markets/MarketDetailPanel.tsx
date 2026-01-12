import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft } from 'lucide-react';
import { useAppState } from '@/hooks/useAppState';
import { useResponsive } from '@/hooks/use-mobile';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import type { Market } from '@/types';
import { mockMarkets, providerOptions } from '@/data/mockData';
import { PosAssetsTable } from './PosAssetsTable';

interface MarketDetailPanelProps {
  onBack?: () => void;
}

export function MarketDetailPanel({ onBack }: MarketDetailPanelProps) {
  const { t } = useTranslation();
  const { isMobileOrTablet } = useResponsive();
  const { selectedMarketId } = useAppState();

  const selectedMarket = selectedMarketId
    ? mockMarkets.find((m) => m.id === selectedMarketId)
    : null;

  const [formData, setFormData] = useState<Partial<Market>>({});
  const [isDirty, setIsDirty] = useState(false);
  const [activeTab, setActiveTab] = useState('info');

  useEffect(() => {
    if (selectedMarket) {
      setFormData({ ...selectedMarket });
      setIsDirty(false);
    } else {
      setFormData({});
    }
  }, [selectedMarket]);

  const handleChange = (field: keyof Market, value: unknown) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setIsDirty(true);
  };

  const handleSave = () => {
    toast.success(t('notifications.saved'));
    setIsDirty(false);
  };

  const handleCancel = () => {
    if (selectedMarket) {
      setFormData({ ...selectedMarket });
      setIsDirty(false);
    }
  };

  if (!selectedMarketId || !selectedMarket) {
    return (
      <div className="flex-1 flex items-center justify-center bg-muted/20 p-6">
        <div className="text-center">
          <p className="text-muted-foreground">
            Select a market to view details
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-background overflow-hidden">
      <div className="border-b bg-card px-4">
        {isMobileOrTablet && onBack && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="gap-1 -ml-2 mt-2"
          >
            <ChevronLeft className="h-4 w-4" />
            {t('common.back')}
          </Button>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="h-10 bg-transparent p-0 w-full justify-start gap-0">
            <TabsTrigger
              value="info"
              className="relative px-4 py-2 rounded-none border-t-4 data-[state=active]:border-t-accent data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=inactive]:border-t-transparent data-[state=active]:shadow-none data-[state=inactive]:text-muted-foreground hover:text-foreground transition-colors"
            >
              {t('markets.marketsInfo')}
            </TabsTrigger>
            <TabsTrigger
              value="assets"
              className="relative px-4 py-2 rounded-none border-t-4 data-[state=active]:border-t-accent data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=inactive]:border-t-transparent data-[state=active]:shadow-none data-[state=inactive]:text-muted-foreground hover:text-foreground transition-colors"
            >
              {t('markets.posAssets')}
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <ScrollArea className="flex-1">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsContent value="info" className="m-0">
            <div
              className={cn('p-4 space-y-6', isMobileOrTablet ? 'p-4' : 'p-6')}
            >
              <section>
                <h2 className="text-lg font-semibold mb-4">
                  {isMobileOrTablet && `#${selectedMarket.marketNumber} - `}
                  {t('markets.marketsInfo')}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="marketNumber" className="text-xs">
                      {t('markets.marketNumber')}
                    </Label>
                    <Input
                      id="marketNumber"
                      value={formData.marketNumber || ''}
                      disabled
                      className="bg-muted font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="mgmtNumber" className="text-xs">
                      {t('markets.mgmtNumber')}
                    </Label>
                    <Input
                      id="mgmtNumber"
                      value={formData.mgmtNumber || ''}
                      disabled
                      className="bg-muted"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="account" className="text-xs">
                      {t('markets.account')}
                    </Label>
                    <Input
                      id="account"
                      value={formData.account || ''}
                      disabled
                      className="bg-muted"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="location" className="text-xs">
                      {t('markets.location')}
                    </Label>
                    <Input
                      id="location"
                      value={formData.location || ''}
                      disabled
                      className="bg-muted"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="provider" className="text-xs">
                      {t('markets.provider')}
                    </Label>
                    <Select
                      value={formData.provider || ''}
                      onValueChange={(v) => handleChange('provider', v)}
                    >
                      <SelectTrigger id="provider" className="bg-background">
                        <SelectValue placeholder="Select provider" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover border shadow-lg z-50">
                        {providerOptions.map((opt) => (
                          <SelectItem key={opt.value} value={opt.label}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <Label htmlFor="providerConfig" className="text-xs">
                      {t('markets.providerConfig')}
                    </Label>
                    <Textarea
                      id="providerConfig"
                      value={formData.providerConfig || ''}
                      onChange={(e) =>
                        handleChange('providerConfig', e.target.value)
                      }
                      rows={2}
                      maxLength={500}
                      className="resize-none"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-6 mt-4">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="active"
                      checked={formData.active || false}
                      onCheckedChange={(checked) =>
                        handleChange('active', checked)
                      }
                    />
                    <Label htmlFor="active" className="text-sm cursor-pointer">
                      {t('common.active')}
                    </Label>
                  </div>

                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="hasPriceTags"
                      checked={formData.hasPriceTags || false}
                      onCheckedChange={(checked) =>
                        handleChange('hasPriceTags', checked)
                      }
                    />
                    <Label
                      htmlFor="hasPriceTags"
                      className="text-sm cursor-pointer"
                    >
                      {t('markets.hasPriceTags')}
                    </Label>
                  </div>

                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="applyFeeToTopUps"
                      checked={formData.applyFeeToTopUps || false}
                      onCheckedChange={(checked) =>
                        handleChange('applyFeeToTopUps', checked)
                      }
                    />
                    <Label
                      htmlFor="applyFeeToTopUps"
                      className="text-sm cursor-pointer"
                    >
                      {t('markets.applyFee')}
                    </Label>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="creditCardFee" className="text-xs">
                      {t('markets.creditCardFee')} ($)
                    </Label>
                    <Input
                      id="creditCardFee"
                      type="number"
                      step="0.01"
                      min="0"
                      max="100"
                      value={formData.creditCardFee || 0}
                      onChange={(e) =>
                        handleChange(
                          'creditCardFee',
                          parseFloat(e.target.value) || 0
                        )
                      }
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="creditCardFeePercent" className="text-xs">
                      {t('markets.creditCardFeePercent')}
                    </Label>
                    <Input
                      id="creditCardFeePercent"
                      type="number"
                      step="0.1"
                      min="0"
                      max="100"
                      value={formData.creditCardFeePercent || 0}
                      onChange={(e) =>
                        handleChange(
                          'creditCardFeePercent',
                          parseFloat(e.target.value) || 0
                        )
                      }
                    />
                  </div>
                </div>
              </section>

              <Separator />

              <section>
                <h3 className="text-sm font-semibold mb-3 text-muted-foreground">
                  VDI Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs text-muted-foreground">
                      {t('markets.lastVdiMarketPush')}
                    </Label>
                    <Input
                      value={formData.lastVdiMarketPush || '-'}
                      disabled
                      className="bg-muted text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs text-muted-foreground">
                      {t('markets.lastVdiProductPush')}
                    </Label>
                    <Input
                      value={formData.lastVdiProductPush || '-'}
                      disabled
                      className="bg-muted text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs text-muted-foreground">
                      {t('markets.lastSaleReceived')}
                    </Label>
                    <Input
                      value={formData.lastSaleReceived || '-'}
                      disabled
                      className="bg-muted text-xs"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 mt-4">
                  <div className="space-y-1.5 flex-1 max-w-[200px]">
                    <Label className="text-xs text-muted-foreground">
                      {t('markets.vdiProductsInQueue')}
                    </Label>
                    <Input
                      value={formData.vdiProductsInQueue || 0}
                      disabled
                      className="bg-muted"
                    />
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-5"
                    onClick={() => toast.info('Queue viewer coming soon')}
                  >
                    {t('markets.showQueue')}
                  </Button>
                </div>
              </section>
            </div>
          </TabsContent>

          <TabsContent value="assets" className="m-0">
            <div className={cn('p-4', isMobileOrTablet ? 'p-4' : 'p-6')}>
              <PosAssetsTable marketId={selectedMarketId} />
            </div>
          </TabsContent>
        </Tabs>
      </ScrollArea>

      <div className="p-4 border-t bg-card flex items-center justify-end gap-2">
        <Button variant="outline" onClick={handleCancel} disabled={!isDirty}>
          {t('common.cancel')}
        </Button>
        <Button
          onClick={handleSave}
          disabled={!isDirty}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {t('common.save')}
        </Button>
      </div>
    </div>
  );
}

export default MarketDetailPanel;
