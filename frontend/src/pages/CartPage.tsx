import { useNavigate } from '@tanstack/react-router';
import { useSEO } from '../lib/seo';
import { useGetCart, useUpdateCartItem, useRemoveFromCart } from '../hooks/useQueries';
import { useGetAllProducts } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useMemo } from 'react';

export default function CartPage() {
  useSEO('Cart | Upolis', 'Review your shopping cart and proceed to checkout.');

  const navigate = useNavigate();
  const { data: cart } = useGetCart();
  const { data: products } = useGetAllProducts();
  const updateCartItem = useUpdateCartItem();
  const removeFromCart = useRemoveFromCart();

  const cartWithProducts = useMemo(() => {
    if (!cart || !products) return [];
    return cart.map((item) => {
      const product = products.find((p) => p.id === Number(item.productId));
      return { ...item, product };
    });
  }, [cart, products]);

  const subtotal = useMemo(() => {
    return cartWithProducts.reduce((sum, item) => {
      if (!item.product) return sum;
      const price = item.product.discount
        ? item.product.price * (1 - item.product.discount / 100)
        : item.product.price;
      return sum + price * Number(item.quantity);
    }, 0);
  }, [cartWithProducts]);

  const handleUpdateQuantity = async (productId: bigint, size: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    try {
      await updateCartItem.mutateAsync({
        productId,
        quantity: BigInt(newQuantity),
        size,
      });
    } catch (error) {
      console.error('Failed to update cart:', error);
    }
  };

  const handleRemove = async (productId: bigint, size: string) => {
    try {
      await removeFromCart.mutateAsync({ productId, size });
    } catch (error) {
      console.error('Failed to remove from cart:', error);
    }
  };

  if (!cart || cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-md text-center">
          <ShoppingBag className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
          <h1 className="mb-2 text-2xl font-bold">Your cart is empty</h1>
          <p className="mb-6 text-muted-foreground">Start shopping to add items to your cart</p>
          <Button onClick={() => navigate({ to: '/shop' })}>Browse Products</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold">Shopping Cart</h1>

      <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
        {/* Cart Items */}
        <div className="space-y-4">
          {cartWithProducts.map((item, index) => {
            if (!item.product) return null;
            const price = item.product.discount
              ? item.product.price * (1 - item.product.discount / 100)
              : item.product.price;

            return (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="h-24 w-24 rounded-lg object-cover"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <h3 className="font-semibold">{item.product.name}</h3>
                        <p className="text-sm text-muted-foreground">Size: {item.size}</p>
                        <p className="mt-1 font-semibold">${price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleUpdateQuantity(item.productId, item.size, Number(item.quantity) - 1)}
                            disabled={Number(item.quantity) <= 1}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-8 text-center">{Number(item.quantity)}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleUpdateQuantity(item.productId, item.size, Number(item.quantity) + 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive"
                          onClick={() => handleRemove(item.productId, item.size)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Order Summary */}
        <div>
          <Card className="sticky top-20">
            <CardContent className="p-6">
              <h2 className="mb-4 text-xl font-bold">Order Summary</h2>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{subtotal >= 100 ? 'FREE' : '$10.00'}</span>
                </div>
                <Separator className="my-4" />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>${(subtotal + (subtotal >= 100 ? 0 : 10)).toFixed(2)}</span>
                </div>
              </div>
              <Button className="mt-6 w-full" size="lg" onClick={() => navigate({ to: '/checkout' })}>
                Proceed to Checkout
              </Button>
              <Button variant="outline" className="mt-2 w-full" onClick={() => navigate({ to: '/shop' })}>
                Continue Shopping
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
