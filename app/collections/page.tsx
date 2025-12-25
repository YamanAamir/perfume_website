import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sparkles } from "lucide-react"

const collections = [
  {
    id: "floral",
    name: "Floral Symphony",
    description: "Delicate blooms and elegant notes that capture the essence of nature's most beautiful flowers",
    longDescription:
      "Our Floral collection celebrates the timeless beauty of flowers. From delicate rose petals to exotic jasmine, each fragrance tells a story of romance and elegance. Perfect for those who appreciate classic sophistication.",
    image: "/luxury-floral-perfume-arrangement.jpg",
    products: 8,
    priceRange: "$125 - $195",
  },
  {
    id: "oriental",
    name: "Oriental Mystique",
    description: "Rich spices, warm amber, and exotic ingredients that evoke mystery and sensuality",
    longDescription:
      "Journey to the East with our Oriental collection. Featuring rare oud, precious saffron, and warming spices, these fragrances are bold, mysterious, and utterly captivating. For those who dare to be different.",
    image: "/luxury-oriental-perfume-with-spices.jpg",
    products: 6,
    priceRange: "$165 - $225",
  },
  {
    id: "fresh",
    name: "Fresh Essence",
    description: "Crisp citrus, aquatic notes, and refreshing greens that invigorate the senses",
    longDescription:
      "Experience the vitality of our Fresh collection. Clean, bright, and energizing, these fragrances feature zesty citrus, cool mint, and oceanic notes. Perfect for everyday wear and warm weather.",
    image: "/luxury-fresh-perfume-with-citrus.jpg",
    products: 7,
    priceRange: "$95 - $145",
  },
  {
    id: "woody",
    name: "Woody Heritage",
    description: "Earthy woods, aromatic herbs, and natural elements that ground and inspire",
    longDescription:
      "Our Woody collection honors nature's strength. Featuring cedarwood, sandalwood, and vetiver, these fragrances are warm, sophisticated, and timeless. Ideal for those who appreciate natural elegance.",
    image: "/luxury-perfume-bottle-on-elegant-dark-surface.jpg",
    products: 5,
    priceRange: "$155 - $185",
  },
]

export default function CollectionsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-accent py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/luxury-perfume-bottle-on-elegant-dark-surface.jpg')] bg-cover bg-center opacity-20" />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Curated Collections</span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-balance mb-6 tracking-tight">
            Our Collections
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Each collection tells a unique story, crafted with the finest ingredients and timeless expertise
          </p>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {collections.map((collection, index) => (
              <div
                key={collection.id}
                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
              >
                <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <Card className="overflow-hidden border-2">
                    <div className="aspect-[4/3] bg-accent relative overflow-hidden group">
                      <div
                        className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                        style={{ backgroundImage: `url(${collection.image})` }}
                      />
                    </div>
                  </Card>
                </div>

                <div className={`space-y-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div>
                    <h2 className="font-serif text-4xl md:text-5xl mb-4 text-balance">{collection.name}</h2>
                    <p className="text-lg text-muted-foreground leading-relaxed mb-4">{collection.description}</p>
                    <p className="text-muted-foreground leading-relaxed">{collection.longDescription}</p>
                  </div>

                  <div className="flex items-center gap-8 py-4 border-t border-b">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Products</p>
                      <p className="font-semibold text-lg">{collection.products}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Price Range</p>
                      <p className="font-semibold text-lg">{collection.priceRange}</p>
                    </div>
                  </div>

                  <Button asChild size="lg">
                    <Link href={`/shop?collection=${collection.id}`}>Explore {collection.name}</Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-4 text-balance">Can't Decide?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90 leading-relaxed">
            Explore our complete collection and discover your signature scent
          </p>
          <Button asChild variant="secondary" size="lg">
            <Link href="/shop">View All Products</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
