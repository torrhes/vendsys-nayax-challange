import { useTranslation } from 'react-i18next';
import { ChevronRight, ChevronDown, Building2, Layers } from 'lucide-react';
import { useAppState } from '@/hooks/useAppState';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle
} from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import type { Operator, Account } from '@/types';

interface MobileSidebarDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileSidebarDrawer({
  open,
  onOpenChange
}: MobileSidebarDrawerProps) {
  const { t } = useTranslation();
  const {
    expandedOperators,
    toggleOperator,
    selectedAccountId,
    setSelectedAccountId,
    operators
  } = useAppState();

  const handleSelectAccount = (id: string) => {
    setSelectedAccountId(id);
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-80 p-0 bg-sidebar">
        <SheetHeader className="h-14 px-4 border-b border-sidebar-border flex flex-row items-center justify-between">
          <SheetTitle className="text-sidebar-foreground font-semibold text-sm">
            {t('sidebar.operators')}
          </SheetTitle>
        </SheetHeader>

        <ScrollArea className="flex-1 h-[calc(100vh-56px)]">
          <div className="py-2">
            {operators.map((operator) => (
              <MobileOperatorItem
                key={operator.id}
                operator={operator}
                isExpanded={expandedOperators.includes(operator.id)}
                onToggle={() => toggleOperator(operator.id)}
                selectedAccountId={selectedAccountId}
                onSelectAccount={handleSelectAccount}
              />
            ))}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}

interface MobileOperatorItemProps {
  operator: Operator;
  isExpanded: boolean;
  onToggle: () => void;
  selectedAccountId: string | null;
  onSelectAccount: (id: string) => void;
}

function MobileOperatorItem({
  operator,
  isExpanded,
  onToggle,
  selectedAccountId,
  onSelectAccount
}: MobileOperatorItemProps) {
  const hasSelectedChild = operator.accounts.some(
    (a: { id: string | null }) => a.id === selectedAccountId
  );

  return (
    <div className="px-2">
      <button
        onClick={onToggle}
        className={cn(
          'w-full flex items-center gap-2 px-3 py-3 rounded-md text-sm font-medium transition-colors',
          'hover:bg-sidebar-accent text-sidebar-foreground',
          hasSelectedChild && 'text-sidebar-primary'
        )}
      >
        <span className="shrink-0">
          {isExpanded ? (
            <ChevronDown className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          )}
        </span>
        <Layers
          className={cn(
            'h-4 w-4 shrink-0',
            hasSelectedChild && 'text-sidebar-primary'
          )}
        />
        <span className="truncate">{operator.name}</span>
      </button>

      {isExpanded && (
        <div className="ml-6 mt-1 space-y-1 animate-accordion-down">
          {operator.accounts.map((account) => (
            <MobileAccountItem
              key={account.id}
              account={account}
              isSelected={selectedAccountId === account.id}
              onSelect={() => onSelectAccount(account.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

interface MobileAccountItemProps {
  account: Account;
  isSelected: boolean;
  onSelect: () => void;
}

function MobileAccountItem({
  account,
  isSelected,
  onSelect
}: MobileAccountItemProps) {
  return (
    <button
      onClick={onSelect}
      className={cn(
        'w-full flex items-center gap-2 px-3 py-2.5 rounded-md text-sm transition-colors',
        'hover:bg-sidebar-accent',
        isSelected
          ? 'bg-sidebar-primary text-sidebar-primary-foreground font-medium'
          : 'text-sidebar-foreground'
      )}
    >
      <Building2 className="h-4 w-4 shrink-0" />
      <span className="truncate">{account.name}</span>
      <span className="ml-auto text-xs opacity-60">
        {account.markets.length}
      </span>
    </button>
  );
}

export default MobileSidebarDrawer;
