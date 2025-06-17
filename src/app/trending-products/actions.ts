
"use server";

import { getTrendingProducts, type TrendingProductsInput, type TrendingProductsOutput } from '@/ai/flows/trending-products';
import type { TrendingProduct } from '@/types';

export async function getTrendingProductsAction(input: TrendingProductsInput): Promise<TrendingProduct[]> {
  try {
    const result: TrendingProductsOutput = await getTrendingProducts(input);
    return result;
  } catch (error) {
    console.error("Error in getTrendingProductsAction:", error);
    if (error instanceof Error) {
        throw new Error(`ट्रेन्डिङ उत्पादनहरू प्राप्त गर्न असफल: ${error.message}`);
    }
    throw new Error("ट्रेन्डिङ उत्पादनहरू ल्याउँदा एक अप्रत्याशित त्रुटि भयो।");
  }
}
