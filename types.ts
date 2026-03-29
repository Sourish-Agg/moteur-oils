export interface Product {
  id: string;
  name: string;
  category: 'diesel-oil' | 'motorcycle-oil' | 'gear-oil' | 'coolant' | 'grease' | 'industrial';
  description: string;
  image?: string;
  features: string[];
}

export interface StatItem {
  label: string;
  value: string;
  description: string;
}

export type Page = 'home' | 'products' | 'about' | 'contact';