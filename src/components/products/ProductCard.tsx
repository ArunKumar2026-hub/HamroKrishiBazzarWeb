import Image from 'next/image';
import type { Product } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CalendarDays, MapPin, Package, Tag } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const formattedPrice = new Intl.NumberFormat('en-NP', { style: 'currency', currency: 'NPR', minimumFractionDigits: 0 }).format(product.price);

  return (
    <Card className="flex flex-col h-full overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="relative w-full h-48 sm:h-56">
        <Image
          src={product.imageUrl}
          alt={product.name}
          layout="fill"
          objectFit="cover"
          data-ai-hint={product.dataAiHint || "agriculture product"}
        />
      </div>
      <CardHeader className="pb-2">
        <CardTitle className="font-headline text-xl lg:text-2xl">{product.name}</CardTitle>
        <CardDescription className="text-primary font-semibold text-lg">{formattedPrice}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-2 text-sm text-muted-foreground">
        <div className="flex items-center">
          <Package size={16} className="mr-2 text-accent" />
          <span>Quantity: {product.quantity}</span>
        </div>
        <div className="flex items-center">
          <CalendarDays size={16} className="mr-2 text-accent" />
          <span>Harvested: {product.harvestDate}</span>
        </div>
        <div className="flex items-center">
          <MapPin size={16} className="mr-2 text-accent" />
          <span>Location: {product.location}</span>
        </div>
        <div className="flex items-center">
          <Tag size={16} className="mr-2 text-accent" />
          <span>Category: {product.category}</span>
        </div>
        {product.description && (
          <p className="pt-2 text-foreground/80">{product.description}</p>
        )}
      </CardContent>
      <CardFooter>
        <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
          Contact Farmer
        </Button>
      </CardFooter>
    </Card>
  );
}
