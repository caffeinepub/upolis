import { useState, useMemo } from 'react';
import { useSearch } from '@tanstack/react-router';
import { useSEO } from '../lib/seo';
import { useGetAllProducts } from '../hooks/useQueries';
import ProductCard from '../components/commerce/ProductCard';
import ShopFilters from '../components/shop/ShopFilters';
import ShopSearch from '../components/shop/ShopSearch';
import { Skeleton } from '@/components/ui/skeleton';
import { applyFilters } from '../lib/filtering';

export default function ShopPage() {
  useSEO('Shop | Upolis', 'Browse our collection of premium menswear including shirts, t-shirts, jeans, and jackets.');

  const searchParams = useSearch({ strict: false }) as { category?: string };
  const { data: products, isLoading } = useGetAllProducts();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.category || '');
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 300]);

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    return applyFilters(products, {
      searchQuery,
      category: selectedCategory,
      sizes: selectedSizes,
      priceRange,
    });
  }, [products, searchQuery, selectedCategory, selectedSizes, priceRange]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedSizes([]);
    setPriceRange([0, 300]);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-4xl font-bold tracking-tight">Shop</h1>

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        {/* Filters Sidebar */}
        <aside className="space-y-6">
          <ShopSearch value={searchQuery} onChange={setSearchQuery} />
          <ShopFilters
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedSizes={selectedSizes}
            onSizesChange={setSelectedSizes}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
            onClearFilters={handleClearFilters}
          />
        </aside>

        {/* Products Grid */}
        <div>
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {isLoading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="space-y-4">
                    <Skeleton className="aspect-[3/4] w-full" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                ))
              : filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>

          {!isLoading && filteredProducts.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-lg text-muted-foreground">No products found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
