import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useGetWishlist, useAddToWishlist, useRemoveFromWishlist } from '../../hooks/useQueries';
import { toast } from 'sonner';
import type { ProductId } from '../../backend';

interface WishlistToggleProps {
  productId: ProductId;
  variant?: 'card' | 'detail';
}

export default function WishlistToggle({ productId, variant = 'card' }: WishlistToggleProps) {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: wishlist } = useGetWishlist();
  const addToWishlist = useAddToWishlist();
  const removeFromWishlist = useRemoveFromWishlist();

  const isAuthenticated = !!identity;
  const isInWishlist = wishlist?.some((item) => item.productId === productId) || false;

  const handleToggle = async (e: React.MouseEvent) => {
    e.stopPropagation();

    if (!isAuthenticated) {
      toast.error('Please login to manage your wishlist');
      navigate({ to: '/auth' });
      return;
    }

    try {
      if (isInWishlist) {
        await removeFromWishlist.mutateAsync(productId);
        toast.success('Removed from wishlist');
      } else {
        await addToWishlist.mutateAsync(productId);
        toast.success('Added to wishlist');
      }
    } catch (error: any) {
      if (error.message?.includes('Unauthorized')) {
        toast.error('Please login to manage your wishlist');
        navigate({ to: '/auth' });
      } else {
        toast.error('Failed to update wishlist');
      }
    }
  };

  return (
    <Button
      variant={variant === 'card' ? 'secondary' : 'outline'}
      size={variant === 'card' ? 'icon' : 'lg'}
      onClick={handleToggle}
      disabled={addToWishlist.isPending || removeFromWishlist.isPending}
      className={variant === 'detail' ? 'w-full' : ''}
    >
      <Heart className={`h-4 w-4 ${isInWishlist ? 'fill-current text-red-500' : ''}`} />
      {variant === 'detail' && <span className="ml-2">{isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}</span>}
    </Button>
  );
}
