"use client"

import { useState } from "react"
import { use } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Heart, Star, Truck, Shield, RefreshCw } from "lucide-react"

const productsData = {
  "1": {
    id: 1,
    name: "Midnight Rose",
    category: "Floral",
    type: "Eau de Parfum",
    price: 145,
    rating: 4.8,
    reviews: 127,
    description:
      "A captivating floral fragrance that blooms with elegance. Midnight Rose opens with fresh bergamot and pink pepper, transitions into a heart of Turkish rose and peony, and settles into a warm base of patchouli and white musk.",
    notes: {
      top: ["Bergamot", "Pink Pepper", "Mandarin"],
      heart: ["Turkish Rose", "Peony", "Jasmine"],
      base: ["Patchouli", "White Musk", "Vanilla"],
    },
    size: "50ml / 1.7 fl oz",
    images: [
      "/luxury-perfume-bottle-minimal.jpg",
      "/luxury-floral-perfume-arrangement.jpg",
      "/luxury-perfume-bottle-on-elegant-dark-surface.jpg",
    ],
  },
  "2": {
    id: 2,
    name: "Velvet Oud",
    category: "Oriental",
    type: "Eau de Parfum",
    price: 185,
    rating: 4.9,
    reviews: 93,
    description:
      "An opulent oriental fragrance featuring the finest oud wood. Rich, mysterious, and endlessly sophisticated, this scent combines rare ingredients for a truly luxurious experience.",
    notes: {
      top: ["Saffron", "Cardamom", "Orange Blossom"],
      heart: ["Oud Wood", "Rose", "Leather"],
      base: ["Amber", "Sandalwood", "Musk"],
    },
    size: "50ml / 1.7 fl oz",
    images: [
      "/luxury-perfume-bottle-minimal.jpg",
      "/luxury-oriental-perfume-with-spices.jpg",
      "/luxury-perfume-bottle-on-elegant-dark-surface.jpg",
    ],
  },
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const product = productsData[resolvedParams.id as keyof typeof productsData] || productsData["1"]
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/shop" className="hover:text-foreground transition-colors">
            Shop
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square bg-accent rounded-lg overflow-hidden">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${product.images[selectedImage]})` }}
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square bg-accent rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === index ? "border-primary" : "border-transparent hover:border-muted"
                  }`}
                >
                  <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${image})` }} />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <Badge variant="secondary" className="mb-3">
                {product.type}
              </Badge>
              <h1 className="font-serif text-4xl md:text-5xl mb-2">{product.name}</h1>
              <p className="text-lg text-muted-foreground mb-4">{product.category}</p>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-primary text-primary" : "text-muted"}`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>
              <p className="text-3xl font-semibold mb-6">${product.price}</p>
            </div>

            <p className="text-muted-foreground leading-relaxed">{product.description}</p>

            <div className="border-t border-b py-4">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Size:</span> {product.size}
              </p>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center border rounded-md">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4"
                  >
                    -
                  </Button>
                  <span className="px-6 font-semibold">{quantity}</span>
                  <Button variant="ghost" size="sm" onClick={() => setQuantity(quantity + 1)} className="px-4">
                    +
                  </Button>
                </div>
              </div>

              <div className="flex gap-3">
                <Button size="lg" className="flex-1">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
                <Button size="lg" variant="outline">
                  <Heart className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Product Features */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="flex flex-col items-center text-center gap-2">
                <Truck className="w-6 h-6 text-primary" />
                <p className="text-xs text-muted-foreground">Free Shipping</p>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Shield className="w-6 h-6 text-primary" />
                <p className="text-xs text-muted-foreground">Authentic</p>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <RefreshCw className="w-6 h-6 text-primary" />
                <p className="text-xs text-muted-foreground">Easy Returns</p>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <Tabs defaultValue="notes" className="mb-16">
          <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
            <TabsTrigger
              value="notes"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary"
            >
              Fragrance Notes
            </TabsTrigger>
            <TabsTrigger
              value="details"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary"
            >
              Details
            </TabsTrigger>
            <TabsTrigger
              value="reviews"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary"
            >
              Reviews
            </TabsTrigger>
          </TabsList>

          <TabsContent value="notes" className="mt-8">
            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4 text-lg">Top Notes</h3>
                  <ul className="space-y-2">
                    {product.notes.top.map((note) => (
                      <li key={note} className="text-muted-foreground">
                        {note}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4 text-lg">Heart Notes</h3>
                  <ul className="space-y-2">
                    {product.notes.heart.map((note) => (
                      <li key={note} className="text-muted-foreground">
                        {note}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4 text-lg">Base Notes</h3>
                  <ul className="space-y-2">
                    {product.notes.base.map((note) => (
                      <li key={note} className="text-muted-foreground">
                        {note}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="details" className="mt-8">
            <Card>
              <CardContent className="p-6">
                <dl className="space-y-4">
                  <div className="flex justify-between border-b pb-3">
                    <dt className="font-semibold">Type</dt>
                    <dd className="text-muted-foreground">{product.type}</dd>
                  </div>
                  <div className="flex justify-between border-b pb-3">
                    <dt className="font-semibold">Fragrance Family</dt>
                    <dd className="text-muted-foreground">{product.category}</dd>
                  </div>
                  <div className="flex justify-between border-b pb-3">
                    <dt className="font-semibold">Size</dt>
                    <dd className="text-muted-foreground">{product.size}</dd>
                  </div>
                  <div className="flex justify-between border-b pb-3">
                    <dt className="font-semibold">Longevity</dt>
                    <dd className="text-muted-foreground">6-8 hours</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="font-semibold">Season</dt>
                    <dd className="text-muted-foreground">All Seasons</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="mt-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="text-center">
                    <p className="text-4xl font-bold">{product.rating}</p>
                    <div className="flex items-center gap-1 mt-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-primary text-primary" : "text-muted"}`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{product.reviews} reviews</p>
                  </div>
                </div>
                <div className="text-center text-muted-foreground py-8">
                  <p>Customer reviews coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Related Products */}
        <section>
          <h2 className="font-serif text-3xl mb-8">You May Also Like</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[3, 4, 5, 6].map((id) => (
              <Link key={id} href={`/product/${id}`} className="group">
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-square bg-accent relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('/luxury-perfume-bottle-minimal.jpg')] bg-cover bg-center group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-serif text-lg mb-1">Related Perfume {id}</h3>
                    <p className="text-sm text-muted-foreground mb-2">Fragrance Family</p>
                    <p className="font-semibold">$145</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
