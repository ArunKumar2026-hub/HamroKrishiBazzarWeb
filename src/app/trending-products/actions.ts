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
        throw new Error(`Failed to get trending products: ${error.message}`);
    }
    throw new Error("An unexpected error occurred while fetching trending products.");
  }
}
