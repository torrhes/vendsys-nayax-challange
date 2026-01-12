import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Plus,
  Trash2,
  ClipboardList,
  HelpCircle,
  ChevronDown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from '@/components/ui/alert-dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { toast } from 'sonner';
import { useAppState } from '@/hooks/useAppState';
import type { Region } from '@/types';
import { regionOptions } from '@/data/mockData';

interface ActionBarProps {
  hasSelection?: boolean;
  regionFilter: Region;
  onRegionChange: (region: Region) => void;
}

export function ActionBar({
  hasSelection = false,
  regionFilter,
  onRegionChange
}: ActionBarProps) {
  const { t } = useTranslation();
  const {
    openAddMarketModal,
    openAddOperatorModal,
    openAddAccountModal,
    deleteMarket,
    selectedMarketId
  } = useAppState();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const handleNewMarket = () => {
    openAddMarketModal();
  };

  const handleNewOperator = () => {
    openAddOperatorModal();
  };

  const handleNewAccount = () => {
    openAddAccountModal();
  };

  const handleDeleteClick = () => {
    if (!hasSelection) {
      toast.warning('Please select a market first');
      return;
    }
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (selectedMarketId) {
      deleteMarket(selectedMarketId);
      toast.success(t('notifications.deleted'));
    }
    setDeleteDialogOpen(false);
  };

  return (
    <TooltipProvider>
      <div className="h-12 bg-nayax-dark flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                size="sm"
                className="gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Plus className="h-4 w-4" />
                {t('actions.new')}
                <ChevronDown className="h-3 w-3 ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              className="bg-popover border shadow-lg z-50"
            >
              <DropdownMenuItem
                onClick={handleNewOperator}
                className="cursor-pointer"
              >
                {t('sidebar.addOperator')}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={handleNewAccount}
                className="cursor-pointer"
              >
                {t('sidebar.addAccount')}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={handleNewMarket}
                className="cursor-pointer"
              >
                {t('markets.addMarket')}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button
            onClick={handleDeleteClick}
            size="sm"
            className="gap-1.5 bg-nayax-coral text-white hover:bg-nayax-coral/90 border-none"
            disabled={!hasSelection}
          >
            <Trash2 className="h-4 w-4" />
            {t('actions.delete')}
          </Button>

          <div className="ml-4 flex items-center gap-2">
            <span className="text-white text-sm">{t('markets.region')}:</span>
            <Select
              value={regionFilter}
              onValueChange={(v: string) => onRegionChange(v as Region)}
            >
              <SelectTrigger className="h-8 w-40 text-sm bg-white/10 border-muted-foreground/30 text-white">
                <SelectValue placeholder={t('markets.regions.all')} />
              </SelectTrigger>
              <SelectContent className="bg-popover border shadow-lg z-50">
                {regionOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {t(`markets.regions.${option.value}`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 text-white hover:bg-white/10"
              >
                <ClipboardList className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{t('actions.comingSoon')}</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 text-white hover:bg-white/10"
              >
                <HelpCircle className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{t('actions.comingSoon')}</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="bg-card">
          <AlertDialogHeader>
            <AlertDialogTitle>{t('markets.deleteMarket')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('markets.deleteConfirm')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('common.cancel')}</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {t('common.delete')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </TooltipProvider>
  );
}

export default ActionBar;
