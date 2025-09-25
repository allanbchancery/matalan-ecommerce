'use client';

import { useState, useMemo } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { ProductGrid } from '@/components/product/product-grid';
import { Button } from '@/components/ui/button';
import { SlidersHorizontalIcon } from 'lucide-react';
import { mockProducts } from '@/lib/mock-data';

export default function ProductsPage() {
  const [sortBy, setSortBy] = useState('POPULARITY');
  const [showFilters, setShowFilters] = useState(false);

  // Using mock data temporarily while debugging API integration
  const products = useMemo(() => {
    let sorted = [...mockProducts];

    switch (sortBy) {
      case 'PRICE_LOW_TO_HIGH':
        sorted.sort((a, b) =>
          parseFloat(a.variants[0].price.price.amount) - parseFloat(b.variants[0].price.price.amount)
        );
        break;
      case 'PRICE_HIGH_TO_LOW':
        sorted.sort((a, b) =>
          parseFloat(b.variants[0].price.price.amount) - parseFloat(a.variants[0].price.price.amount)
        );
        break;
      case 'NAME_ALPHABETICALLY':
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'NEWEST_TO_OLDEST':
        // Mock data doesn't have dates, so keep as is
        break;
      default: // POPULARITY
        sorted.sort((a, b) => (b.reviews?.total || 0) - (a.reviews?.total || 0));
    }

    return sorted;
  }, [sortBy]);

  const total = products.length;
  const hasMore = false; // Mock data doesn't have pagination

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Header Section */}
        <div className="bg-muted/30 border-b">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">All Products</h1>
                <p className="text-muted-foreground mt-1">
                  {total > 0 ? `${total} products available` : 'Discover our range'}
                </p>
              </div>

              <div className="flex items-center gap-4">
                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="POPULARITY">Most Popular</option>
                  <option value="PRICE_LOW_TO_HIGH">Price: Low to High</option>
                  <option value="PRICE_HIGH_TO_LOW">Price: High to Low</option>
                  <option value="NAME_ALPHABETICALLY">Name A-Z</option>
                  <option value="NEWEST_TO_OLDEST">Newest First</option>
                </select>

                {/* Filters Toggle */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className="hidden md:flex"
                >
                  <SlidersHorizontalIcon className="h-4 w-4 mr-2" />
                  Filters
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="flex gap-8">
            {/* Filters Sidebar - Hidden on mobile, toggleable on desktop */}
            {showFilters && (
              <aside className="w-64 hidden md:block">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="font-semibold mb-4">Filters</h3>
                  <p className="text-sm text-muted-foreground">
                    Filter options will be implemented here.
                  </p>
                </div>
              </aside>
            )}

            {/* Products Grid */}
            <div className="flex-1">
              <ProductGrid products={products} loading={false} />

              {/* No products message */}
              {products.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-lg text-muted-foreground">No products found.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
