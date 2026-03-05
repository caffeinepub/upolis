export interface SampleProduct {
  id: number;
  slug: string;
  name: string;
  category: string;
  description: string;
  price: number;
  sizes: string[];
  images: string[];
  discount?: number;
}

export const sampleCatalog: SampleProduct[] = [
  {
    id: 1,
    slug: 'classic-white-shirt',
    name: 'Classic White Shirt',
    category: 'Shirt',
    description: 'A timeless classic that never goes out of style. Premium cotton blend with a modern slim fit.',
    price: 49.99,
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80',
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80',
    ],
  },
  {
    id: 2,
    slug: 'blue-denim-jeans',
    name: 'Blue Denim Jeans',
    category: 'Jeans',
    description: 'Comfortable and stylish jeans for any occasion. Classic fit with stretch denim.',
    price: 59.99,
    sizes: ['30', '32', '34', '36'],
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80',
    ],
    discount: 10,
  },
  {
    id: 3,
    slug: 'cotton-t-shirt',
    name: 'Cotton T-Shirt',
    category: 'T-Shirt',
    description: 'Soft and comfortable cotton t-shirt for everyday wear. Perfect basic for any wardrobe.',
    price: 29.99,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80',
    ],
    discount: 5,
  },
  {
    id: 4,
    slug: 'leather-jacket',
    name: 'Leather Jacket',
    category: 'Jacket',
    description: 'Premium leather jacket for a stylish look. Genuine leather with quilted lining.',
    price: 199.99,
    sizes: ['M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80',
      'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=800&q=80',
    ],
  },
  {
    id: 5,
    slug: 'black-tee',
    name: 'Classic Black Tee',
    category: 'T-Shirt',
    description: 'Essential black t-shirt in premium cotton. Versatile and comfortable.',
    price: 34.99,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&q=80',
      'https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=800&q=80',
    ],
  },
  {
    id: 6,
    slug: 'denim-gray-slim-jeans',
    name: 'Denim Gray Slim Jeans',
    category: 'Jeans',
    description: 'Modern slim-fit jeans in sophisticated gray. Stretch denim for comfort.',
    price: 64.99,
    sizes: ['30', '32', '34', '36', '38'],
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80',
      'https://images.unsplash.com/photo-1604176354204-9268737828e4?w=800&q=80',
    ],
  },
  {
    id: 7,
    slug: 'urban-street-jacket',
    name: 'Urban Street Jacket',
    category: 'Jacket',
    description: 'Contemporary street-style jacket with modern details. Water-resistant fabric.',
    price: 149.99,
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80',
      'https://images.unsplash.com/photo-1548126032-079d3e1c8e3d?w=800&q=80',
    ],
    discount: 15,
  },
  {
    id: 8,
    slug: 'minimal-overshirt',
    name: 'Minimal Overshirt',
    category: 'Shirt',
    description: 'Versatile overshirt for layering. Premium cotton with relaxed fit.',
    price: 79.99,
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80',
      'https://images.unsplash.com/photo-1598032895397-b9c644f8d63a?w=800&q=80',
    ],
  },
  {
    id: 9,
    slug: 'charcoal-henley',
    name: 'Charcoal Henley',
    category: 'T-Shirt',
    description: 'Classic henley in charcoal gray. Soft cotton blend with button placket.',
    price: 39.99,
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=80',
      'https://images.unsplash.com/photo-1620799139834-6b8f844fbe61?w=800&q=80',
    ],
  },
  {
    id: 10,
    slug: 'black-slim-jeans',
    name: 'Black Slim Jeans',
    category: 'Jeans',
    description: 'Sleek black jeans with modern slim fit. Premium stretch denim.',
    price: 69.99,
    sizes: ['30', '32', '34', '36', '38'],
    images: [
      'https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=800&q=80',
      'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=800&q=80',
    ],
  },
  {
    id: 11,
    slug: 'bomber-jacket',
    name: 'Classic Bomber Jacket',
    category: 'Jacket',
    description: 'Timeless bomber jacket with ribbed cuffs. Lightweight and versatile.',
    price: 129.99,
    sizes: ['M', 'L', 'XL', 'XXL'],
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80',
      'https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=800&q=80',
    ],
  },
  {
    id: 12,
    slug: 'oxford-shirt',
    name: 'Oxford Button-Down',
    category: 'Shirt',
    description: 'Classic oxford shirt in premium cotton. Perfect for smart-casual looks.',
    price: 54.99,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80',
    ],
    discount: 20,
  },
];
