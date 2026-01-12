import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm, type Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { toast } from 'sonner';
import {
  accountOptions,
  locationOptions,
  providerOptions
} from '@/data/mockData';

// Generate unique market number
function generateMarketNumber(): string {
  return Math.floor(10000000 + Math.random() * 90000000).toString();
}

// Validation schema
const addMarketSchema = z.object({
  marketNumber: z.string().min(1),
  mgmtNumber: z.string().max(50).optional(),
  account: z.string().min(1, { message: 'Account is required' }),
  location: z.string().optional(),
  provider: z.string().min(1, { message: 'Provider is required' }),
  active: z.boolean().default(true),
  hasPriceTags: z.boolean().default(false),
  creditCardFee: z.number().min(0).max(100).default(0),
  creditCardFeePercent: z.number().min(0).max(100).default(0)
});

type AddMarketFormData = z.infer<typeof addMarketSchema>;

interface AddMarketModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onMarketAdded?: (market: AddMarketFormData) => void;
}

export function AddMarketModal({
  open,
  onOpenChange,
  onMarketAdded
}: AddMarketModalProps) {
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<AddMarketFormData>({
    resolver: zodResolver(
      addMarketSchema
    ) as unknown as Resolver<AddMarketFormData>,
    defaultValues: {
      marketNumber: generateMarketNumber(),
      mgmtNumber: '',
      account: '',
      location: '',
      provider: '',
      active: true,
      hasPriceTags: false,
      creditCardFee: 0,
      creditCardFeePercent: 0
    }
  });

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      form.reset({
        marketNumber: generateMarketNumber(),
        mgmtNumber: '',
        account: '',
        location: '',
        provider: '',
        active: true,
        hasPriceTags: false,
        creditCardFee: 0,
        creditCardFeePercent: 0
      });
    }
    onOpenChange(isOpen);
  };

  const onSubmit = async (data: AddMarketFormData) => {
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));

      if (onMarketAdded) {
        onMarketAdded(data);
      }

      toast.success(t('notifications.created'));
      handleOpenChange(false);
    } catch (error) {
      toast.error(t('notifications.error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[500px] bg-card">
        <DialogHeader>
          <DialogTitle>{t('markets.addMarket')}</DialogTitle>
          <DialogDescription>
            Fill in the details to create a new market.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="marketNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs">
                      {t('markets.marketNumber')}
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        disabled
                        className="bg-muted font-mono"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="mgmtNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs">
                      {t('markets.mgmtNumber')}
                    </FormLabel>
                    <FormControl>
                      <Input {...field} maxLength={50} placeholder="Optional" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="account"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs">
                      {t('markets.account')}{' '}
                      <span className="text-destructive">*</span>
                    </FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-background">
                          <SelectValue placeholder="Select account" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-popover border shadow-lg z-50">
                        {accountOptions.map((opt) => (
                          <SelectItem key={opt.value} value={opt.label}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs">
                      {t('markets.location')}
                    </FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-background">
                          <SelectValue placeholder="Select location" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-popover border shadow-lg z-50">
                        {locationOptions.map((opt) => (
                          <SelectItem key={opt.value} value={opt.label}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="provider"
                render={({ field }) => (
                  <FormItem className="col-span-2">
                    <FormLabel className="text-xs">
                      {t('markets.provider')}{' '}
                      <span className="text-destructive">*</span>
                    </FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-background">
                          <SelectValue placeholder="Select provider" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-popover border shadow-lg z-50">
                        {providerOptions.map((opt) => (
                          <SelectItem key={opt.value} value={opt.label}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="creditCardFee"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs">
                      {t('markets.creditCardFee')} ($)
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.01"
                        min="0"
                        max="100"
                        {...field}
                        onChange={(e) =>
                          field.onChange(parseFloat(e.target.value) || 0)
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="creditCardFeePercent"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs">
                      {t('markets.creditCardFeePercent')}
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.1"
                        min="0"
                        max="100"
                        {...field}
                        onChange={(e) =>
                          field.onChange(parseFloat(e.target.value) || 0)
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex flex-wrap gap-6 pt-2">
              <FormField
                control={form.control}
                name="active"
                render={({ field }) => (
                  <FormItem className="flex items-center gap-2 space-y-0">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <FormLabel className="text-sm cursor-pointer font-normal">
                      {t('common.active')}
                    </FormLabel>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="hasPriceTags"
                render={({ field }) => (
                  <FormItem className="flex items-center gap-2 space-y-0">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <FormLabel className="text-sm cursor-pointer font-normal">
                      {t('markets.hasPriceTags')}
                    </FormLabel>
                  </FormItem>
                )}
              />
            </div>

            <DialogFooter className="pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleOpenChange(false)}
                disabled={isSubmitting}
              >
                {t('common.cancel')}
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {isSubmitting ? t('common.loading') : t('common.save')}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

export default AddMarketModal;
