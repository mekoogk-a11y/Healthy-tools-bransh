export type ProductCategory =
  | 'toilets'
  | 'basins'
  | 'mixers'
  | 'showers'
  | 'bathtubs'
  | 'cabins'
  | 'accessories'
  | 'pipes'
  | 'fittings'
  | 'valves'
  | 'drainage'
  | 'tools'
  | 'heaters'
  | 'installation'
  | 'residential_plumbing'
  | 'luxury_suites';

export interface Product {
  id: string;
  name: string;
  nameEn?: string;
  category: ProductCategory;
  categoryNameAr: string;
  price: number;
  originalPrice?: number;
  isSpecialOffer?: boolean;
  offerDiscountPercent?: number;
  isFeatured?: boolean;
  isNew?: boolean;
  images: string[];
  description: string;
  fullSpecs: { [key: string]: string };
  material: string;
  dimensions: string;
  color: string;
  finish: string;
  brand: string;
  inStock: boolean;
  stockCount: number;
  warranty: string;
  rating: number;
  reviewsCount: number;
  viewCount: number;
  sku: string;
  applications: string[];
}

export interface CategoryItem {
  id: ProductCategory;
  name: string;
  nameEn: string;
  description: string;
  image: string;
  itemCount: number;
  iconName: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  icon: string;
  description: string;
  features: string[];
  timeEstimate: string;
  warranty: string;
}

export interface GalleryProject {
  id: string;
  title: string;
  category: string;
  image: string;
  location: string;
  description: string;
  clientType: 'فيلا خاصة' | 'مشروع تجاري' | 'برج سكني' | 'فندق فاخر';
  year: string;
}

export interface BrandPartner {
  id: string;
  name: string;
  country: string;
  logo: string;
  specialty: string;
  featured: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'عام' | 'منتجات' | 'تركيب وصيانة' | 'عروض ومشاريع';
}

export interface CustomerInquiry {
  id: string;
  name: string;
  email: string;
  city: string;
  serviceType: string;
  message: string;
  subject: string;
  selectedProducts?: { id: string; name: string; quantity: number }[];
  date: string;
  status: 'جديد' | 'قيد المراجعة' | 'تم التواصل';
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  customNote?: string;
}

export interface SudaneseAdScript {
  id: string;
  title: string;
  hook: string;
  fullScript: string;
  targetCategory: string;
  tone: 'حماسي جداً' | 'شعبي تجاري' | 'عرض خاص عاجل';
  durationSeconds: number;
}
