import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useSEO } from '../lib/seo';
import { useGetCart, usePlaceOrder } from '../hooks/useQueries';
import { useGetAllProducts } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { isValidEmail } from '../lib/validation';
import DemoPaymentStep from '../components/checkout/DemoPaymentStep';
import OrderConfirmation from '../components/checkout/OrderConfirmation';
import { useMemo } from 'react';

export default function CheckoutPage() {
  useSEO('Checkout | Upolis', 'Complete your purchase securely.');

  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: cart } = useGetCart();
  const { data: products } = useGetAllProducts();
  const placeOrder = usePlaceOrder();

  const [step, setStep] = useState<'shipping' | 'payment' | 'confirmation'>('shipping');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
  });

  const isAuthenticated = !!identity;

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

  const shipping = subtotal >= 100 ? 0 : 10;
  const total = subtotal + shipping;

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-md text-center">
          <h1 className="mb-4 text-2xl font-bold">Please Login</h1>
          <p className="mb-6 text-muted-foreground">You need to be logged in to proceed with checkout</p>
          <Button onClick={() => navigate({ to: '/auth' })}>Login</Button>
        </div>
      </div>
    );
  }

  if (!cart || cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-md text-center">
          <h1 className="mb-4 text-2xl font-bold">Your cart is empty</h1>
          <Button onClick={() => navigate({ to: '/shop' })}>Browse Products</Button>
        </div>
      </div>
    );
  }

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.address || !formData.city || !formData.postalCode || !formData.country) {
      return;
    }
    if (!isValidEmail(formData.email)) {
      return;
    }
    setStep('payment');
  };

  const handlePaymentComplete = async () => {
    try {
      await placeOrder.mutateAsync('demo-completed');
      setStep('confirmation');
    } catch (error) {
      console.error('Failed to place order:', error);
    }
  };

  if (step === 'confirmation') {
    return <OrderConfirmation />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold">Checkout</h1>

      <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
        {/* Forms */}
        <div className="space-y-6">
          {step === 'shipping' && (
            <Card>
              <CardHeader>
                <CardTitle>Shipping Information</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleShippingSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">Address *</Label>
                    <Input
                      id="address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      required
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="postalCode">Postal Code *</Label>
                      <Input
                        id="postalCode"
                        value={formData.postalCode}
                        onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="country">Country *</Label>
                    <Input
                      id="country"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full" size="lg">
                    Continue to Payment
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}

          {step === 'payment' && (
            <DemoPaymentStep onComplete={handlePaymentComplete} onBack={() => setStep('shipping')} />
          )}
        </div>

        {/* Order Summary */}
        <div>
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                {cartWithProducts.map((item, index) => {
                  if (!item.product) return null;
                  return (
                    <div key={index} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {item.product.name} ({item.size}) x{Number(item.quantity)}
                      </span>
                      <span>
                        $
                        {(
                          (item.product.discount
                            ? item.product.price * (1 - item.product.discount / 100)
                            : item.product.price) * Number(item.quantity)
                        ).toFixed(2)}
                      </span>
                    </div>
                  );
                })}
              </div>
              <Separator />
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
