import Image from 'next/image';
import Link from 'next/link';

import { products } from '@/lib/data';
import type { CartItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Minus, Plus, Trash2 } from 'lucide-react';

const cartItems: CartItem[] = [
  { product: products[0], quantity: 1 },
  { product: products[2], quantity: 2 },
  { product: products[4], quantity: 1 },
];

const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
const shipping = 5.00;
const total = subtotal + shipping;

export default function CartPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-headline">Your Shopping Cart</h1>
      </header>
      
      {cartItems.length === 0 ? (
        <Card className="py-20 text-center">
          <CardContent>
            <ShoppingCart className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
            <h2 className="text-2xl font-headline mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-6">Looks like you haven't added anything to your cart yet.</p>
            <Button asChild><Link href="/products">Start Shopping</Link></Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Cart Items ({cartItems.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {cartItems.map(item => (
                    <div key={item.product.id} className="flex gap-4">
                      <div className="relative h-24 w-24 rounded-md overflow-hidden">
                        <Image src={item.product.images[0].imageUrl} alt={item.product.name} fill className="object-cover" data-ai-hint={item.product.images[0].imageHint} />
                      </div>
                      <div className="flex-1 flex flex-col sm:flex-row justify-between gap-4">
                        <div>
                          <h3 className="font-semibold">{item.product.name}</h3>
                          <p className="text-sm text-muted-foreground">{item.product.brand}</p>
                           <p className="text-sm font-medium mt-2">${item.product.price.toFixed(2)}</p>
                        </div>
                        <div className="flex items-center justify-between sm:justify-end gap-4">
                           <div className="flex items-center border rounded-md">
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <Minus className="h-4 w-4" />
                              </Button>
                              <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <Plus className="h-4 w-4" />
                              </Button>
                            </div>
                           <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
                             <Trash2 className="h-5 w-5" />
                           </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="lg:sticky lg:top-24">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="pt-2">
                  <p className="text-sm font-medium mb-2">Promo Code</p>
                  <div className="flex gap-2">
                    <Input placeholder="Enter code" />
                    <Button variant="outline">Apply</Button>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  <Link href="/checkout">Proceed to Checkout</Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
