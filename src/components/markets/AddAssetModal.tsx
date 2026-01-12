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
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { toast } from 'sonner';
import { useAppState } from '@/hooks/useAppState';
import { categoryOptions, modelOptions } from '@/data/mockData';

const generateAssetNumber = () => {
  return Math.floor(1000000000 + Math.random() * 9000000000).toString();
};

const addAssetSchema = z.object({
  assetNumber: z.string().min(1, 'Asset number is required'),
  kioskId: z.string().optional(),
  serialNumber: z.string().optional(),
  category: z.string().min(1, 'Category is required'),
  model: z.string().min(1, 'Model is required'),
  active: z.boolean(),
  isCash: z.boolean()
});

type AddAssetFormData = z.infer<typeof addAssetSchema>;

interface AddAssetModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddAssetModal({ open, onOpenChange }: AddAssetModalProps) {
  const { t } = useTranslation();
  const { addAsset } = useAppState();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(addAssetSchema),
    defaultValues: {
      assetNumber: generateAssetNumber(),
      kioskId: '',
      serialNumber: '',
      category: '',
      model: '',
      active: true,
      isCash: false
    }
  });

  const selectedCategory = watch('category');
  const selectedModel = watch('model');
  const isActive = watch('active');
  const isCash = watch('isCash');

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      reset({
        assetNumber: generateAssetNumber(),
        kioskId: '',
        serialNumber: '',
        category: '',
        model: '',
        active: true,
        isCash: false
      });
    }
    onOpenChange(isOpen);
  };

  const onSubmit = async (data: AddAssetFormData) => {
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 500));

      addAsset({
        assetNumber: data.assetNumber,
        kioskId: data.kioskId || '',
        serialNumber: data.serialNumber || '',
        category: data.category,
        model: data.model,
        active: data.active,
        isCash: data.isCash
      });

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
      <DialogContent className="sm:max-w-125 bg-card">
        <DialogHeader>
          <DialogTitle>{t('assets.addAsset')}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="assetNumber" className="text-xs">
                {t('assets.assetNumber')}
              </Label>
              <Input
                id="assetNumber"
                {...register('assetNumber')}
                disabled
                className="bg-muted font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="kioskId" className="text-xs">
                {t('assets.kioskId')}
              </Label>
              <Input
                id="kioskId"
                {...register('kioskId')}
                placeholder="123-Test-123"
                className="bg-background"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="serialNumber" className="text-xs">
                {t('assets.serialNumber')}
              </Label>
              <Input
                id="serialNumber"
                {...register('serialNumber')}
                placeholder="SN-001234"
                className="bg-background"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="category" className="text-xs">
                {t('assets.category')} *
              </Label>
              <Select
                value={selectedCategory}
                onValueChange={(v) => setValue('category', v)}
              >
                <SelectTrigger id="category" className="bg-background">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent className="bg-popover border shadow-lg z-50">
                  {categoryOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.label}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.category && (
                <p className="text-xs text-destructive">
                  {errors.category.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5 col-span-2">
              <Label htmlFor="model" className="text-xs">
                {t('assets.model')} *
              </Label>
              <Select
                value={selectedModel}
                onValueChange={(v) => setValue('model', v)}
              >
                <SelectTrigger id="model" className="bg-background">
                  <SelectValue placeholder="Select model" />
                </SelectTrigger>
                <SelectContent className="bg-popover border shadow-lg z-50">
                  {modelOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.label}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.model && (
                <p className="text-xs text-destructive">
                  {errors.model.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex gap-6 pt-2">
            <div className="flex items-center gap-2">
              <Checkbox
                id="active"
                checked={isActive}
                onCheckedChange={(checked) => setValue('active', !!checked)}
              />
              <Label htmlFor="active" className="text-sm cursor-pointer">
                {t('common.active')}
              </Label>
            </div>

            <div className="flex items-center gap-2">
              <Checkbox
                id="isCash"
                checked={isCash}
                onCheckedChange={(checked) => setValue('isCash', !!checked)}
              />
              <Label htmlFor="isCash" className="text-sm cursor-pointer">
                {t('assets.isCash')}
              </Label>
            </div>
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
              {isSubmitting ? t('common.loading') : t('common.add')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default AddAssetModal;
