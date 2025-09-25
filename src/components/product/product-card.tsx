import Image from 'next/image';
import Link from 'next/link';
import { StarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ProductCardProps {
  product: {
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
      content?: Array<{
        key: string;
        value: {
          value?: string;
          content?: {
            content: string;
          };
        };
      }>;
    }>;
    brand?: {
      name: string;
    };
    reviews?: {
      total: number;
      averageScore: number;
    };
    options?: Array<{
      key: string;
      localizedKey?: string;
      choices: Array<{
        key: string;
        title: string;
      }>;
    }>;
  };
}

export function ProductCard({ product }: ProductCardProps) {
  const mainVariant = product.variants[0];
  const image = product.images[0];
  const hasDiscount = mainVariant.price.price.amount !== mainVariant.price.rrp.amount;

  return (
    <div className="group bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
      <Link href={`/products/${product.sku}`} className="block">
        <div className="aspect-square relative overflow-hidden bg-gray-100">
          {image && (
            <Image
              src={image.largeProduct}
              alt={product.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-200"
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              unoptimized
            />
          )}
          {!mainVariant.inStock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="text-white font-medium text-sm bg-black/75 px-3 py-1 rounded">
                Out of Stock
              </span>
            </div>
          )}
        </div>
      </Link>

      <div className="p-4">
        {product.brand && (
          <p className="text-sm text-muted-foreground mb-1">{product.brand.name}</p>
        )}

        <Link href={`/products/${product.sku}`}>
          <h3 className="font-medium text-sm line-clamp-2 hover:text-primary transition-colors">
            {product.title}
          </h3>
        </Link>

        {product.reviews && product.reviews.total > 0 && (
          <div className="flex items-center gap-1 mt-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <StarIcon
                  key={i}
                  className={`h-3 w-3 ${
                    i < Math.floor(product.reviews!.averageScore)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              ({product.reviews.total})
            </span>
          </div>
        )}

        <div className="flex items-center gap-2 mt-2">
          <span className="font-semibold text-lg">
            £{mainVariant.price.price.amount}
          </span>
          {hasDiscount && (
            <span className="text-sm text-muted-foreground line-through">
              £{mainVariant.price.rrp.amount}
            </span>
          )}
        </div>

        <div className="mt-3">
          <Button
            className="w-full"
            disabled={!mainVariant.inStock}
            size="sm"
          >
            {mainVariant.inStock ? 'Add to Basket' : 'Out of Stock'}
          </Button>
        </div>
      </div>
    </div>
  );
}
