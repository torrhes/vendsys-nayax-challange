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

const operatorSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  parentOperator: z.string().min(1, 'Please select a parent operator')
});

type OperatorFormData = z.infer<typeof operatorSchema>;

interface AddOperatorModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddOperatorModal({
  open,
  onOpenChange
}: AddOperatorModalProps) {
  const { t } = useTranslation();
  const { operators, addOperator } = useAppState();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm<OperatorFormData>({
    resolver: zodResolver(operatorSchema),
    defaultValues: {
      name: '',
      parentOperator: ''
    }
  });

  const selectedParent = watch('parentOperator');

  const onSubmit = async (data: OperatorFormData) => {
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 500));

      addOperator({
        name: data.name,
        parentId: data.parentOperator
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
          <DialogTitle>{t('sidebar.addOperator')}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-4">
          <div className="space-y-1.5">
            <Label htmlFor="parentOperator" className="text-sm">
              {t('sidebar.parentOperator')} *
            </Label>
            <Select
              value={selectedParent}
              onValueChange={(value) => setValue('parentOperator', value)}
            >
              <SelectTrigger id="parentOperator" className="bg-background">
                <SelectValue placeholder={t('sidebar.selectParent')} />
              </SelectTrigger>
              <SelectContent className="bg-popover border shadow-lg z-50">
                {operators.map((op) => (
                  <SelectItem key={op.id} value={op.id}>
                    {op.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.parentOperator && (
              <p className="text-xs text-destructive">
                {errors.parentOperator.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="name" className="text-sm">
              {t('sidebar.operatorName')} *
            </Label>
            <Input
              id="name"
              {...register('name')}
              placeholder={t('sidebar.enterOperatorName')}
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

export default AddOperatorModal;
