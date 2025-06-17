
import type { NepaleseDistrict } from '@/types';

// For product categories and freshness, we'll store them as objects
// with a value (for internal use, potentially English) and a label (for display, Nepali)
// This makes filtering and data handling more robust if English values are needed elsewhere.

export interface ProductCategoryOption {
  value: string;
  label: string;
}
export interface ProductFreshnessOption {
  value: string;
  label: string;
}


export const NEPAL_DISTRICTS: NepaleseDistrict[] = [
  "Achham", "Arghakhanchi", "Baglung", "Baitadi", "Bajhang", "Bajura", "Banke", "Bara", 
  "Bardiya", "Bhaktapur", "Bhojpur", "Chitwan", "Dadeldhura", "Dailekh", "Dang", 
  "Darchula", "Dhading", "Dhankuta", "Dhanusa", "Dolakha", "Dolpa", "Doti", "Gorkha", 
  "Gulmi", "Humla", "Ilam", "Jajarkot", "Jhapa", "Jumla", "Kabhrepalanchok", "Kailali", 
  "Kalikot", "Kanchanpur", "Kapilvastu", "Kaski", "Kathmandu", "Khotang", "Lalitpur", 
  "Lamjung", "Mahottari", "Makwanpur", "Manang", "Morang", "Mugu", "Mustang", "Myagdi", 
  "Nawalparasi East", "Nawalparasi West", "Nuwakot", "Okhaldhunga", "Palpa", "Panchthar", 
  "Parbat", "Parsa", "Pyuthan", "Ramechhap", "Rasuwa", "Rautahat", "Rolpa", "Rukum East", 
  "Rukum West", "Rupandehi", "Salyan", "Sankhuwasabha", "Saptari", "Sarlahi", "Sindhuli", 
  "Sindhupalchok", "Siraha", "Solukhumbu", "Sunsari", "Surkhet", "Syangja", "Tanahun", 
  "Taplejung", "Terhathum", "Udayapur"
];

export const PRODUCT_CATEGORIES: ProductCategoryOption[] = [
  { value: "Vegetables", label: "तरकारीहरू" },
  { value: "Fruits", label: "फलफूलहरू" },
  { value: "Grains", label: "अनाजहरू" },
  { value: "Dairy", label: "दुग्धजन्य" },
  { value: "Spices", label: "मसलाहरू" },
  { value: "Herbs", label: "जडिबुटीहरू" },
  { value: "Pulses", label: "दालहरू" },
  { value: "Oilseeds", label: "तेलहन" },
  { value: "Cash Crops", label: "नगदे बालीहरू" }
];

export const PRODUCT_FRESHNESS_OPTIONS: ProductFreshnessOption[] = [
  { value: "Freshly Harvested", label: "ताजा कटनी गरिएको" },
  { value: "1-2 days old", label: "१-२ दिन पुरानो" },
  { value: "A few days old", label: "केही दिन पुरानो" },
  { value: "Stored (Good Condition)", label: "भण्डारित (राम्रो अवस्था)" }
];
