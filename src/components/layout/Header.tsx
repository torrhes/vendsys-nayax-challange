import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Search,
  Menu,
  ChevronDown,
  User,
  Settings,
  LogOut
} from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useResponsive } from '@/hooks/use-mobile';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { Logo } from '../Logo/Logo';

interface HeaderProps {
  onMenuToggle?: () => void;
  onSidebarToggle?: () => void;
}

export function Header({ onSidebarToggle }: HeaderProps) {
  const { t } = useTranslation();
  const { currentLanguage, languages, changeLanguage } = useLanguage();
  const { isMobileOrTablet } = useResponsive();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const userName = 'David Neuman';
  const userInitials = 'DN';

  const handleMenuToggle = () => {
    if (onSidebarToggle) {
      onSidebarToggle();
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="h-16 bg-header text-header-foreground flex items-center px-4  shrink-0 border-b border-border">
      {isMobileOrTablet && (
        <Button
          variant="ghost"
          size="icon"
          onClick={handleMenuToggle}
          className="text-header-foreground hover:bg-muted"
        >
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle sidebar</span>
        </Button>
      )}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="right" className="w-72 bg-card p-0">
          <div className="p-4 border-b">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src="" alt={userName} />
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {userInitials}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{userName}</p>
                <p className="text-xs text-muted-foreground">
                  david.neuman@vendsys.com
                </p>
              </div>
            </div>
          </div>
          <nav className="p-4 space-y-2">
            <MobileNavItem
              icon={<User className="h-4 w-4" />}
              label={t('header.profile')}
            />
            <MobileNavItem
              icon={<Settings className="h-4 w-4" />}
              label={t('header.settings')}
            />
            <MobileNavItem
              icon={<LogOut className="h-4 w-4" />}
              label={t('header.logout')}
            />
          </nav>
          <div className="p-4 border-t">
            <p className="text-sm text-muted-foreground mb-2">
              {t('header.language')}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {languages.map((lang) => (
                <Button
                  key={lang.code}
                  variant={
                    currentLanguage.code === lang.code ? 'default' : 'outline'
                  }
                  size="sm"
                  onClick={() => {
                    changeLanguage(lang.code);
                    setMobileMenuOpen(false);
                  }}
                  className="gap-1 text-xs"
                >
                  <img
                    src={lang.flag}
                    alt={lang.name}
                    className="w-4 h-4 object-contain"
                  />
                  <span>{lang.code.toUpperCase()}</span>
                </Button>
              ))}
            </div>
          </div>
        </SheetContent>
      </Sheet>

      <div className="flex shrink-0 align-center justify-center items-center gap-2">
        <Logo className=" h-20 overflow-hidden box-border" />
        <div className="-ml-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <span className="px-2 hover:bg-transparent">
                <img
                  src={currentLanguage.flag}
                  alt={currentLanguage.name}
                  className="w-5 h-5 object-contain"
                />
              </span>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              className="w-40 bg-popover border shadow-lg z-50"
            >
              {languages.map((lang) => (
                <DropdownMenuItem
                  key={lang.code}
                  onClick={() => changeLanguage(lang.code)}
                  className={cn(
                    'gap-2 cursor-pointer',
                    currentLanguage.code === lang.code && 'bg-accent'
                  )}
                >
                  <img
                    src={lang.flag}
                    alt={lang.name}
                    className="w-5 h-5 object-contain"
                  />
                  <span>{lang.name}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="flex-1 max-w-md mx-auto hidden sm:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder={t('header.search')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-muted/50 border-border text-header-foreground placeholder:text-muted-foreground focus:bg-background focus:border-primary"
          />
        </div>
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="sm:hidden text-header-foreground hover:bg-muted"
      >
        <Search className="h-5 w-5" />
        <span className="sr-only">Search</span>
      </Button>

      <div className="flex-1 sm:hidden" />

      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <span className="gap-2 text-header-foreground hover:bg-muted px-2 flex items-center p-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src="" alt={userName} />
                <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                  {userInitials}
                </AvatarFallback>
              </Avatar>
              <span className="hidden md:inline font-medium">{userName}</span>
              <ChevronDown className="h-4 w-4 hidden md:inline" />
            </span>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-48 bg-popover border shadow-lg z-50"
          >
            <DropdownMenuItem className="gap-2 cursor-pointer">
              <User className="h-4 w-4" />
              {t('header.profile')}
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-2 cursor-pointer">
              <Settings className="h-4 w-4" />
              {t('header.settings')}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="gap-2 cursor-pointer text-destructive focus:text-destructive">
              <LogOut className="h-4 w-4" />
              {t('header.logout')}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

function MobileNavItem({
  icon,
  label
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent transition-colors text-left">
      {icon}
      <span>{label}</span>
    </button>
  );
}

export default Header;
