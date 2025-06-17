
"use server";

import { suggestProductPrice, type SuggestProductPriceInput, type SuggestProductPriceOutput } from '@/ai/flows/suggest-product-price';
import type { PriceSuggestion } from '@/types';

export async function suggestProductPriceAction(input: SuggestProductPriceInput): Promise<PriceSuggestion> {
  try {
    const result: SuggestProductPriceOutput = await suggestProductPrice(input);
    return result;
  } catch (error) {
    console.error("Error in suggestProductPriceAction:", error);
    if (error instanceof Error) {
        throw new Error(`मूल्य सुझाव प्राप्त गर्न असफल: ${error.message}`);
    }
    throw new Error("उत्पादन मूल्य सुझाव गर्दा एक अप्रत्याशित त्रुटि भयो।");
  }
}
