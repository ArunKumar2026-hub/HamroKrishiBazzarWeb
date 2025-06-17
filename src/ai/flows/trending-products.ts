// This file uses server-side code.
'use server';

/**
 * @fileOverview Provides a Genkit flow to retrieve trending products within a specific district.
 *
 * - getTrendingProducts - An async function that returns a list of trending products for a given district.
 * - TrendingProductsInput - The input type for the getTrendingProducts function.
 * - TrendingProductsOutput - The output type for the getTrendingProducts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TrendingProductsInputSchema = z.object({
  district: z.string().describe('The district for which to retrieve trending products.'),
  numberOfProducts: z.number().default(5).describe('The number of trending products to retrieve. Defaults to 5.'),
});
export type TrendingProductsInput = z.infer<typeof TrendingProductsInputSchema>;

const TrendingProductsOutputSchema = z.array(
  z.object({
    productName: z.string().describe('The name of the product.'),
    popularityScore: z.number().describe('A score indicating the product\'s popularity in the district.'),
  })
).describe('A list of trending products in the specified district, ordered by popularity.');
export type TrendingProductsOutput = z.infer<typeof TrendingProductsOutputSchema>;

export async function getTrendingProducts(input: TrendingProductsInput): Promise<TrendingProductsOutput> {
  return trendingProductsFlow(input);
}

const trendingProductsPrompt = ai.definePrompt({
  name: 'trendingProductsPrompt',
  input: {schema: TrendingProductsInputSchema},
  output: {schema: TrendingProductsOutputSchema},
  prompt: `You are an AI assistant helping buyers discover trending products in their district.

  Given the district: {{{district}}}, identify the {{{numberOfProducts}}} most trending products.
  Return a JSON array of product names with a popularity score.`, 
});

const trendingProductsFlow = ai.defineFlow(
  {
    name: 'trendingProductsFlow',
    inputSchema: TrendingProductsInputSchema,
    outputSchema: TrendingProductsOutputSchema,
  },
  async input => {
    const {output} = await trendingProductsPrompt(input);
    return output!;
  }
);
