import type { SampleProduct } from '../data/sampleCatalog';

interface FilterOptions {
  searchQuery: string;
  category: string;
  sizes: string[];
  priceRange: [number, number];
}

export function applyFilters(products: SampleProduct[], options: FilterOptions): SampleProduct[] {
  let filtered = [...products];

  // Search
  if (options.searchQuery) {
    const query = options.searchQuery.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
    );
  }

  // Category
  if (options.category) {
    filtered = filtered.filter((p) => p.category === options.category);
  }

  // Sizes
  if (options.sizes.length > 0) {
    filtered = filtered.filter((p) => p.sizes.some((size) => options.sizes.includes(size)));
  }

  // Price Range
  filtered = filtered.filter((p) => {
    const price = p.discount ? p.price * (1 - p.discount / 100) : p.price;
    return price >= options.priceRange[0] && price <= options.priceRange[1];
  });

  return filtered;
}
