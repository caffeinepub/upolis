import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { SampleProduct } from '../../data/sampleCatalog';
import WishlistToggle from './WishlistToggle';
import AddToCartButton from './AddToCartButton';

interface ProductCardProps {
  product: SampleProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const navigate = useNavigate();

  const discountedPrice = product.discount
    ? product.price * (1 - product.discount / 100)
    : product.price;

  return (
    <Card className="group relative overflow-hidden border-border/40 transition-all hover:border-border hover:shadow-lg">
      <div className="absolute right-2 top-2 z-10">
        <WishlistToggle productId={BigInt(product.id)} variant="card" />
      </div>
      <div
        className="relative aspect-[3/4] cursor-pointer overflow-hidden bg-muted"
        onClick={() => navigate({ to: '/product/$productId', params: { productId: product.slug } })}
      >
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        {product.discount && (
          <Badge className="absolute left-2 top-2 bg-destructive text-destructive-foreground">
            -{product.discount}%
          </Badge>
        )}
      </div>
      <CardContent className="p-4">
        <div
          className="mb-2 cursor-pointer"
          onClick={() => navigate({ to: '/product/$productId', params: { productId: product.slug } })}
        >
          <p className="text-xs text-muted-foreground">{product.category}</p>
          <h3 className="font-semibold transition-colors group-hover:text-primary">{product.name}</h3>
        </div>
        <div className="mb-3 flex items-center gap-2">
          {product.discount ? (
            <>
              <span className="font-bold">${discountedPrice.toFixed(2)}</span>
              <span className="text-sm text-muted-foreground line-through">${product.price.toFixed(2)}</span>
            </>
          ) : (
            <span className="font-bold">${product.price.toFixed(2)}</span>
          )}
        </div>
        <AddToCartButton productId={BigInt(product.id)} sizes={product.sizes} variant="card" />
      </CardContent>
    </Card>
  );
}
