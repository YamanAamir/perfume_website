import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, ShoppingBag, Shield, Truck } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-accent min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('/luxury-perfume-bottle-on-elegant-dark-surface.jpg')] bg-cover bg-center opacity-30" />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-balance mb-6 tracking-tight">
            Essence of Elegance
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Discover our curated collection of luxury fragrances crafted for those who appreciate the finer things in
            life
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button asChild size="lg" className="text-base">
              <Link href="/shop">Explore Collection</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base bg-transparent">
              <Link href="/shop">Shop Best Sellers</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-20 md:py-32 container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl mb-4 text-balance">Featured Collections</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Explore our signature scent families, each telling a unique story
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Link href="/shop?collection=floral" className="group">
            <Card className="overflow-hidden border-2 hover:border-primary transition-all">
              <div className="aspect-[3/4] bg-accent relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/luxury-floral-perfume-arrangement.jpg')] bg-cover bg-center group-hover:scale-105 transition-transform duration-500" />
              </div>
              <CardContent className="p-6 text-center">
                <h3 className="font-serif text-2xl mb-2">Floral Symphony</h3>
                <p className="text-muted-foreground">Delicate blooms & elegant notes</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/shop?collection=oriental" className="group">
            <Card className="overflow-hidden border-2 hover:border-primary transition-all">
              <div className="aspect-[3/4] bg-accent relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/luxury-oriental-perfume-with-spices.jpg')] bg-cover bg-center group-hover:scale-105 transition-transform duration-500" />
              </div>
              <CardContent className="p-6 text-center">
                <h3 className="font-serif text-2xl mb-2">Oriental Mystique</h3>
                <p className="text-muted-foreground">Rich spices & warm amber</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/shop?collection=fresh" className="group">
            <Card className="overflow-hidden border-2 hover:border-primary transition-all">
              <div className="aspect-[3/4] bg-accent relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/luxury-fresh-perfume-with-citrus.jpg')] bg-cover bg-center group-hover:scale-105 transition-transform duration-500" />
              </div>
              <CardContent className="p-6 text-center">
                <h3 className="font-serif text-2xl mb-2">Fresh Essence</h3>
                <p className="text-muted-foreground">Crisp citrus & aquatic notes</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl mb-4 text-balance">Best Sellers</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              Our most beloved fragrances, chosen by connoisseurs worldwide
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestSellers.map((product) => (
              <Link key={product.id} href={`/product/${product.id}`} className="group">
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-square bg-accent relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('/luxury-perfume-bottle-minimal.jpg')] bg-cover bg-center group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-serif text-xl mb-2">{product.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{product.category}</p>
                    <p className="font-semibold text-lg">${product.price}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link href="/shop">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-square rounded-lg overflow-hidden bg-accent">
              <div className="absolute inset-0 bg-[url('/perfume-artisan-crafting-fragrance.jpg')] bg-cover bg-center" />
            </div>
            <div className="space-y-6">
              <h2 className="font-serif text-4xl md:text-5xl text-balance">The Art of Fragrance</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                For over two decades, we've been crafting exceptional fragrances that capture life's most precious
                moments. Each scent is a masterpiece, carefully composed using the finest ingredients sourced from
                around the world.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Our master perfumers blend traditional techniques with modern innovation, creating timeless scents that
                tell your unique story.
              </p>
              <Button asChild variant="outline" size="lg">
                <Link href="/about">Discover Our Story</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 border-y">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Premium Quality</h3>
                <p className="text-sm text-muted-foreground">Finest ingredients worldwide</p>
              </div>
            </div>

            <div className="flex flex-col items-center text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Truck className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Free Shipping</h3>
                <p className="text-sm text-muted-foreground">On orders over $100</p>
              </div>
            </div>

            <div className="flex flex-col items-center text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Shield className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Authenticity Guaranteed</h3>
                <p className="text-sm text-muted-foreground">100% genuine products</p>
              </div>
            </div>

            <div className="flex flex-col items-center text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Easy Returns</h3>
                <p className="text-sm text-muted-foreground">30-day return policy</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-4 text-balance">Join Our Community</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90 leading-relaxed">
            Subscribe to receive exclusive offers, new arrivals, and fragrance tips
          </p>
          <form className="max-w-md mx-auto flex gap-3">
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
            />
            <Button type="submit" variant="secondary" size="lg">
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </div>
  )
}

const bestSellers = [
  { id: 1, name: "Midnight Rose", category: "Floral", price: 145 },
  { id: 2, name: "Velvet Oud", category: "Oriental", price: 185 },
  { id: 3, name: "Citrus Breeze", category: "Fresh", price: 125 },
  { id: 4, name: "Amber Woods", category: "Woody", price: 165 },
]
