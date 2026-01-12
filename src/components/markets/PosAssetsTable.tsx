import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { useAppState } from '@/hooks/useAppState';

interface PosAssetsTableProps {
  marketId: string;
}

export function PosAssetsTable({ marketId }: PosAssetsTableProps) {
  const { t } = useTranslation();
  const { assets, openAddAssetModal } = useAppState();
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);

  const marketAssets = assets.filter((asset) => asset.marketId === marketId);

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold">{t('assets.title')}</h3>
        <Button
          size="sm"
          variant="outline"
          onClick={openAddAssetModal}
          className="gap-1.5"
        >
          <Plus className="h-3.5 w-3.5" />
          {t('assets.addAsset')}
        </Button>
      </div>

      <div className="border rounded-md overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="text-xs w-[120px]">
                {t('assets.assetNumber')}
              </TableHead>
              <TableHead className="text-xs">{t('assets.kioskId')}</TableHead>
              <TableHead className="text-xs hidden md:table-cell">
                {t('assets.serialNumber')}
              </TableHead>
              <TableHead className="text-xs hidden lg:table-cell">
                {t('assets.category')}
              </TableHead>
              <TableHead className="text-xs hidden lg:table-cell">
                {t('assets.model')}
              </TableHead>
              <TableHead className="text-xs text-center w-[60px]">
                {t('common.active')}
              </TableHead>
              <TableHead className="text-xs text-center w-[70px]">
                {t('assets.isCash')}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {marketAssets.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="text-center py-8 text-muted-foreground"
                >
                  {t('common.noResults')}
                </TableCell>
              </TableRow>
            ) : (
              marketAssets.map((asset) => (
                <TableRow
                  key={asset.id}
                  onClick={() => setSelectedAssetId(asset.id)}
                  className={cn(
                    'cursor-pointer transition-colors',
                    selectedAssetId === asset.id
                      ? 'bg-primary/20 hover:bg-primary/25'
                      : 'hover:bg-muted/50'
                  )}
                >
                  <TableCell className="font-mono text-xs">
                    {asset.assetNumber}
                  </TableCell>
                  <TableCell className="text-xs">
                    {asset.kioskId || '-'}
                  </TableCell>
                  <TableCell className="text-xs hidden md:table-cell">
                    {asset.serialNumber || '-'}
                  </TableCell>
                  <TableCell className="text-xs hidden lg:table-cell">
                    {asset.category}
                  </TableCell>
                  <TableCell className="text-xs hidden lg:table-cell">
                    {asset.model}
                  </TableCell>
                  <TableCell className="text-center">
                    <Checkbox
                      checked={asset.active}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Toggle active status for asset ${asset.assetNumber}`}
                    />
                  </TableCell>
                  <TableCell className="text-center">
                    <Checkbox
                      checked={asset.isCash}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Toggle cash status for asset ${asset.assetNumber}`}
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <p className="text-xs text-muted-foreground mt-2">
        {marketAssets.length} asset{marketAssets.length !== 1 ? 's' : ''} •
        Click row to select
      </p>
    </div>
  );
}

export default PosAssetsTable;
