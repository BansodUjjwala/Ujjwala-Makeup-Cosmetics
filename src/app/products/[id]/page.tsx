import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getProductById, getReviewsByProductId } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Rating } from '@/components/rating';
import { Heart, Minus, Plus, Share2, ShoppingCart } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

export async function generateStaticParams() {
  const { products } = await import('@/lib/data');
  return products.map((product) => ({
    id: product.id,
  }));
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);
  
  if (!product) {
    notFound();
  }

  const reviews = getReviewsByProductId(params.id);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="md:sticky md:top-24 self-start">
            <Carousel className="w-full">
              <CarouselContent>
                {product.images.map((img, index) => (
                  <CarouselItem key={index}>
                    <Card className="overflow-hidden aspect-square">
                      <Image
                        src={img.imageUrl}
                        alt={img.description}
                        width={600}
                        height={600}
                        className="object-cover w-full h-full"
                        data-ai-hint={img.imageHint}
                      />
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-4" />
              <CarouselNext className="right-4" />
            </Carousel>
        </div>

        <div>
          <h1 className="text-3xl lg:text-4xl font-headline">{product.name}</h1>
          <p className="text-lg text-muted-foreground mt-1">{product.brand}</p>
          
          <div className="flex items-center gap-4 mt-4">
            <Rating rating={product.rating} />
            <span className="text-sm text-muted-foreground">({product.reviewCount} reviews)</span>
          </div>

          <div className="flex items-baseline gap-2 mt-4">
            <p className="text-3xl font-bold text-foreground">${product.price.toFixed(2)}</p>
            {product.originalPrice && (
              <p className="text-xl text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</p>
            )}
          </div>

          <Separator className="my-6" />

          <p className="text-muted-foreground leading-relaxed">{product.longDescription}</p>

          <Separator className="my-6" />

          <div className="flex items-center gap-4">
            <p className="font-medium">Quantity:</p>
            <div className="flex items-center border rounded-md">
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-10 text-center font-medium">1</span>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <Button size="lg" className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
              <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
              <Heart className="mr-2 h-5 w-5" /> Wishlist
            </Button>
            <Button size="lg" variant="ghost" className="w-full sm:w-auto">
              <Share2 className="mr-2 h-5 w-5" /> Share
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-12 lg:mt-16">
        <h2 className="text-2xl font-headline mb-6">Customer Reviews</h2>
        <Card>
          <CardContent className="p-6 space-y-6">
            {reviews.length > 0 ? (
              reviews.map(review => (
                <div key={review.id} className="flex gap-4">
                  <Avatar>
                    <AvatarImage src={review.avatar.imageUrl} alt={review.author} data-ai-hint={review.avatar.imageHint}/>
                    <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                       <p className="font-semibold">{review.author}</p>
                       <span className="text-xs text-muted-foreground">&bull; {review.date}</span>
                    </div>
                    <Rating rating={review.rating} className="mt-1" />
                    <p className="font-medium mt-2">{review.title}</p>
                    <p className="text-sm text-muted-foreground mt-1">{review.comment}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-center py-4">No reviews yet. Be the first to review this product!</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
