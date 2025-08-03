"use client";

import { useState, useMemo } from 'react';
import PageContainer from '@/components/shared/PageContainer';
import ProductCard from '@/components/products/ProductCard';
import type { Product } from '@/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { PRODUCT_CATEGORIES, NEPAL_DISTRICTS } from '@/lib/constants';
import { Search } from 'lucide-react';
import Image from 'next/image';

const mockProducts: Product[] = [
  { id: '1', name: 'ताजा गोलभेडा', price: 80, quantity: '50 किलो', harvestDate: '2024-07-20', location: 'Kathmandu', category: 'Vegetables', imageUrl: 'https://placehold.co/600x400.png', description: 'रसाइला रातो गोलभेडा, सलाद र खाना पकाउनको लागि उत्तम।', dataAiHint: 'tomatoes vegetable' },
  { id: '2', name: 'अर्गानिक स्याउ', price: 150, quantity: '20 किलो', harvestDate: '2024-07-18', location: 'Jumla', category: 'Fruits', imageUrl: 'https://placehold.co/600x400.png', description: 'हिमाली क्षेत्रको ताजा र गुलियो अर्गानिक स्याउ।', dataAiHint: 'apples fruit' },
  { id: '3', name: 'बासमती चामल', price: 1200, quantity: '25 किलो बोरा', harvestDate: '2024-05-10', location: 'Jhapa', category: 'Grains', imageUrl: 'https://placehold.co/600x400.png', description: 'उत्कृष्ट गुणस्तरको लामो दाना भएको बासमती चामल।', dataAiHint: 'rice grains' },
  { id: '4', name: 'ताजा भैंसीको दूध', price: 100, quantity: '1 लिटर', harvestDate: '2024-07-21', location: 'Chitwan', category: 'Dairy', imageUrl: 'https://placehold.co/600x400.png', description: 'मलाईदार र ताजा भैंसीको दूध, दैनिक वितरण।', dataAiHint: 'milk dairy' },
  { id: '5', name: 'तोरीको साग (रायोको साग)', price: 50, quantity: '1 मुठा', harvestDate: '2024-07-21', location: 'Bhaktapur', category: 'Vegetables', imageUrl: 'https://placehold.co/600x400.png', description: 'कोमल र स्वादिलो तोरीको साग।', dataAiHint: 'mustard greens' },
  { id: '6', name: 'स्थानीय आलु', price: 60, quantity: '10 किलो', harvestDate: '2024-06-15', location: 'Palpa', category: 'Vegetables', imageUrl: 'https://placehold.co/600x400.png', description: 'माटोको स्वाद भएको र बहुउपयोगी स्थानीय आलु।', dataAiHint: 'potatoes vegetable' },
];

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedRegion, setSelectedRegion] = useState<string>('all'); // Stores English value for filtering

  const filteredProducts = useMemo(() => {
    return mockProducts.filter(product => {
      const matchesSearchTerm = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || product.description?.toLowerCase().includes(searchTerm.toLowerCase());
      
      // For category filtering, selectedCategory holds the Nepali label. We need its English value.
      const categoryObject = PRODUCT_CATEGORIES.find(c => c.label === selectedCategory);
      const categoryValueToFilter = categoryObject ? categoryObject.value : selectedCategory; // Fallback if not found, or 'all'
      
      const matchesCategory = selectedCategory === 'all' || product.category === categoryValueToFilter;
      const matchesRegion = selectedRegion === 'all' || product.location === selectedRegion; // selectedRegion is English
      return matchesSearchTerm && matchesCategory && matchesRegion;
    });
  }, [searchTerm, selectedCategory, selectedRegion]);

  return (
    <PageContainer>
      <div className="text-center mb-12 flex flex-col items-center">
        <div className="mb-4">
          <Image 
            src="/logo.png"
            alt="हाम्रो कृषि बजार लोगो"
            width={300}
            height={300}
            priority
          />
        </div>
        <h1 className="text-4xl font-headline font-bold text-primary mb-2">ताजा कृषि उपजहरू</h1>
        <p className="text-lg text-muted-foreground">नेपाली किसानहरूबाट सिधै उत्कृष्ट स्थानीय उत्पादनहरू फेला पार्नुहोस्।</p>
      </div>

      <div className="mb-8 p-6 bg-card rounded-lg shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div className="relative">
             <label htmlFor="search-product" className="block text-sm font-medium text-card-foreground mb-1">उत्पादनहरू खोज्नुहोस्</label>
            <Input
              id="search-product"
              type="text"
              placeholder="उदाहरण: गोलभेडा, स्याउ..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground mt-3" />
          </div>
          <div>
            <label htmlFor="category-filter" className="block text-sm font-medium text-card-foreground mb-1">श्रेणी अनुसार फिल्टर गर्नुहोस्</label>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger id="category-filter" className="w-full">
                <SelectValue placeholder="सबै श्रेणीहरू" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">सबै श्रेणीहरू</SelectItem>
                {PRODUCT_CATEGORIES.map(category => (
                  <SelectItem key={category.value} value={category.label}>{category.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label htmlFor="region-filter" className="block text-sm font-medium text-card-foreground mb-1">क्षेत्र अनुसार फिल्टर गर्नुहोस्</label>
            <Select value={selectedRegion} onValueChange={setSelectedRegion}>
              <SelectTrigger id="region-filter" className="w-full">
                <SelectValue placeholder="सबै क्षेत्रहरू" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">सबै क्षेत्रहरू</SelectItem>
                {NEPAL_DISTRICTS.slice(0, 15).map(district => ( 
                  <SelectItem key={district.value} value={district.value}>{district.label}</SelectItem>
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