import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { DollarSign, Package, ShoppingCart, Users, TrendingUp, TrendingDown } from "lucide-react"

const stats = [
  {
    title: "Total Revenue",
    value: "$45,231.89",
    change: "+20.1% from last month",
    trend: "up",
    icon: DollarSign,
  },
  {
    title: "Total Orders",
    value: "573",
    change: "+12.5% from last month",
    trend: "up",
    icon: ShoppingCart,
  },
  {
    title: "Total Products",
    value: "124",
    change: "+4 new this month",
    trend: "up",
    icon: Package,
  },
  {
    title: "Total Customers",
    value: "1,842",
    change: "+8.2% from last month",
    trend: "up",
    icon: Users,
  },
]

const recentOrders = [
  { id: "#ORD-001", customer: "Sarah Johnson", product: "Midnight Rose", amount: 145, status: "Completed" },
  { id: "#ORD-002", customer: "Michael Chen", product: "Velvet Oud", amount: 185, status: "Processing" },
  { id: "#ORD-003", customer: "Emma Wilson", product: "Citrus Breeze", amount: 125, status: "Completed" },
  { id: "#ORD-004", customer: "James Brown", product: "Amber Woods", amount: 165, status: "Shipped" },
  { id: "#ORD-005", customer: "Lisa Anderson", product: "Rose Garden", amount: 155, status: "Processing" },
]

const topProducts = [
  { name: "Midnight Rose", sales: 234, revenue: 33930 },
  { name: "Velvet Oud", sales: 198, revenue: 36630 },
  { name: "Amber Woods", sales: 176, revenue: 29040 },
  { name: "Citrus Breeze", sales: 156, revenue: 19500 },
]

export default function AdminDashboardPage() {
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
              className="py-4 px-2 border-b-2 border-primary font-medium text-sm hover:text-primary transition-colors"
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
              className="py-4 px-2 border-b-2 border-transparent font-medium text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Customers
            </Link>
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <stat.icon className="w-5 h-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="flex items-center text-xs text-muted-foreground">
                  {stat.trend === "up" ? (
                    <TrendingUp className="w-3 h-3 mr-1 text-green-600" />
                  ) : (
                    <TrendingDown className="w-3 h-3 mr-1 text-red-600" />
                  )}
                  {stat.change}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-2xl">Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between pb-4 border-b last:border-0">
                    <div className="space-y-1">
                      <p className="font-semibold text-sm">{order.id}</p>
                      <p className="text-sm text-muted-foreground">{order.customer}</p>
                      <p className="text-xs text-muted-foreground">{order.product}</p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="font-semibold">${order.amount}</p>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          order.status === "Completed"
                            ? "bg-green-100 text-green-700"
                            : order.status === "Processing"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <Button asChild variant="outline" className="w-full mt-4 bg-transparent">
                <Link href="/admin/orders">View All Orders</Link>
              </Button>
            </CardContent>
          </Card>

          {/* Top Products */}
          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-2xl">Top Products</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div key={product.name} className="flex items-center gap-4 pb-4 border-b last:border-0">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-semibold text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm">{product.name}</p>
                      <p className="text-xs text-muted-foreground">{product.sales} sales</p>
                    </div>
                    <p className="font-semibold">${product.revenue.toLocaleString()}</p>
                  </div>
                ))}
              </div>
              <Button asChild variant="outline" className="w-full mt-4 bg-transparent">
                <Link href="/admin/products">View All Products</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
