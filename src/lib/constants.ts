import type { NepaleseDistrict, ProductCategory, ProductFreshness } from '@/types';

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

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Vegetables", "Fruits", "Grains", "Dairy", "Spices", "Herbs", "Pulses", "Oilseeds", "Cash Crops"
];

export const PRODUCT_FRESHNESS_OPTIONS: ProductFreshness[] = [
  "Freshly Harvested", "1-2 days old", "A few days old", "Stored (Good Condition)"
];
