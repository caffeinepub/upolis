import { useParams, useNavigate } from '@tanstack/react-router';
import { useSEO } from '../lib/seo';
import { getProductIdFromParam } from '../lib/catalog';
import { useGetProduct } from '../hooks/useQueries';
import ImageGallery from '../components/product/ImageGallery';
import SizeSelector from '../components/product/SizeSelector';
import ReviewsPanel from '../components/product/ReviewsPanel';
import AddToCartButton from '../components/commerce/AddToCartButton';
import WishlistToggle from '../components/commerce/WishlistToggle';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useState, useEffect } from 'react';

export default function ProductDetailPage() {
  const navigate = useNavigate();
  const { productId: productParam } = useParams({ strict: false });
  
  // Handle undefined productParam
  useEffect(() => {
    if (!productParam) {
      navigate({ to: '/shop' });
    }
  }, [productParam, navigate]);

  const productId = productParam ? getProductIdFromParam(productParam) : BigInt(0);
  const { data: product, isLoading } = useGetProduct(productId);
  const [selectedSize, setSelectedSize] = useState('');

  useSEO(
    product ? `${product.name} | Upolis` : 'Product | Upolis',
    product?.description
  );

  if (!productParam) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <Skeleton className="aspect-square w-full" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
      </div>
    );
  }

  const discountedPrice = product.discount
    ? product.price * (1 - product.discount / 100)
    : product.price;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Image Gallery */}
        <ImageGallery images={product.images} productName={product.name} />

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <p className="text-sm text-muted-foreground">{product.category}</p>
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{product.name}</h1>
          </div>

          <div className="flex items-center gap-3">
            {product.discount ? (
              <>
                <span className="text-3xl font-bold">${discountedPrice.toFixed(2)}</span>
                <span className="text-xl text-muted-foreground line-through">${product.price.toFixed(2)}</span>
                <Badge variant="destructive">-{product.discount}%</Badge>
              </>
            ) : (
              <span className="text-3xl font-bold">${product.price.toFixed(2)}</span>
            )}
          </div>

          <p className="text-muted-foreground">{product.description}</p>

          <SizeSelector
            sizes={product.sizes}
            selectedSize={selectedSize}
            onSizeSelect={setSelectedSize}
          />

          <div className="flex gap-3">
            <div className="flex-1">
              <AddToCartButton
                productId={BigInt(product.id)}
                sizes={product.sizes}
                variant="detail"
                selectedSize={selectedSize}
              />
            </div>
            <WishlistToggle productId={BigInt(product.id)} variant="detail" />
          </div>

          <div className="rounded-lg border border-border bg-muted/30 p-4 text-sm">
            <ul className="space-y-2 text-muted-foreground">
              <li>• Free shipping on orders over $100</li>
              <li>• 30-day return policy</li>
              <li>• Secure checkout</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-16">
        <ReviewsPanel productId={BigInt(product.id)} />
      </div>
    </div>
  );
}
