"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Filter } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Midnight Rose",
    category: "Floral",
    type: "Eau de Parfum",
    price: 145,
    image: "/luxury-perfume-bottle-minimal.jpg",
  },
  {
    id: 2,
    name: "Velvet Oud",
    category: "Oriental",
    type: "Eau de Parfum",
    price: 185,
    image: "/luxury-perfume-bottle-minimal.jpg",
  },
  {
    id: 3,
    name: "Citrus Breeze",
    category: "Fresh",
    type: "Eau de Toilette",
    price: 125,
    image: "/luxury-perfume-bottle-minimal.jpg",
  },
  {
    id: 4,
    name: "Amber Woods",
    category: "Woody",
    type: "Eau de Parfum",
    price: 165,
    image: "/luxury-perfume-bottle-minimal.jpg",
  },
  {
    id: 5,
    name: "Ocean Mist",
    category: "Fresh",
    type: "Eau de Toilette",
    price: 115,
    image: "/luxury-perfume-bottle-minimal.jpg",
  },
  {
    id: 6,
    name: "Rose Garden",
    category: "Floral",
    type: "Eau de Parfum",
    price: 155,
    image: "/luxury-perfume-bottle-minimal.jpg",
  },
  {
    id: 7,
    name: "Spice Route",
    category: "Oriental",
    type: "Parfum",
    price: 225,
    image: "/luxury-perfume-bottle-minimal.jpg",
  },
  {
    id: 8,
    name: "Cedar & Sage",
    category: "Woody",
    type: "Eau de Parfum",
    price: 175,
    image: "/luxury-perfume-bottle-minimal.jpg",
  },
  {
    id: 9,
    name: "Jasmine Night",
    category: "Floral",
    type: "Parfum",
    price: 195,
    image: "/luxury-perfume-bottle-minimal.jpg",
  },
  {
    id: 10,
    name: "Bergamot Sun",
    category: "Fresh",
    type: "Eau de Cologne",
    price: 95,
    image: "/luxury-perfume-bottle-minimal.jpg",
  },
  {
    id: 11,
    name: "Sandalwood Dream",
    category: "Woody",
    type: "Eau de Parfum",
    price: 185,
    image: "/luxury-perfume-bottle-minimal.jpg",
  },
  {
    id: 12,
    name: "Vanilla Noir",
    category: "Oriental",
    type: "Parfum",
    price: 215,
    image: "/luxury-perfume-bottle-minimal.jpg",
  },
]

export default function ShopPage() {
  const [priceRange, setPriceRange] = useState([50, 250])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category],
    )
  }

  const toggleType = (type: string) => {
    setSelectedTypes((prev) => (prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]))
  }

  const filteredProducts = products.filter((product) => {
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category)
    const matchesType = selectedTypes.length === 0 || selectedTypes.includes(product.type)
    return matchesPrice && matchesCategory && matchesType
  })

  const FilterContent = () => (
    <div className="space-y-8">
      {/* Price Range */}
      <div>
        <Label className="text-base font-semibold mb-4 block">Price Range</Label>
        <Slider value={priceRange} onValueChange={setPriceRange} min={50} max={250} step={5} className="mb-3" />
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>${priceRange[0]}</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>

      {/* Category Filter */}
      <div>
        <Label className="text-base font-semibold mb-4 block">Fragrance Family</Label>
        <div className="space-y-3">
          {["Floral", "Oriental", "Fresh", "Woody"].map((category) => (
            <div key={category} className="flex items-center gap-2">
              <Checkbox
                id={`category-${category}`}
                checked={selectedCategories.includes(category)}
                onCheckedChange={() => toggleCategory(category)}
              />
              <label htmlFor={`category-${category}`} className="text-sm cursor-pointer">
                {category}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Type Filter */}
      <div>
        <Label className="text-base font-semibold mb-4 block">Concentration</Label>
        <div className="space-y-3">
          {["Parfum", "Eau de Parfum", "Eau de Toilette", "Eau de Cologne"].map((type) => (
            <div key={type} className="flex items-center gap-2">
              <Checkbox
                id={`type-${type}`}
                checked={selectedTypes.includes(type)}
                onCheckedChange={() => toggleType(type)}
              />
              <label htmlFor={`type-${type}`} className="text-sm cursor-pointer">
                {type}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      <Button
        variant="outline"
        className="w-full bg-transparent"
        onClick={() => {
          setPriceRange([50, 250])
          setSelectedCategories([])
          setSelectedTypes([])
        }}
      >
        Clear All Filters
      </Button>
    </div>
  )

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="font-serif text-4xl md:text-5xl mb-4 text-balance">Our Collection</h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
            Explore our curated selection of luxury fragrances
          </p>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24">
              <h2 className="font-semibold text-lg mb-6">Filters</h2>
              <FilterContent />
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Mobile Filter Button */}
            <div className="flex items-center justify-between mb-6 lg:hidden">
              <p className="text-sm text-muted-foreground">{filteredProducts.length} products</p>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                  <h2 className="font-semibold text-lg mb-6">Filters</h2>
                  <FilterContent />
                </SheetContent>
              </Sheet>
            </div>

            {/* Products Count - Desktop */}
            <div className="hidden lg:flex items-center justify-between mb-8">
              <p className="text-sm text-muted-foreground">{filteredProducts.length} products</p>
            </div>

            {/* Products Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <Link key={product.id} href={`/product/${product.id}`} className="group">
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-square bg-accent relative overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                        style={{ backgroundImage: `url(${product.image})` }}
                      />
                    </div>
                    <CardContent className="p-6">
                      <p className="text-xs text-muted-foreground mb-2">{product.type}</p>
                      <h3 className="font-serif text-xl mb-1">{product.name}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{product.category}</p>
                      <p className="font-semibold text-lg">${product.price}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg mb-4">No products match your filters</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setPriceRange([50, 250])
                    setSelectedCategories([])
                    setSelectedTypes([])
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
