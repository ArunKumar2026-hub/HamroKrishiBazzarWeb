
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
import { Input } from '@/components/ui/input';
import { NEPAL_DISTRICTS } from '@/lib/constants';
import type { TrendingProduct } from '@/types';
import { getTrendingProductsAction } from './actions';
import { TrendingUp, ListChecks, Star } from 'lucide-react';

const formSchema = z.object({
  district: z.string().min(1, { message: "कृपया एक जिल्ला चयन गर्नुहोस्।" }), // This will be the English value
  numberOfProducts: z.number().min(1, {message: "कम्तिमा १ उत्पादन हुनुपर्छ।"}).max(10, {message: "बढीमा १० उत्पादनहरू हुन सक्छन्।"}).default(5),
});

type TrendingProductsFormValues = z.infer<typeof formSchema>;

export default function TrendingProductsPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [trendingProducts, setTrendingProducts] = useState<TrendingProduct[] | null>(null);
  const [selectedDistrictLabel, setSelectedDistrictLabel] = useState<string>(''); // For display in Nepali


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
    
    const districtObj = NEPAL_DISTRICTS.find(d => d.value === values.district);
    setSelectedDistrictLabel(districtObj ? districtObj.label : values.district); // Display Nepali label

    try {
      // The `values.district` is already the English value, which is expected by the AI flow
      const result = await getTrendingProductsAction(values);
      setTrendingProducts(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "अज्ञात त्रुटि भयो।";
      if (errorMessage.startsWith("Failed to get trending products:")) {
         setError(`ट्रेन्डिङ उत्पादनहरू प्राप्त गर्न असफल: ${errorMessage.substring("Failed to get trending products:".length).trim()}`);
      } else {
        setError(errorMessage);
      }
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
            <CardTitle className="font-headline text-3xl">ट्रेन्डिङ उत्पादनहरू</CardTitle>
            <CardDescription>आफ्नो चयन गरिएको जिल्लामा के लोकप्रिय छ पत्ता लगाउनुहोस्।</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="district"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>जिल्ला चयन गर्नुहोस्</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="एउटा जिल्ला छान्नुहोस्" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                           {NEPAL_DISTRICTS.map(district => (
                            <SelectItem key={district.value} value={district.value}>{district.label}</SelectItem>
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
                      <FormLabel>उत्पादनहरूको संख्या (१-१०)</FormLabel>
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
                  {loading ? <LoadingSpinner size={20} /> : "ट्रेन्डिङ उत्पादनहरू फेला पार्नुहोस्"}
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
                      {selectedDistrictLabel} मा ट्रेन्डिङ
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  {trendingProducts.length > 0 ? (
                    <ul className="space-y-3">
                      {trendingProducts.map((product, index) => (
                        <li key={index} className="flex justify-between items-center p-3 bg-card rounded-md shadow-sm">
                          <span className="font-medium text-card-foreground">{product.productName}</span>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Star size={16} className="mr-1 text-yellow-500 fill-yellow-400" />
                            <span>लोकप्रियता: {product.popularityScore.toLocaleString('ne-NP', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-center text-muted-foreground">यस जिल्लाका लागि हाल कुनै ट्रेन्डिङ उत्पादनहरू भेटिएनन्।</p>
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
