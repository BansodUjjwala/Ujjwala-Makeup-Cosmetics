import Image from 'next/image';
import Link from 'next/link';

import { featuredCategories, trendingProducts, customerReviews } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Rating } from '@/components/rating';
import ProductCard from '@/components/product-card';
import placeholderImagesData from '@/lib/placeholder-images.json';

const heroImage = placeholderImagesData.placeholderImages.find(p => p.id === 'hero-banner-1');

export default function Home() {
  return (
    <div className="flex flex-col gap-12 md:gap-16 lg:gap-20 py-8 md:py-12">
      <section className="container mx-auto px-4">
        <div className="relative h-[400px] md:h-[500px] lg:h-[600px] w-full overflow-hidden rounded-lg shadow-lg">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/30 flex flex-col items-start justify-center p-8 md:p-12 lg:p-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline text-white drop-shadow-lg max-w-lg">
              Discover Your Inner Glow
            </h1>
            <p className="mt-4 text-lg md:text-xl text-white/90 drop-shadow-md max-w-md">
              Unleash your beauty with our exclusive collection of makeup and cosmetics.
            </p>
            <Button asChild size="lg" className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg">
              <Link href="/products">Shop Now</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <h2 className="text-3xl font-headline text-center mb-8">Featured Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {featuredCategories.map((category) => (
            <Link href="/products" key={category.id} className="group">
              <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <CardContent className="p-0">
                  <div className="relative aspect-square">
                    {category.image?.imageUrl && (
                      <Image
                        src={category.image.imageUrl}
                        alt={category.image.description || category.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={category.image.imageHint}
                      />
                    )}
                  </div>
                  <div className="p-4 bg-card">
                    <h3 className="font-headline text-center text-lg">{category.name}</h3>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4">
        <h2 className="text-3xl font-headline text-center mb-8">Trending Products</h2>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {trendingProducts.map((product) => (
              <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                <div className="p-1">
                  <ProductCard product={product} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </section>

      <section className="bg-secondary/50 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-headline text-center mb-8">What Our Customers Say</h2>
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {customerReviews.map((review) => (
                <CarouselItem key={review.id} className="md:basis-1/2">
                  <div className="p-4">
                    <Card className="h-full">
                      <CardHeader className="items-center text-center">
                        <Avatar className="w-20 h-20 mb-4">
                          <AvatarImage src={review.avatar.imageUrl} alt={review.avatar.description} data-ai-hint={review.avatar.imageHint} />
                          <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <CardTitle className="font-headline text-xl">{review.author}</CardTitle>
                        <Rating rating={review.rating} />
                      </CardHeader>
                      <CardContent className="text-center">
                        <p className="italic">"{review.comment}"</p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </div>
      </section>
    </div>
  );
}
