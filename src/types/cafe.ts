export type MenuCategory =
  | 'Semua'
  | 'Kopi Susu'
  | 'Signature'
  | 'Non-Kopi'
  | 'Pastry';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'Semua'>;
  price: number;
  originalPrice?: number;
  description: string;
  badge?: string;
  calories: string;
  sweetnessNote: string;
  imageUrl: string;
}

export interface PromoInfo {
  title: string;
  subtitle: string;
  code: string;
  discountLabel: string;
  validUntil: string;
}

export interface StoryHighlight {
  id: string;
  icon: 'bean' | 'droplet' | 'sparkles';
  title: string;
  description: string;
}

export interface OutletItem {
  id: string;
  name: string;
  city: string;
  address: string;
  hours: string;
  isOpen: boolean;
  features: string[];
}

export interface TestimonialItem {
  id: string;
  customerName: string;
  role: string;
  favoriteDrink: string;
  rating: number;
  quote: string;
}

export interface CartItem {
  menu: MenuItem;
  quantity: number;
}
