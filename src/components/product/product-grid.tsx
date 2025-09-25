import { ProductCard } from './product-card';

interface ProductGridProps {
  products: Array<{
    sku: string;
    title: string;
    url: string;
    images: Array<{
      thumbnail: string;
      largeProduct: string;
    }>;
    variants: Array<{
      sku: string;
      title: string;
      price: {
        price: {
          amount: string;
          currency: string;
        };
        rrp: {
          amount: string;
          currency: string;
        };
      };
      inStock: boolean;
      availabilityMessage: string;
    }>;
    brand?: {
      name: string;
    };
    reviews?: {
      total: number;
      averageScore: number;
    };
  }>;
  loading?: boolean;
}

export function ProductGrid({ products, loading }: ProductGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="bg-white rounded-lg shadow-sm overflow-hidden animate-pulse">
            <div className="aspect-square bg-gray-200"></div>
            <div className="p-4 space-y-3">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-6 bg-gray-200 rounded w-1/2"></div>
              <div className="h-8 bg-gray-200 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-muted-foreground">No products found.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.sku} product={product} />
      ))}
    </div>
  );
}
