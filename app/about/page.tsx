import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Heart, Leaf, Users } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-accent py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/perfume-artisan-crafting-fragrance.jpg')] bg-cover bg-center opacity-20" />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-balance mb-6 tracking-tight">Our Story</h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Crafting timeless fragrances with passion, artistry, and dedication since 2003
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <p className="text-xl leading-relaxed text-muted-foreground mb-6">
                For over two decades, LUXE has been at the forefront of luxury perfumery, creating exceptional
                fragrances that transcend time and trend. Our journey began with a simple belief: that scent is the most
                powerful form of self-expression.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground mb-6">
                Founded in Paris in 2003, we've grown from a small artisan workshop to an internationally recognized
                perfume house, while never losing sight of what makes us special—our unwavering commitment to quality,
                craftsmanship, and authenticity.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Every LUXE fragrance is a masterpiece, carefully composed by our master perfumers using only the finest
                ingredients sourced from around the world. From Bulgarian rose to Indian sandalwood, from Tunisian
                neroli to Indonesian patchouli, we travel the globe to find nature's most precious essences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl mb-4 text-balance">Our Values</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              The principles that guide everything we create
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card>
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-xl">Excellence</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We refuse to compromise on quality, using only the finest ingredients and traditional techniques
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-xl">Passion</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Every fragrance is crafted with love and dedication by artisans who truly care about their craft
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Leaf className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-xl">Sustainability</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We're committed to ethical sourcing and environmental responsibility in all our practices
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-xl">Community</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We believe in creating connections and sharing the joy of beautiful fragrances with the world
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Craftsmanship Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-serif text-4xl md:text-5xl text-balance">The Art of Perfumery</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Creating a LUXE fragrance is a meticulous process that combines centuries-old techniques with modern
                innovation. Our master perfumers spend months—sometimes years—perfecting each composition.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From the initial concept to the final bottle, every step is carefully monitored to ensure that each
                fragrance meets our exacting standards. We test hundreds of variations, adjusting the balance of top,
                heart, and base notes until we achieve perfection.
              </p>
              <div className="grid grid-cols-3 gap-6 pt-6">
                <div>
                  <p className="text-3xl font-bold text-primary mb-1">20+</p>
                  <p className="text-sm text-muted-foreground">Years of Excellence</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary mb-1">150+</p>
                  <p className="text-sm text-muted-foreground">Unique Fragrances</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary mb-1">50K+</p>
                  <p className="text-sm text-muted-foreground">Happy Customers</p>
                </div>
              </div>
            </div>

            <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-accent">
              <div className="absolute inset-0 bg-[url('/perfume-artisan-crafting-fragrance.jpg')] bg-cover bg-center" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-4 text-balance">Experience the LUXE Difference</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90 leading-relaxed">
            Discover our collection of luxury fragrances crafted with passion and expertise
          </p>
          <Button asChild variant="secondary" size="lg">
            <Link href="/shop">Shop Now</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
