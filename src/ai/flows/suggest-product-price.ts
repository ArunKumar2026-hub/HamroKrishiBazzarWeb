'use server';

/**
 * @fileOverview A product price suggestion AI agent.
 *
 * - suggestProductPrice - A function that suggests a price for a product.
 * - SuggestProductPriceInput - The input type for the suggestProductPrice function.
 * - SuggestProductPriceOutput - The return type for the suggestProductPrice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestProductPriceInputSchema = z.object({
  commodity: z.string().describe('The type of product being sold (e.g., tomato, rice, mango).'),
  freshness: z.string().describe('How fresh the product is (e.g., freshly harvested, a few days old, etc.).'),
  region: z.string().describe('The specific region or district where the product is being sold.'),
});
export type SuggestProductPriceInput = z.infer<typeof SuggestProductPriceInputSchema>;

const SuggestProductPriceOutputSchema = z.object({
  suggestedPrice: z.number().describe('The suggested price per unit (e.g., per kg, per liter) in Nepali Rupees (NPR).'),
  reasoning: z.string().describe('The reasoning behind the suggested price, including market trends and factors considered.'),
});
export type SuggestProductPriceOutput = z.infer<typeof SuggestProductPriceOutputSchema>;

export async function suggestProductPrice(input: SuggestProductPriceInput): Promise<SuggestProductPriceOutput> {
  return suggestProductPriceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestProductPricePrompt',
  input: {schema: SuggestProductPriceInputSchema},
  output: {schema: SuggestProductPriceOutputSchema},
  prompt: `You are an expert agricultural economist specializing in the Nepali market.

You will use the following information to suggest a price for the farmer's product in Nepali Rupees (NPR).
Consider current market trends, seasonality, and local supply and demand.

Commodity: {{{commodity}}}
Freshness: {{{freshness}}}
Region: {{{region}}}

Suggest a price per unit and explain your reasoning. Be specific about the units you are pricing (e.g., per kg, per liter).`,
});

const suggestProductPriceFlow = ai.defineFlow(
  {
    name: 'suggestProductPriceFlow',
    inputSchema: SuggestProductPriceInputSchema,
    outputSchema: SuggestProductPriceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
