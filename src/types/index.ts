export interface Product {
  id: string;
  name: string;
  price: number; // in NPR
  quantity: string; // e.g., "50 kg", "10 मन", "5 liters"
  harvestDate: string; // Formatted date string or ISO
  location: string; // District, Province
  imageUrl: string;
  category: string; // e.g., "Vegetable", "Fruit", "Grain"
  farmerContact?: string; // Optional for direct communication
  description?: string;
  dataAiHint?: string; // For placeholder image search
}

export type NepaleseDistrict = string;
export type ProductCategory = string;
export type ProductFreshness = string;

export interface PriceSuggestion {
  suggestedPrice: number;
  reasoning: string;
}

export interface TrendingProduct {
  productName: string;
  popularityScore: number;
}
