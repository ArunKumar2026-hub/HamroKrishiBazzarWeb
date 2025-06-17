
"use client";

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Link from 'next/link';
import PageContainer from '@/components/shared/PageContainer';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import ErrorDisplay from '@/components/shared/ErrorDisplay';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { NEPAL_DISTRICTS, PRODUCT_FRESHNESS_OPTIONS } from '@/lib/constants';
import type { PriceSuggestion } from '@/types';
import { suggestProductPriceAction } from './actions';
import { Wand2, Tag, MapPin, Sparkles, AlertTriangle } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const formSchema = z.object({
  commodity: z.string().min(2, { message: "वस्तुको नाम कम्तिमा २ अक्षरको हुनुपर्छ।" }),
  freshness: z.string().min(1, { message: "कृपया ताजगी चयन गर्नुहोस्।" }),
  region: z.string().min(1, { message: "कृपया एक क्षेत्र चयन गर्नुहोस्।" }),
});

type PriceSuggestionFormValues = z.infer<typeof formSchema>;

export default function PriceSuggestionPage() {
  const { isFarmerLoggedIn } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [suggestion, setSuggestion] = useState<PriceSuggestion | null>(null);

  const form = useForm<PriceSuggestionFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      commodity: '',
      freshness: '',
      region: '',
    },
  });

  async function onSubmit(values: PriceSuggestionFormValues) {
    setLoading(true);
    setError(null);
    setSuggestion(null);
    try {
      const result = await suggestProductPriceAction(values);
      setSuggestion(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "अज्ञात त्रुटि भयो।";
      if (errorMessage.startsWith("Failed to get price suggestion:")) {
        setError(`मूल्य सुझाव प्राप्त गर्न असफल: ${errorMessage.substring("Failed to get price suggestion:".length).trim()}`);
      } else {
        setError(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  }

  if (!isFarmerLoggedIn) {
    return (
      <PageContainer>
        <Card className="max-w-md mx-auto mt-10 text-center shadow-xl">
          <CardHeader>
            <AlertTriangle size={48} className="mx-auto text-destructive mb-2" />
            <CardTitle className="font-headline text-2xl">पहुँच अस्वीकृत</CardTitle>
            <CardDescription>
              मूल्य सुझाव उपकरण प्रयोग गर्न तपाईं किसानको रूपमा लग इन हुन आवश्यक छ।
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full max-w-xs">
              <Link href="/login">किसानको रूपमा लगइन गर्नुहोस्</Link>
            </Button>
          </CardContent>
        </Card>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <div className="max-w-2xl mx-auto">
        <Card className="shadow-xl">
          <CardHeader className="text-center">
            <Wand2 size={48} className="mx-auto text-primary mb-2" />
            <CardTitle className="font-headline text-3xl">एआई मूल्य सुझाव</CardTitle>
            <CardDescription>बजार प्रवृत्तिहरूमा आधारित तपाईंको कृषि उत्पादनहरूको लागि एआई-संचालित मूल्य सुझाव प्राप्त गर्नुहोस्।</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="commodity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>वस्तुको नाम (उदाहरण: टमाटर, चामल)</FormLabel>
                      <FormControl>
                        <Input placeholder="उत्पादनको नाम प्रविष्ट गर्नुहोस्" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="freshness"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>ताजगी</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="ताजगीको स्तर चयन गर्नुहोस्" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {PRODUCT_FRESHNESS_OPTIONS.map(option => {
                             const optValue = typeof option === 'object' ? option.value : option;
                             const optLabel = typeof option === 'object' ? option.label : option;
                            return <SelectItem key={optValue} value={optValue}>{optLabel}</SelectItem>
                          })}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="region"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>क्षेत्र/जिल्ला</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="क्षेत्र चयन गर्नुहोस्" />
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
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? <LoadingSpinner size={20} /> : "मूल्य सुझाव प्राप्त गर्नुहोस्"}
                </Button>
              </form>
            </Form>

            {error && <ErrorDisplay message={error} className="mt-6" />}
            
            {suggestion && (
              <Card className="mt-8 bg-accent/10 border-accent">
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <Sparkles className="text-accent" />
                    <CardTitle className="font-headline text-2xl text-accent">मूल्य सुझाव परिणाम</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center text-lg">
                    <Tag size={20} className="mr-2 text-primary" />
                    <strong>सुझाव गरिएको मूल्य:</strong>
                    <span className="ml-2 font-semibold text-primary">{new Intl.NumberFormat('ne-NP', { style: 'currency', currency: 'NPR' }).format(suggestion.suggestedPrice)}</span>
                  </div>
                  <div className="flex items-start">
                     <MapPin size={20} className="mr-2 mt-1 text-primary shrink-0" />
                    <div>
                        <strong>तर्क:</strong>
                        <p className="text-sm text-foreground/80">{suggestion.reasoning}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
