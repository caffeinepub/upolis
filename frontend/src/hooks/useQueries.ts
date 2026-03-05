import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Product, ProductId, CartItem, WishlistItem, Review, UserOrder } from '../backend';
import { sampleCatalog, type SampleProduct } from '../data/sampleCatalog';
import { sampleToBackendProduct, backendToSampleProduct } from '../lib/catalog';

// Products
export function useGetAllProducts() {
  const { actor, isFetching } = useActor();

  return useQuery<SampleProduct[]>({
    queryKey: ['products'],
    queryFn: async () => {
      if (!actor) return sampleCatalog;
      try {
        const products = await actor.getAllProducts();
        return products.map(backendToSampleProduct);
      } catch (error) {
        console.warn('Failed to fetch products from backend, using sample catalog:', error);
        return sampleCatalog;
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetProduct(productId: ProductId) {
  const { actor, isFetching } = useActor();

  return useQuery<SampleProduct | null>({
    queryKey: ['product', productId.toString()],
    queryFn: async () => {
      if (!actor) {
        const sample = sampleCatalog.find((p) => p.id === Number(productId));
        return sample || null;
      }
      try {
        const product = await actor.getProduct(productId);
        return backendToSampleProduct(product);
      } catch (error) {
        console.warn('Failed to fetch product from backend, using sample catalog:', error);
        const sample = sampleCatalog.find((p) => p.id === Number(productId));
        return sample || null;
      }
    },
    enabled: !!actor && !isFetching,
  });
}

// Cart
export function useGetCart() {
  const { actor, isFetching } = useActor();

  return useQuery<CartItem[]>({
    queryKey: ['cart'],
    queryFn: async () => {
      if (!actor) return [];
      try {
        return await actor.getCart();
      } catch (error) {
        console.warn('Failed to fetch cart:', error);
        return [];
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddToCart() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ productId, quantity, size }: { productId: ProductId; quantity: bigint; size: string }) => {
      if (!actor) throw new Error('Not authenticated');
      await actor.addToCart(productId, quantity, size);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
}

export function useUpdateCartItem() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ productId, quantity, size }: { productId: ProductId; quantity: bigint; size: string }) => {
      if (!actor) throw new Error('Not authenticated');
      await actor.updateCartItem(productId, quantity, size);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
}

export function useRemoveFromCart() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ productId, size }: { productId: ProductId; size: string }) => {
      if (!actor) throw new Error('Not authenticated');
      await actor.removeFromCart(productId, size);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
}

export function useClearCart() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Not authenticated');
      await actor.clearCart();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
}

// Wishlist
export function useGetWishlist() {
  const { actor, isFetching } = useActor();

  return useQuery<WishlistItem[]>({
    queryKey: ['wishlist'],
    queryFn: async () => {
      if (!actor) return [];
      try {
        return await actor.getWishlist();
      } catch (error) {
        console.warn('Failed to fetch wishlist:', error);
        return [];
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddToWishlist() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (productId: ProductId) => {
      if (!actor) throw new Error('Not authenticated');
      await actor.addToWishlist(productId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
    },
  });
}

export function useRemoveFromWishlist() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (productId: ProductId) => {
      if (!actor) throw new Error('Not authenticated');
      await actor.removeFromWishlist(productId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
    },
  });
}

// Reviews
export function useGetProductReviews(productId: ProductId) {
  const { actor, isFetching } = useActor();

  return useQuery<Review[]>({
    queryKey: ['reviews', productId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      try {
        return await actor.getProductReviews(productId);
      } catch (error) {
        console.warn('Failed to fetch reviews:', error);
        return [];
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddReview() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ productId, rating, comment }: { productId: ProductId; rating: bigint; comment: string }) => {
      if (!actor) throw new Error('Not authenticated');
      await actor.addReview(productId, rating, comment);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['reviews', variables.productId.toString()] });
    },
  });
}

// Orders
export function useGetOrders() {
  const { actor, isFetching } = useActor();

  return useQuery<UserOrder[]>({
    queryKey: ['orders'],
    queryFn: async () => {
      if (!actor) return [];
      try {
        return await actor.getOrders();
      } catch (error) {
        console.warn('Failed to fetch orders:', error);
        return [];
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePlaceOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (paymentStatus: string) => {
      if (!actor) throw new Error('Not authenticated');
      await actor.placeOrder(paymentStatus);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
}
