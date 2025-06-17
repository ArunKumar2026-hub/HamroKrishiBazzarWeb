
"use client";

import { useState, useMemo } from 'react';
import PageContainer from '@/components/shared/PageContainer';
import ProductCard from '@/components/products/ProductCard';
import type { Product } from '@/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { PRODUCT_CATEGORIES, NEPAL_DISTRICTS } from '@/lib/constants';
import { Search } from 'lucide-react';

const mockProducts: Product[] = [
  { id: '1', name: 'Fresh Tomatoes', price: 80, quantity: '50 किलो', harvestDate: '2024-07-20', location: 'Kathmandu', category: 'Vegetables', imageUrl: 'https://placehold.co/600x400.png', description: 'Juicy red tomatoes, perfect for salads and cooking.', dataAiHint: 'tomatoes vegetable' },
  { id: '2', name: 'Organic Apples', price: 150, quantity: '20 किलो', harvestDate: '2024-07-18', location: 'Jumla', category: 'Fruits', imageUrl: 'https://placehold.co/600x400.png', description: 'Crisp and sweet organic apples from the highlands.', dataAiHint: 'apples fruit' },
  { id: '3', name: 'Basmati Rice', price: 1200, quantity: '25 किलो Bag', harvestDate: '2024-05-10', location: 'Jhapa', category: 'Grains', imageUrl: 'https://placehold.co/600x400.png', description: 'Premium quality long-grain Basmati rice.', dataAiHint: 'rice grains' },
  { id: '4', name: 'Fresh Buffalo Milk', price: 100, quantity: '1 लिटर', harvestDate: '2024-07-21', location: 'Chitwan', category: 'Dairy', imageUrl: 'https://placehold.co/600x400.png', description: 'Creamy and fresh buffalo milk, delivered daily.', dataAiHint: 'milk dairy' },
  { id: '5', name: 'Mustard Greens (Rayeko Saag)', price: 50, quantity: '1 मुठा', harvestDate: '2024-07-21', location: 'Bhaktapur', category: 'Vegetables', imageUrl: 'https://placehold.co/600x400.png', description: 'Tender and flavorful mustard greens.', dataAiHint: 'mustard greens' },
  { id: '6', name: 'Local Potatoes', price: 60, quantity: '10 किलो', harvestDate: '2024-06-15', location: 'Palpa', category: 'Vegetables', imageUrl: 'https://placehold.co/600x400.png', description: 'Earthy and versatile local potatoes.', dataAiHint: 'potatoes vegetable' },
];

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');

  const translatedProductCategories = useMemo(() => {
    // Assuming PRODUCT_CATEGORIES is an array of objects {value: 'Vegetables', label: 'तरकारीहरू'}
    // For now, if PRODUCT_CATEGORIES is just ['Vegetables', ...], we map it to use as value and find translated label
    // This part might need adjustment based on how PRODUCT_CATEGORIES is structured with translations
    return PRODUCT_CATEGORIES.map(category => {
      if (typeof category === 'object' && category.label && category.value) {
        return category; // Already in the correct format
      }
      // If it's a simple string array from constants that got translated
      return { value: category, label: category }; // Simple mapping if constants.ts now holds Nepali strings
    });
  }, []);


  const filteredProducts = useMemo(() => {
    return mockProducts.filter(product => {
      const matchesSearchTerm = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || product.description?.toLowerCase().includes(searchTerm.toLowerCase());
      // For filtering, we should use the English category value stored in product.category
      const originalCategoryValue = PRODUCT_CATEGORIES.find(c => 
        (typeof c === 'object' ? c.label === selectedCategory : c === selectedCategory)
      );
      const categoryToFilter = typeof originalCategoryValue === 'object' ? originalCategoryValue.value : originalCategoryValue;

      const matchesCategory = selectedCategory === 'all' || product.category === (categoryToFilter || selectedCategory);
      const matchesRegion = selectedRegion === 'all' || product.location === selectedRegion;
      return matchesSearchTerm && matchesCategory && matchesRegion;
    });
  }, [searchTerm, selectedCategory, selectedRegion]);

  return (
    <PageContainer>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold text-primary mb-2">ताजा कृषि उपजहरू</h1>
        <p className="text-lg text-muted-foreground">नेपाली किसानहरूबाट सिधै उत्कृष्ट स्थानीय उत्पादनहरू फेला पार्नुहोस्।</p>
      </div>

      <div className="mb-8 p-6 bg-card rounded-lg shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div className="relative">
             <label htmlFor="search-product" className="block text-sm font-medium text-foreground mb-1">उत्पादनहरू खोज्नुहोस्</label>
            <Input
              id="search-product"
              type="text"
              placeholder="उदाहरण: टमाटर, स्याउ..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground mt-3" />
          </div>
          <div>
            <label htmlFor="category-filter" className="block text-sm font-medium text-foreground mb-1">श्रेणी अनुसार फिल्टर गर्नुहोस्</label>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger id="category-filter" className="w-full">
                <SelectValue placeholder="सबै श्रेणीहरू" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">सबै श्रेणीहरू</SelectItem>
                {PRODUCT_CATEGORIES.map(category => {
                  const catValue = typeof category === 'object' ? category.value : category;
                  const catLabel = typeof category === 'object' ? category.label : category;
                  return <SelectItem key={catValue} value={catLabel}>{catLabel}</SelectItem>;
                })}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label htmlFor="region-filter" className="block text-sm font-medium text-foreground mb-1">क्षेत्र अनुसार फिल्टर गर्नुहोस्</label>
            <Select value={selectedRegion} onValueChange={setSelectedRegion}>
              <SelectTrigger id="region-filter" className="w-full">
                <SelectValue placeholder="सबै क्षेत्रहरू" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">सबै क्षेत्रहरू</SelectItem>
                {NEPAL_DISTRICTS.slice(0, 15).map(district => ( 
                  <SelectItem key={district} value={district}>{district}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Search size={48} className="mx-auto text-muted-foreground mb-4" />
          <p className="text-xl text-muted-foreground">तपाईंको मापदण्डसँग मिल्ने कुनै उत्पादनहरू भेटिएनन्।</p>
          <p className="text-sm text-muted-foreground mt-2">आफ्नो फिल्टर वा खोज शब्द समायोजन गर्ने प्रयास गर्नुहोस्।</p>
        </div>
      )}
    </PageContainer>
  );
}
