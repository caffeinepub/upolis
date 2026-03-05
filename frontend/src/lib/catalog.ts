import { sampleCatalog, type SampleProduct } from '../data/sampleCatalog';
import type { Product, ProductId } from '../backend';

export function sampleToBackendProduct(sample: SampleProduct): Product {
  return {
    id: BigInt(sample.id),
    name: sample.name,
    category: sample.category,
    description: sample.description,
    price: sample.price,
    sizes: sample.sizes,
    images: sample.images,
    discount: sample.discount,
  };
}

export function backendToSampleProduct(product: Product): SampleProduct {
  return {
    id: Number(product.id),
    slug: product.name.toLowerCase().replace(/\s+/g, '-'),
    name: product.name,
    category: product.category,
    description: product.description,
    price: product.price,
    sizes: product.sizes,
    images: product.images,
    discount: product.discount,
  };
}

export function findProductBySlug(slug: string): SampleProduct | undefined {
  return sampleCatalog.find((p) => p.slug === slug);
}

export function findProductById(id: number): SampleProduct | undefined {
  return sampleCatalog.find((p) => p.id === id);
}

export function getProductIdFromParam(param: string): ProductId {
  const product = findProductBySlug(param) || findProductById(Number(param));
  return BigInt(product?.id || param);
}
