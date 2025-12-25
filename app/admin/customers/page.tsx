"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Mail } from "lucide-react"

const customers = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    orders: 12,
    totalSpent: 1890,
    joinDate: "2024-03-15",
    status: "Active",
  },
  {
    id: 2,
    name: "Michael Chen",
    email: "m.chen@email.com",
    orders: 8,
    totalSpent: 1420,
    joinDate: "2024-05-22",
    status: "Active",
  },
  {
    id: 3,
    name: "Emma Wilson",
    email: "emma.w@email.com",
    orders: 15,
    totalSpent: 2345,
    joinDate: "2024-01-08",
    status: "VIP",
  },
  {
    id: 4,
    name: "James Brown",
    email: "james.b@email.com",
    orders: 5,
    totalSpent: 875,
    joinDate: "2024-07-10",
    status: "Active",
  },
  {
    id: 5,
    name: "Lisa Anderson",
    email: "lisa.a@email.com",
    orders: 20,
    totalSpent: 3120,
    joinDate: "2023-11-03",
    status: "VIP",
  },
  {
    id: 6,
    name: "David Martinez",
    email: "d.martinez@email.com",
    orders: 3,
    totalSpent: 485,
    joinDate: "2024-09-18",
    status: "Active",
  },
  {
    id: 7,
    name: "Sophie Taylor",
    email: "sophie.t@email.com",
    orders: 7,
    totalSpent: 1155,
    joinDate: "2024-04-25",
    status: "Active",
  },
  {
    id: 8,
    name: "Robert Kim",
    email: "robert.k@email.com",
    orders: 18,
    totalSpent: 2890,
    joinDate: "2023-12-12",
    status: "VIP",
  },
  {
    id: 9,
    name: "Jennifer Lee",
    email: "jennifer.l@email.com",
    orders: 4,
    totalSpent: 620,
    joinDate: "2024-08-30",
    status: "Active",
  },
  {
    id: 10,
    name: "Thomas White",
    email: "thomas.w@email.com",
    orders: 1,
    totalSpent: 145,
    joinDate: "2025-01-10",
    status: "New",
  },
]

export default function AdminCustomersPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()),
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
              className="py-4 px-2 border-b-2 border-transparent font-medium text-sm text-muted-foreground hover:text-primary transition-colors"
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
              className="py-4 px-2 border-b-2 border-primary font-medium text-sm hover:text-primary transition-colors"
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
                <h2 className="font-serif text-2xl mb-1">Customers Management</h2>
                <p className="text-sm text-muted-foreground">{filteredCustomers.length} total customers</p>
              </div>
            </div>

            {/* Search */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search customers by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Customers Table */}
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Orders</TableHead>
                    <TableHead>Total Spent</TableHead>
                    <TableHead>Join Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCustomers.map((customer) => (
                    <TableRow key={customer.id}>
                      <TableCell className="font-medium">{customer.name}</TableCell>
                      <TableCell className="text-muted-foreground">{customer.email}</TableCell>
                      <TableCell>{customer.orders}</TableCell>
                      <TableCell className="font-semibold">${customer.totalSpent.toLocaleString()}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{customer.joinDate}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            customer.status === "VIP" ? "default" : customer.status === "New" ? "secondary" : "outline"
                          }
                        >
                          {customer.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon">
                          <Mail className="w-4 h-4" />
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
