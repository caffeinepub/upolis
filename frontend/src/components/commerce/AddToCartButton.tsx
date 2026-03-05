import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { ShoppingCart } from 'lucide-react';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useAddToCart } from '../../hooks/useQueries';
import { toast } from 'sonner';
import type { ProductId } from '../../backend';

interface AddToCartButtonProps {
  productId: ProductId;
  sizes: string[];
  variant?: 'card' | 'detail';
  selectedSize?: string;
  onSizeSelect?: (size: string) => void;
}

export default function AddToCartButton({
  productId,
  sizes,
  variant = 'card',
  selectedSize,
  onSizeSelect,
}: AddToCartButtonProps) {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const addToCart = useAddToCart();
  const [sizeDialogOpen, setSizeDialogOpen] = useState(false);
  const [tempSize, setTempSize] = useState('');

  const isAuthenticated = !!identity;

  const handleAddToCart = async (size: string) => {
    if (!isAuthenticated) {
      toast.error('Please login to add items to cart');
      navigate({ to: '/auth' });
      return;
    }

    try {
      await addToCart.mutateAsync({
        productId,
        quantity: BigInt(1),
        size,
      });
      toast.success('Added to cart');
      setSizeDialogOpen(false);
    } catch (error: any) {
      if (error.message?.includes('Unauthorized')) {
        toast.error('Please login to add items to cart');
        navigate({ to: '/auth' });
      } else {
        toast.error('Failed to add to cart');
      }
    }
  };

  const handleClick = () => {
    if (variant === 'detail' && selectedSize) {
      handleAddToCart(selectedSize);
    } else if (sizes.length === 1) {
      handleAddToCart(sizes[0]);
    } else {
      setSizeDialogOpen(true);
    }
  };

  return (
    <>
      <Button
        onClick={handleClick}
        disabled={addToCart.isPending}
        size={variant === 'card' ? 'sm' : 'lg'}
        className="w-full"
      >
        <ShoppingCart className="mr-2 h-4 w-4" />
        {addToCart.isPending ? 'Adding...' : 'Add to Cart'}
      </Button>

      <Dialog open={sizeDialogOpen} onOpenChange={setSizeDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Select Size</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Label>Available Sizes</Label>
            <div className="grid grid-cols-4 gap-2">
              {sizes.map((size) => (
                <Button
                  key={size}
                  variant={tempSize === size ? 'default' : 'outline'}
                  onClick={() => setTempSize(size)}
                  className="h-12"
                >
                  {size}
                </Button>
              ))}
            </div>
            <Button
              onClick={() => tempSize && handleAddToCart(tempSize)}
              disabled={!tempSize || addToCart.isPending}
              className="w-full"
            >
              {addToCart.isPending ? 'Adding...' : 'Add to Cart'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
