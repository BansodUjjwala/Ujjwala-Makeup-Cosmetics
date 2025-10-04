import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { userOrders } from "@/lib/data"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { cn } from "@/lib/utils"

export default function OrdersPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Order History</CardTitle>
        <CardDescription>View and manage your past orders.</CardDescription>
      </CardHeader>
      <CardContent>
        {userOrders.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Order ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {userOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.date}</TableCell>
                  <TableCell>
                    <Badge variant={order.status === 'Delivered' ? 'default' : 'secondary'} className={cn(
                        order.status === 'Delivered' && 'bg-green-100 text-green-800',
                        order.status === 'Shipped' && 'bg-blue-100 text-blue-800',
                        order.status === 'Processing' && 'bg-yellow-100 text-yellow-800',
                        order.status === 'Cancelled' && 'bg-red-100 text-red-800'
                    )}>
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">${order.total.toFixed(2)}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">View Details</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="text-center py-10">
            <p className="text-muted-foreground">You haven't placed any orders yet.</p>
            <Button asChild className="mt-4"><Link href="/products">Start Shopping</Link></Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
