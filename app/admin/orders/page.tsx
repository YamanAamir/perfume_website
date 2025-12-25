"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Eye } from "lucide-react"

const orders = [
  {
    id: "#ORD-001",
    customer: "Sarah Johnson",
    email: "sarah.j@email.com",
    products: "Midnight Rose, Citrus Breeze",
    amount: 270,
    status: "Completed",
    date: "2025-01-15",
  },
  {
    id: "#ORD-002",
    customer: "Michael Chen",
    email: "m.chen@email.com",
    products: "Velvet Oud x2",
    amount: 370,
    status: "Processing",
    date: "2025-01-14",
  },
  {
    id: "#ORD-003",
    customer: "Emma Wilson",
    email: "emma.w@email.com",
    products: "Citrus Breeze",
    amount: 125,
    status: "Completed",
    date: "2025-01-14",
  },
  {
    id: "#ORD-004",
    customer: "James Brown",
    email: "james.b@email.com",
    products: "Amber Woods, Rose Garden",
    amount: 320,
    status: "Shipped",
    date: "2025-01-13",
  },
  {
    id: "#ORD-005",
    customer: "Lisa Anderson",
    email: "lisa.a@email.com",
    products: "Rose Garden",
    amount: 155,
    status: "Processing",
    date: "2025-01-13",
  },
  {
    id: "#ORD-006",
    customer: "David Martinez",
    email: "d.martinez@email.com",
    products: "Spice Route",
    amount: 225,
    status: "Pending",
    date: "2025-01-12",
  },
  {
    id: "#ORD-007",
    customer: "Sophie Taylor",
    email: "sophie.t@email.com",
    products: "Ocean Mist, Citrus Breeze",
    amount: 240,
    status: "Completed",
    date: "2025-01-12",
  },
  {
    id: "#ORD-008",
    customer: "Robert Kim",
    email: "robert.k@email.com",
    products: "Velvet Oud",
    amount: 185,
    status: "Cancelled",
    date: "2025-01-11",
  },
]

export default function AdminOrdersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "default"
      case "Processing":
        return "secondary"
      case "Shipped":
        return "outline"
      case "Pending":
        return "secondary"
      case "Cancelled":
        return "destructive"
      default:
        return "secondary"
    }
  }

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
              className="py-4 px-2 border-b-2 border-transparent font-medium text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Products
            </Link>
            <Link
              href="/admin/orders"
              className="py-4 px-2 border-b-2 border-primary font-medium text-sm hover:text-primary transition-colors"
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
                <h2 className="font-serif text-2xl mb-1">Orders Management</h2>
                <p className="text-sm text-muted-foreground">{filteredOrders.length} orders found</p>
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search orders by ID, customer, or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Orders</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="shipped">Shipped</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Orders Table */}
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Products</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{order.customer}</p>
                          <p className="text-xs text-muted-foreground">{order.email}</p>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground max-w-xs truncate">
                        {order.products}
                      </TableCell>
                      <TableCell className="font-semibold">${order.amount}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{order.date}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(order.status)}>{order.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon">
                          <Eye className="w-4 h-4" />
                        </Button>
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
