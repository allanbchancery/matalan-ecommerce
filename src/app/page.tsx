import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { ArrowRightIcon, TruckIcon, ShieldCheckIcon, StarIcon } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-blue-600 to-purple-700 text-white">
          <div className="container mx-auto px-4 py-20">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Affordable Fashion & Homeware
              </h1>
              <p className="text-xl md:text-2xl mb-8 opacity-90">
                Great value, quality products with free delivery on orders over £50
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/products">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                    Shop All Products
                    <ArrowRightIcon className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/products">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                    Browse Collection
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <TruckIcon className="h-12 w-12 mx-auto mb-4 text-primary" />
                <h3 className="text-xl font-semibold mb-2">Free Delivery</h3>
                <p className="text-muted-foreground">
                  Free delivery on orders over £50. Fast and reliable shipping across the UK.
                </p>
              </div>
              <div className="text-center">
                <ShieldCheckIcon className="h-12 w-12 mx-auto mb-4 text-primary" />
                <h3 className="text-xl font-semibold mb-2">Quality Guarantee</h3>
                <p className="text-muted-foreground">
                  All our products come with a quality guarantee. Shop with confidence.
                </p>
              </div>
              <div className="text-center">
                <StarIcon className="h-12 w-12 mx-auto mb-4 text-primary" />
                <h3 className="text-xl font-semibold mb-2">Customer Favorite</h3>
                <p className="text-muted-foreground">
                  Join millions of satisfied customers who choose Matalan for their fashion needs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {[
                { name: 'Women', href: '/women', color: 'bg-pink-100' },
                { name: 'Men', href: '/men', color: 'bg-blue-100' },
                { name: 'Kids', href: '/kids', color: 'bg-green-100' },
                { name: 'Home', href: '/home', color: 'bg-yellow-100' },
                { name: 'Beauty', href: '/beauty', color: 'bg-purple-100' },
              ].map((category) => (
                <Link
                  key={category.name}
                  href={category.href}
                  className={`${category.color} rounded-lg p-8 text-center hover:shadow-lg transition-shadow`}
                >
                  <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">Shop now</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Shop?</h2>
            <p className="text-xl mb-8 opacity-90">
              Discover amazing deals and quality products at unbeatable prices.
            </p>
            <Button size="lg" variant="secondary">
              Start Shopping
              <ArrowRightIcon className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
