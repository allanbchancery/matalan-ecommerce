import { Product } from './graphql/types';

// Generate placeholder images using data URLs to avoid external dependencies
const createPlaceholderImage = (color: string, text: string) => {
  const svg = `
    <svg width="400" height="400" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="400" fill="${color}"/>
      <text x="200" y="200" font-family="Arial" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle">${text}</text>
    </svg>
  `;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
};

export const mockProducts: Product[] = [
  {
    sku: 'MAT001',
    title: 'Classic Cotton T-Shirt',
    url: '/products/classic-cotton-t-shirt',
    images: [
      {
        thumbnail: createPlaceholderImage('#3B82F6', 'T-Shirt'),
        largeProduct: createPlaceholderImage('#3B82F6', 'T-Shirt'),
      }
    ],
    variants: [
      {
        sku: 'MAT001-S',
        title: 'Classic Cotton T-Shirt - Small',
        price: {
          price: { amount: '12.99', currency: 'GBP' },
          rrp: { amount: '19.99', currency: 'GBP' }
        },
        inStock: true,
        availabilityMessage: 'In stock',
      }
    ],
    brand: { name: 'Matalan' },
    reviews: {
      total: 24,
      averageScore: 4.2
    }
  },
  {
    sku: 'MAT002',
    title: 'Slim Fit Chinos',
    url: '/products/slim-fit-chinos',
    images: [
      {
        thumbnail: createPlaceholderImage('#10B981', 'Chinos'),
        largeProduct: createPlaceholderImage('#10B981', 'Chinos'),
      }
    ],
    variants: [
      {
        sku: 'MAT002-32',
        title: 'Slim Fit Chinos - 32"',
        price: {
          price: { amount: '24.99', currency: 'GBP' },
          rrp: { amount: '34.99', currency: 'GBP' }
        },
        inStock: true,
        availabilityMessage: 'In stock',
      }
    ],
    brand: { name: 'Matalan' },
    reviews: {
      total: 18,
      averageScore: 4.5
    }
  },
  {
    sku: 'MAT003',
    title: 'Wool Blend Coat',
    url: '/products/wool-blend-coat',
    images: [
      {
        thumbnail: createPlaceholderImage('#8B5CF6', 'Coat'),
        largeProduct: createPlaceholderImage('#8B5CF6', 'Coat'),
      }
    ],
    variants: [
      {
        sku: 'MAT003-M',
        title: 'Wool Blend Coat - Medium',
        price: {
          price: { amount: '79.99', currency: 'GBP' },
          rrp: { amount: '119.99', currency: 'GBP' }
        },
        inStock: true,
        availabilityMessage: 'In stock',
      }
    ],
    brand: { name: 'Matalan' },
    reviews: {
      total: 12,
      averageScore: 4.7
    }
  },
  {
    sku: 'MAT004',
    title: 'Leather Ankle Boots',
    url: '/products/leather-ankle-boots',
    images: [
      {
        thumbnail: createPlaceholderImage('#F59E0B', 'Boots'),
        largeProduct: createPlaceholderImage('#F59E0B', 'Boots'),
      }
    ],
    variants: [
      {
        sku: 'MAT004-7',
        title: 'Leather Ankle Boots - Size 7',
        price: {
          price: { amount: '49.99', currency: 'GBP' },
          rrp: { amount: '69.99', currency: 'GBP' }
        },
        inStock: false,
        availabilityMessage: 'Out of stock',
      }
    ],
    brand: { name: 'Matalan' },
    reviews: {
      total: 31,
      averageScore: 4.3
    }
  },
  {
    sku: 'MAT005',
    title: 'Cotton Bed Sheets',
    url: '/products/cotton-bed-sheets',
    images: [
      {
        thumbnail: createPlaceholderImage('#EF4444', 'Bedding'),
        largeProduct: createPlaceholderImage('#EF4444', 'Bedding'),
      }
    ],
    variants: [
      {
        sku: 'MAT005-KS',
        title: 'Cotton Bed Sheets - King Size',
        price: {
          price: { amount: '39.99', currency: 'GBP' },
          rrp: { amount: '54.99', currency: 'GBP' }
        },
        inStock: true,
        availabilityMessage: 'In stock',
      }
    ],
    brand: { name: 'Matalan Home' },
    reviews: {
      total: 8,
      averageScore: 4.1
    }
  },
  {
    sku: 'MAT006',
    title: 'Kids Denim Jacket',
    url: '/products/kids-denim-jacket',
    images: [
      {
        thumbnail: createPlaceholderImage('#06B6D4', 'Kids'),
        largeProduct: createPlaceholderImage('#06B6D4', 'Kids'),
      }
    ],
    variants: [
      {
        sku: 'MAT006-10',
        title: 'Kids Denim Jacket - Age 10',
        price: {
          price: { amount: '19.99', currency: 'GBP' },
          rrp: { amount: '29.99', currency: 'GBP' }
        },
        inStock: true,
        availabilityMessage: 'In stock',
      }
    ],
    brand: { name: 'Matalan Kids' },
    reviews: {
      total: 15,
      averageScore: 4.4
    }
  }
];
