import { products } from '@/lib/data';
import ProductCard from '@/components/product-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Slider } from '@/components/ui/slider';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Filter } from 'lucide-react';

const brands = [...new Set(products.map(p => p.brand))];
const categories = [...new Set(products.map(p => p.category))];

const Filters = () => (
  <Card className="lg:sticky lg:top-20">
    <CardHeader>
      <CardTitle className='font-headline text-2xl'>Filters</CardTitle>
    </CardHeader>
    <CardContent className="space-y-6">
      <Accordion type="multiple" defaultValue={['category', 'brand', 'price', 'rating']} className="w-full">
        <AccordionItem value="category">
          <AccordionTrigger className='font-headline text-lg'>Category</AccordionTrigger>
          <AccordionContent className="space-y-2 pt-2">
            {categories.map(category => (
              <div key={category} className="flex items-center space-x-2">
                <Checkbox id={`cat-${category}`} />
                <Label htmlFor={`cat-${category}`} className="font-normal">{category}</Label>
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="brand">
          <AccordionTrigger className='font-headline text-lg'>Brand</AccordionTrigger>
          <AccordionContent className="space-y-2 pt-2">
            {brands.map(brand => (
              <div key={brand} className="flex items-center space-x-2">
                <Checkbox id={`brand-${brand}`} />
                <Label htmlFor={`brand-${brand}`} className="font-normal">{brand}</Label>
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="price">
          <AccordionTrigger className='font-headline text-lg'>Price Range</AccordionTrigger>
          <AccordionContent className="pt-4">
             <Slider defaultValue={[50]} max={150} step={1} />
             <div className="flex justify-between text-sm text-muted-foreground mt-2">
               <span>$0</span>
               <span>$150</span>
             </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="rating">
          <AccordionTrigger className='font-headline text-lg'>Rating</AccordionTrigger>
          <AccordionContent className="pt-2">
            <RadioGroup defaultValue="4">
              {[4, 3, 2, 1].map(rating => (
                <div key={rating} className="flex items-center space-x-2">
                  <RadioGroupItem value={rating.toString()} id={`r${rating}`} />
                  <Label htmlFor={`r${rating}`}>{rating} stars & up</Label>
                </div>
              ))}
            </RadioGroup>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">Apply Filters</Button>
    </CardContent>
  </Card>
);

export default function ProductListingPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-headline">All Products</h1>
        <p className="text-muted-foreground mt-2">Find your next beauty obsession.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="hidden lg:block">
          <Filters />
        </aside>
        
        <main className="lg:col-span-3">
          <div className="flex justify-between items-center mb-4 lg:hidden">
            <h2 className="text-lg font-semibold">Products ({products.length})</h2>
             <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline">
                    <Filter className="mr-2 h-4 w-4" /> Filters
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <Filters />
                </SheetContent>
              </Sheet>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
