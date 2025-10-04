import ProductCard from "@/components/product-card"
import { products } from "@/lib/data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const wishlistItems = [products[1], products[3], products[5]];

export default function WishlistPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">My Wishlist</CardTitle>
        <CardDescription>Your saved items for future purchases.</CardDescription>
      </CardHeader>
      <CardContent>
        {wishlistItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {wishlistItems.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <Heart className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground">Your wishlist is empty.</p>
            <p className="text-sm text-muted-foreground">Add items you love to your wishlist to save them for later.</p>
            <Button asChild className="mt-4"><Link href="/products">Discover Products</Link></Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
