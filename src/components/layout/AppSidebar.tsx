import { useTranslation } from 'react-i18next';
import {
  ChevronRight,
  ChevronDown,
  Building2,
  Layers,
  PanelLeftClose,
  PanelLeft
} from 'lucide-react';
import { useAppState } from '@/hooks/useAppState';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Operator, Account } from '@/types';

interface OperatorItemProps {
  operator: Operator;
  isExpanded: boolean;
  onToggle: () => void;
  selectedAccountId: string | null;
  onSelectAccount: (id: string | null) => void;
  isCollapsed: boolean;
}
interface AccountItemProps {
  account: Account;
  isSelected: boolean;
  onSelect: () => void;
}

export function AppSidebar() {
  const { t } = useTranslation();
  const {
    sidebarCollapsed,
    toggleSidebar,
    expandedOperators,
    toggleOperator,
    selectedAccountId,
    setSelectedAccountId,
    operators
  } = useAppState();

  return (
    <aside
      className={cn(
        'bg-sidebar border-r border-sidebar-border flex flex-col shrink-0 transition-all duration-300 ease-in-out',
        sidebarCollapsed ? 'w-16' : 'w-[280px]'
      )}
    >
      <div className="h-12 flex items-center justify-between px-3 border-b border-sidebar-border">
        {!sidebarCollapsed && (
          <span className="font-semibold text-sidebar-foreground text-sm max-sm:text-xs">
            {t('sidebar.operators')}
          </span>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className="h-8 w-8 text-sidebar-foreground hover:bg-[#F5F5F5] "
          aria-label={
            sidebarCollapsed ? t('sidebar.expand') : t('sidebar.collapse')
          }
        >
          {sidebarCollapsed ? (
            <PanelLeft className="h-4 w-4" />
          ) : (
            <PanelLeftClose className="h-4 w-4" />
          )}
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto py-2">
        {operators.map((operator) => (
          <OperatorItem
            key={operator.id}
            operator={operator}
            isExpanded={expandedOperators.includes(operator.id)}
            onToggle={() => toggleOperator(operator.id)}
            selectedAccountId={selectedAccountId}
            onSelectAccount={setSelectedAccountId}
            isCollapsed={sidebarCollapsed}
          />
        ))}
      </div>
    </aside>
  );
}

function OperatorItem({
  operator,
  isExpanded,
  onToggle,
  selectedAccountId,
  onSelectAccount,
  isCollapsed
}: OperatorItemProps) {
  const hasSelectedChild = operator.accounts.some(
    (a) => a.id === selectedAccountId
  );

  return (
    <div className="px-2">
      <button
        onClick={onToggle}
        className={cn(
          'w-full flex items-center gap-2 px-2 py-2 rounded-md text-sm transition-colors',
          'hover:bg-sidebar-accent',
          hasSelectedChild && 'text-sidebar-primary'
        )}
      >
        {!isCollapsed && (
          <span className="shrink-0">
            {isExpanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </span>
        )}
        <Layers className={cn('h-4 w-4 shrink-0 text-nayax-coral')} />
        {!isCollapsed && (
          <span className="truncate font-bold text-sidebar-foreground">
            {operator.name}
          </span>
        )}
      </button>

      {isExpanded && !isCollapsed && (
        <div className="ml-4 mt-1 space-y-1 animate-accordion-down">
          {operator.accounts.map((account) => (
            <AccountItem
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

function AccountItem({ account, isSelected, onSelect }: AccountItemProps) {
  return (
    <button
      onClick={onSelect}
      className={cn(
        'w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-sm transition-colors',
        'hover:bg-sidebar-accent',
        isSelected
          ? 'bg-[#F5F5F5] text-sidebar-primary-foreground font-medium'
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

export default AppSidebar;
