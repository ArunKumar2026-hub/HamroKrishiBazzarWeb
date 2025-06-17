"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import PageContainer from '@/components/shared/PageContainer';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import ErrorDisplay from '@/components/shared/ErrorDisplay';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input'; // Added this import
import { NEPAL_DISTRICTS } from '@/lib/constants';
import type { TrendingProduct } from '@/types';
import { getTrendingProductsAction } from './actions';
import { TrendingUp, ListChecks, Star } from 'lucide-react';

const formSchema = z.object({
  district: z.string().min(1, { message: "Please select a district." }),
  numberOfProducts: z.number().min(1).max(10).default(5),
});

type TrendingProductsFormValues = z.infer<typeof formSchema>;

export default function TrendingProductsPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [trendingProducts, setTrendingProducts] = useState<TrendingProduct[] | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<string>('');


  const form = useForm<TrendingProductsFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      district: '',
      numberOfProducts: 5,
    },
  });

  async function onSubmit(values: TrendingProductsFormValues) {
    setLoading(true);
    setError(null);
    setTrendingProducts(null);
    setSelectedDistrict(values.district);
    try {
      const result = await getTrendingProductsAction(values);
      setTrendingProducts(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <PageContainer>
      <div className="max-w-2xl mx-auto">
        <Card className="shadow-xl">
          <CardHeader className="text-center">
            <TrendingUp size={48} className="mx-auto text-primary mb-2" />
            <CardTitle className="font-headline text-3xl">Trending Products</CardTitle>
            <CardDescription>Discover what's popular in your selected district.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="district"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Select District</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Choose a district" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                           {NEPAL_DISTRICTS.map(district => (
                            <SelectItem key={district} value={district}>{district}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="numberOfProducts"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Number of Products (1-10)</FormLabel>
                       <FormControl>
                         <Input 
                            type="number" 
                            min="1" 
                            max="10" 
                            {...field} 
                            onChange={e => field.onChange(parseInt(e.target.value,10))}
                          />
                       </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? <LoadingSpinner size={20} /> : "Find Trending Products"}
                </Button>
              </form>
            </Form>

            {error && <ErrorDisplay message={error} className="mt-6" />}
            
            {trendingProducts && (
              <Card className="mt-8 bg-accent/10 border-accent">
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <ListChecks className="text-accent"/>
                    <CardTitle className="font-headline text-2xl text-accent">
                      Trending in {selectedDistrict}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  {trendingProducts.length > 0 ? (
                    <ul className="space-y-3">
                      {trendingProducts.map((product, index) => (
                        <li key={index} className="flex justify-between items-center p-3 bg-card rounded-md shadow-sm">
                          <span className="font-medium text-foreground">{product.productName}</span>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Star size={16} className="mr-1 text-yellow-500 fill-yellow-400" />
                            <span>Popularity: {product.popularityScore.toFixed(1)}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-center text-muted-foreground">No trending products found for this district currently.</p>
                  )}
                </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
