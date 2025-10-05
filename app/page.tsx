import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { FeaturedProducts } from "@/components/featured-products"
import { CategoryGrid } from "@/components/category-grid"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-secondary/30 overflow-hidden">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
            <div className="max-w-3xl">
              <h1 className="font-serif text-5xl md:text-7xl font-bold text-foreground mb-6 text-balance leading-tight">
                Discover Premium Quality
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed text-pretty">
                Elevate your lifestyle with our curated collection of exceptional products. From fashion to electronics,
                find everything you need in one place.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/products">
                  <Button size="lg" className="w-full sm:w-auto">
                    Shop Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/products?category=electronics">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                    View Collections
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Decorative element */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-accent/10 to-transparent pointer-events-none" />
        </section>

        {/* Featured Products */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
                Featured Products
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
                Handpicked selections from our premium collection
              </p>
            </div>
            <FeaturedProducts />
          </div>
        </section>

        {/* Categories */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
                Shop by Category
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
                Explore our diverse range of premium products
              </p>
            </div>
            <CategoryGrid />
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-primary text-primary-foreground rounded-2xl p-8 md:p-16 text-center">
              <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4 text-balance">Join Our Community</h2>
              <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90 text-pretty">
                Subscribe to get special offers, free giveaways, and exclusive deals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg bg-primary-foreground text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <Button size="lg" variant="secondary">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
