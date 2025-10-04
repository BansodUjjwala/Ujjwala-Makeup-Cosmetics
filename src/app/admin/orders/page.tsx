"use client"

import { MoreHorizontal } from "lucide-react"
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
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetFooter,
} from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { userOrders } from "@/lib/data"
import type { Order } from "@/lib/types"
import { useState } from "react"
import { cn } from "@/lib/utils"

function OrderDetails({ order }: { order: Order | null }) {
    if (!order) return null;
    
    const statusOptions = ['Processing', 'Shipped', 'Delivered', 'Cancelled'];

    // Placeholder customer data, as it's not in the Order type
    const customer = { name: "John Doe", address: "123 Beauty Lane", cityStateZip: "New York, NY 10001", country: "United States" }

    return (
        <SheetContent className="sm:max-w-lg">
            <SheetHeader>
                <SheetTitle>Order {order.id}</SheetTitle>
                <SheetDescription>Details for order {order.id}.</SheetDescription>
            </SheetHeader>
            <div className="grid gap-4 py-4">
                <div className="flex items-center justify-between">
                    <div className="text-sm">
                        <p className="font-medium">Order Date: <span className="text-muted-foreground">{order.date}</span></p>
                        <p className="font-medium">Customer: <span className="text-muted-foreground">{customer.name}</span></p> 
                    </div>
                     <Badge variant={order.status === 'Delivered' ? 'default' : 'secondary'} className={cn(
                        'text-sm',
                        order.status === 'Delivered' && 'bg-green-100 text-green-800',
                        order.status === 'Shipped' && 'bg-blue-100 text-blue-800',
                        order.status === 'Processing' && 'bg-yellow-100 text-yellow-800',
                        order.status === 'Cancelled' && 'bg-red-100 text-red-800'
                    )}>
                      {order.status}
                    </Badge>
                </div>
                <Separator />
                <div className="font-semibold">Items</div>
                <div className="space-y-2">
                    {order.items.map(item => (
                        <div key={item.product.id} className="flex justify-between items-center text-sm">
                            <p>{item.product.name} <span className="text-muted-foreground">x {item.quantity}</span></p>
                            <p>${(item.product.price * item.quantity).toFixed(2)}</p>
                        </div>
                    ))}
                </div>
                <Separator />
                <div className="space-y-1 text-sm">
                     <div className="flex justify-between">
                        <p className="text-muted-foreground">Subtotal</p>
                        <p>${(order.total - 5.00).toFixed(2)}</p>
                    </div>
                    <div className="flex justify-between">
                        <p className="text-muted-foreground">Shipping</p>
                        <p>$5.00</p>
                    </div>
                     <div className="flex justify-between font-bold text-lg">
                        <p>Total</p>
                        <p>${order.total.toFixed(2)}</p>
                    </div>
                </div>
                <Separator />
                <div>
                     <p className="font-medium mb-2">Update Status</p>
                      <Select defaultValue={order.status}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                            {statusOptions.map(status => (
                                <SelectItem key={status} value={status}>{status}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>
             <SheetFooter>
                <Button variant="outline" onClick={() => (document.querySelector('[data-radix-collection-item] > button[aria-label="Close"]') as HTMLElement)?.click()}>Cancel</Button>
                <Button type="submit">Update Order</Button>
            </SheetFooter>
        </SheetContent>
    );
}

export default function AdminOrdersPage() {
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [isSheetOpen, setIsSheetOpen] = useState(false);

    const handleViewDetails = (order: Order) => {
        setSelectedOrder(order);
        setIsSheetOpen(true);
    };

  return (
    <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <Card>
        <CardHeader>
            <CardTitle>Orders</CardTitle>
            <CardDescription>Manage and view customer orders.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead className="hidden md:table-cell">Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead>
                    <span className="sr-only">Actions</span>
                </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {userOrders.map((order) => (
                <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>John Doe</TableCell> 
                    <TableCell className="hidden md:table-cell">{order.date}</TableCell>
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
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                        </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onSelect={() => handleViewDetails(order)}>View Details</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Cancel Order</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
            </Table>
        </CardContent>
        </Card>
        <OrderDetails order={selectedOrder} />
    </Sheet>
  )
}
