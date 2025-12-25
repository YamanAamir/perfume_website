"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Edit, Trash2, Search } from "lucide-react"

const initialProducts = [
  { id: 1, name: "Midnight Rose", category: "Floral", type: "Eau de Parfum", price: 145, stock: 45, status: "Active" },
  { id: 2, name: "Velvet Oud", category: "Oriental", type: "Eau de Parfum", price: 185, stock: 32, status: "Active" },
  { id: 3, name: "Citrus Breeze", category: "Fresh", type: "Eau de Toilette", price: 125, stock: 67, status: "Active" },
  { id: 4, name: "Amber Woods", category: "Woody", type: "Eau de Parfum", price: 165, stock: 28, status: "Active" },
  { id: 5, name: "Ocean Mist", category: "Fresh", type: "Eau de Toilette", price: 115, stock: 12, status: "Low Stock" },
  { id: 6, name: "Rose Garden", category: "Floral", type: "Eau de Parfum", price: 155, stock: 41, status: "Active" },
  { id: 7, name: "Spice Route", category: "Oriental", type: "Parfum", price: 225, stock: 19, status: "Active" },
  {
    id: 8,
    name: "Cedar & Sage",
    category: "Woody",
    type: "Eau de Parfum",
    price: 175,
    stock: 0,
    status: "Out of Stock",
  },
]

export default function AdminProductsPage() {
  const [products, setProducts] = useState(initialProducts)
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="border-b bg-background">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-serif text-3xl">Admin Dashboard</h1>
              <p className="text-muted-foreground">Welcome back, Admin</p>
            </div>
            <div className="flex gap-3">
              <Button asChild variant="outline" className="bg-transparent">
                <Link href="/">View Store</Link>
              </Button>
              <Button asChild variant="outline" className="bg-transparent">
                <Link href="/admin">Logout</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="border-b bg-background">
        <div className="container mx-auto px-4">
          <nav className="flex gap-6">
            <Link
              href="/admin/dashboard"
              className="py-4 px-2 border-b-2 border-transparent font-medium text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/admin/products"
              className="py-4 px-2 border-b-2 border-primary font-medium text-sm hover:text-primary transition-colors"
            >
              Products
            </Link>
            <Link
              href="/admin/orders"
              className="py-4 px-2 border-b-2 border-transparent font-medium text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Orders
            </Link>
            <Link
              href="/admin/customers"
              className="py-4 px-2 border-b-2 border-transparent font-medium text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Customers
            </Link>
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
              <div>
                <h2 className="font-serif text-2xl mb-1">Products Management</h2>
                <p className="text-sm text-muted-foreground">{filteredProducts.length} total products</p>
              </div>
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Product
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle className="font-serif text-2xl">Add New Product</DialogTitle>
                    <DialogDescription>Create a new product in your catalog</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="productName">Product Name</Label>
                        <Input id="productName" placeholder="Midnight Rose" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="price">Price ($)</Label>
                        <Input id="price" type="number" placeholder="145" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="category">Category</Label>
                        <Select>
                          <SelectTrigger id="category">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="floral">Floral</SelectItem>
                            <SelectItem value="oriental">Oriental</SelectItem>
                            <SelectItem value="fresh">Fresh</SelectItem>
                            <SelectItem value="woody">Woody</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="type">Type</Label>
                        <Select>
                          <SelectTrigger id="type">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="parfum">Parfum</SelectItem>
                            <SelectItem value="edp">Eau de Parfum</SelectItem>
                            <SelectItem value="edt">Eau de Toilette</SelectItem>
                            <SelectItem value="edc">Eau de Cologne</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="stock">Stock Quantity</Label>
                      <Input id="stock" type="number" placeholder="50" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea id="description" placeholder="Product description..." rows={3} />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={() => setIsAddDialogOpen(false)}>Add Product</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            {/* Search */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Products Table */}
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell className="font-medium">{product.name}</TableCell>
                      <TableCell>{product.category}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{product.type}</TableCell>
                      <TableCell>${product.price}</TableCell>
                      <TableCell>{product.stock}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            product.status === "Active"
                              ? "default"
                              : product.status === "Low Stock"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {product.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
