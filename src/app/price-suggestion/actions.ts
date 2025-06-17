"use server";

import { suggestProductPrice, type SuggestProductPriceInput, type SuggestProductPriceOutput } from '@/ai/flows/suggest-product-price';
import type { PriceSuggestion } from '@/types';

export async function suggestProductPriceAction(input: SuggestProductPriceInput): Promise<PriceSuggestion> {
  try {
    const result: SuggestProductPriceOutput = await suggestProductPrice(input);
    return result;
  } catch (error) {
    console.error("Error in suggestProductPriceAction:", error);
    // It's good practice to not expose raw error messages to the client.
    // Consider logging the detailed error and returning a generic message.
    if (error instanceof Error) {
        throw new Error(`Failed to get price suggestion: ${error.message}`);
    }
    throw new Error("An unexpected error occurred while suggesting product price.");
  }
}
