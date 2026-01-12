import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { toast } from 'sonner';
import { useAppState } from '@/hooks/useAppState';

const accountSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  operatorId: z.string().min(1, 'Please select an operator')
});

type AccountFormData = z.infer<typeof accountSchema>;

interface AddAccountModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddAccountModal({ open, onOpenChange }: AddAccountModalProps) {
  const { t } = useTranslation();
  const { operators, addAccount } = useAppState();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm<AccountFormData>({
    resolver: zodResolver(accountSchema),
    defaultValues: {
      name: '',
      operatorId: ''
    }
  });

  const selectedOperator = watch('operatorId');

  const onSubmit = async (data: AccountFormData) => {
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 500));

      addAccount({
        name: data.name,
        operatorId: data.operatorId
      });

      toast.success(t('notifications.created'));
      reset();
      onOpenChange(false);
    } catch (error) {
      toast.error(t('notifications.error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px] bg-card">
        <DialogHeader>
          <DialogTitle>{t('sidebar.addAccount')}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-4">
          <div className="space-y-1.5">
            <Label htmlFor="operatorId" className="text-sm">
              {t('sidebar.selectOperator')} *
            </Label>
            <Select
              value={selectedOperator}
              onValueChange={(value) => setValue('operatorId', value)}
            >
              <SelectTrigger id="operatorId" className="bg-background">
                <SelectValue placeholder={t('sidebar.selectOperator')} />
              </SelectTrigger>
              <SelectContent className="bg-popover border shadow-lg z-50">
                {operators.map((op) => (
                  <SelectItem key={op.id} value={op.id}>
                    {op.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.operatorId && (
              <p className="text-xs text-destructive">
                {errors.operatorId.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="name" className="text-sm">
              {t('sidebar.accountName')} *
            </Label>
            <Input
              id="name"
              {...register('name')}
              placeholder={t('sidebar.enterAccountName')}
              className="bg-background"
            />
            {errors.name && (
              <p className="text-xs text-destructive">{errors.name.message}</p>
            )}
          </div>

          <DialogFooter className="pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              {t('common.cancel')}
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {isSubmitting ? t('common.loading') : t('common.add')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default AddAccountModal;
