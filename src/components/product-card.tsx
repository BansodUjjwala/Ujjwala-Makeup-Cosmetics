import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart } from 'lucide-react';

import type { Product } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Rating } from '@/components/rating';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export default function ProductCard({ product, className }: ProductCardProps) {
  return (
    <Card className={cn("group w-full max-w-sm overflow-hidden transition-shadow duration-300 hover:shadow-lg", className)}>
      <CardContent className="p-0">
        <div className="relative aspect-square overflow-hidden">
          <Link href={`/products/${product.id}`}>
            <Image
              src={product.images[0].imageUrl}
              alt={product.images[0].description}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={product.images[0].imageHint}
            />
          </Link>
          <Button variant="ghost" size="icon" className="absolute top-2 right-2 bg-card/70 hover:bg-card rounded-full h-8 w-8">
            <Heart className="h-4 w-4" />
          </Button>
          {product.originalPrice && (
            <div className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs font-semibold px-2 py-1 rounded-full">
              SALE
            </div>
          )}
        </div>
        <div className="p-4 space-y-2">
          <h3 className="font-headline text-lg truncate">
            <Link href={`/products/${product.id}`} className="hover:text-primary transition-colors">{product.name}</Link>
          </h3>
          <p className="text-sm text-muted-foreground">{product.brand}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <p className="text-lg font-bold text-foreground">
                ${product.price.toFixed(2)}
              </p>
              {product.originalPrice && (
                <p className="text-sm text-muted-foreground line-through">
                  ${product.originalPrice.toFixed(2)}
                </p>
              )}
            </div>
            <Rating rating={product.rating} reviewCount={product.reviewCount} showLabel={true} />
          </div>
          <Button className="w-full mt-2 bg-primary text-primary-foreground hover:bg-primary/90">
            <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
