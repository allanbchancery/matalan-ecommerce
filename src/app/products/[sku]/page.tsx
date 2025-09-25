'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { ProductGrid } from '@/components/product/product-grid';
import { mockProducts } from '@/lib/mock-data';
import { StarIcon, TruckIcon, ShieldCheckIcon, ArrowLeftIcon, HeartIcon, ShareIcon } from 'lucide-react';

export default function ProductDetailPage() {
  const params = useParams();
  const sku = params.sku as string;

  // Find the product by SKU
  const product = mockProducts.find(p => p.sku === sku);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
            <p className="text-muted-foreground mb-6">
              Sorry, we couldn't find the product you're looking for.
            </p>
            <Link href="/products">
              <Button>
                <ArrowLeftIcon className="h-4 w-4 mr-2" />
                Back to Products
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const mainVariant = product.variants[0];
  const hasDiscount = mainVariant.price.price.amount !== mainVariant.price.rrp.amount;
  const discountPercentage = hasDiscount
    ? Math.round((1 - parseFloat(mainVariant.price.price.amount) / parseFloat(mainVariant.price.rrp.amount)) * 100)
    : 0;

  // Get related products (excluding current product)
  const relatedProducts = mockProducts.filter(p => p.sku !== sku).slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-muted/30 border-b">
          <div className="container mx-auto px-4 py-3">
            <nav className="text-sm">
              <Link href="/" className="text-muted-foreground hover:text-foreground">Home</Link>
              <span className="mx-2 text-muted-foreground">/</span>
              <Link href="/products" className="text-muted-foreground hover:text-foreground">Products</Link>
              <span className="mx-2 text-muted-foreground">/</span>
              <span className="text-foreground">{product.title}</span>
            </nav>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="aspect-square relative overflow-hidden rounded-lg bg-gray-100">
                <Image
                  src={product.images[0].largeProduct}
                  alt={product.title}
                  fill
                  className="object-cover"
                  priority
                />
                {hasDiscount && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    -{discountPercentage}%
                  </div>
                )}
              </div>

              {/* Thumbnail gallery placeholder */}
              <div className="flex gap-2 overflow-x-auto">
                {product.images.slice(0, 4).map((image, index) => (
                  <div key={index} className="w-20 h-20 relative flex-shrink-0 rounded border-2 border-transparent hover:border-primary cursor-pointer">
                    <Image
                      src={image.thumbnail}
                      alt={`${product.title} ${index + 1}`}
                      fill
                      className="object-cover rounded"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Information */}
            <div className="space-y-6">
              {/* Brand and Title */}
              <div>
                {product.brand && (
                  <p className="text-sm text-muted-foreground mb-2">{product.brand.name}</p>
                )}
                <h1 className="text-3xl font-bold mb-4">{product.title}</h1>

                {/* Rating */}
                {product.reviews && product.reviews.total > 0 && (
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <StarIcon
                          key={i}
                          className={`h-5 w-5 ${
                            i < Math.floor(product.reviews!.averageScore)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {product.reviews.averageScore} ({product.reviews.total} reviews)
                    </span>
                  </div>
                )}
              </div>

              {/* Price */}
              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold">£{mainVariant.price.price.amount}</span>
                {hasDiscount && (
                  <span className="text-xl text-muted-foreground line-through">
                    £{mainVariant.price.rrp.amount}
                  </span>
                )}
              </div>

              {/* Stock Status */}
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${mainVariant.inStock ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <span className={`text-sm font-medium ${mainVariant.inStock ? 'text-green-700' : 'text-red-700'}`}>
                  {mainVariant.availabilityMessage}
                </span>
              </div>

              {/* Actions */}
              <div className="flex gap-4">
                <Button
                  size="lg"
                  className="flex-1"
                  disabled={!mainVariant.inStock}
                >
                  {mainVariant.inStock ? 'Add to Basket' : 'Out of Stock'}
                </Button>
                <Button variant="outline" size="lg">
                  <HeartIcon className="h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg">
                  <ShareIcon className="h-5 w-5" />
                </Button>
              </div>

              {/* Features */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-muted/30 rounded-lg">
                  <TruckIcon className="h-6 w-6 text-primary" />
                  <div>
                    <p className="font-medium">Free Delivery</p>
                    <p className="text-sm text-muted-foreground">On orders over £50</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-muted/30 rounded-lg">
                  <ShieldCheckIcon className="h-6 w-6 text-primary" />
                  <div>
                    <p className="font-medium">Quality Guarantee</p>
                    <p className="text-sm text-muted-foreground">30-day returns</p>
                  </div>
                </div>
              </div>

              {/* Product Details */}
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">Product Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">SKU:</span>
                    <span>{product.sku}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Brand:</span>
                    <span>{product.brand?.name || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Category:</span>
                    <span>Matalan Collection</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-16 border-t pt-16">
              <h2 className="text-2xl font-bold mb-8">You Might Also Like</h2>
              <ProductGrid products={relatedProducts} loading={false} />
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
