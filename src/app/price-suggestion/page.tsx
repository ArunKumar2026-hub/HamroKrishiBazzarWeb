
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
  commodity: z.string().min(2, { message: "Commodity name must be at least 2 characters." }),
  freshness: z.string().min(1, { message: "Please select freshness." }),
  region: z.string().min(1, { message: "Please select a region." }),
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
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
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
            <CardTitle className="font-headline text-2xl">Access Denied</CardTitle>
            <CardDescription>
              You need to be logged in as a farmer to use the Price Suggestion tool.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full max-w-xs">
              <Link href="/login">Login as Farmer</Link>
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
            <CardTitle className="font-headline text-3xl">AI Price Suggestion</CardTitle>
            <CardDescription>Get an AI-powered price suggestion for your agricultural products based on market trends.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="commodity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Commodity Name (e.g., Tomato, Rice)</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter product name" {...field} />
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
                      <FormLabel>Freshness</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select freshness level" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {PRODUCT_FRESHNESS_OPTIONS.map(option => (
                            <SelectItem key={option} value={option}>{option}</SelectItem>
                          ))}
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
                      <FormLabel>Region/District</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select region" />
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
                  {loading ? <LoadingSpinner size={20} /> : "Get Price Suggestion"}
                </Button>
              </form>
            </Form>

            {error && <ErrorDisplay message={error} className="mt-6" />}
            
            {suggestion && (
              <Card className="mt-8 bg-accent/10 border-accent">
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <Sparkles className="text-accent" />
                    <CardTitle className="font-headline text-2xl text-accent">Price Suggestion Result</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center text-lg">
                    <Tag size={20} className="mr-2 text-primary" />
                    <strong>Suggested Price:</strong>
                    <span className="ml-2 font-semibold text-primary">{new Intl.NumberFormat('en-NP', { style: 'currency', currency: 'NPR' }).format(suggestion.suggestedPrice)}</span>
                  </div>
                  <div className="flex items-start">
                     <MapPin size={20} className="mr-2 mt-1 text-primary shrink-0" />
                    <div>
                        <strong>Reasoning:</strong>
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
