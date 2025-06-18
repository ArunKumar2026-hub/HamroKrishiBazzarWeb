
export interface Product {
  id: string;
  name: string; // Product name, could be in Nepali or English based on input
  price: number; // NPR मा
  quantity: string; // उदाहरण: "50 किलो", "10 मुठा", "5 लिटर"
  harvestDate: string; // Format date string or ISO
  location: string; // District, Province (Usually in English for data, can be displayed in Nepali)
  imageUrl: string;
  category: string; // Internal category key, e.g., "Vegetables", "Fruits". Should match PRODUCT_CATEGORIES value.
  farmerContact?: string; 
  description?: string;
  dataAiHint?: string; // For placeholder image search, keep in English
}

export interface DistrictOption {
  value: string; // English value for internal use/filtering
  label: string; // Nepali label for display
}

export interface ProductCategoryOption {
  value: string;
  label: string;
}
export interface ProductFreshnessOption {
  value: string;
  label: string;
}

// ProductCategory and ProductFreshness types are effectively strings if using the .value from the options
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
