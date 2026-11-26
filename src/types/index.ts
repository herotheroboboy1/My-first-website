export type CategoryType =
  | 'All'
  | 'Burgers'
  | 'Pizza'
  | 'Sandwiches'
  | 'Pasta'
  | 'French Fries'
  | 'Momos'
  | 'Mocktails'
  | 'Cold Coffee'
  | 'Shakes'
  | 'Desserts';

export interface MenuItem {
  id: string;
  name: string;
  category: CategoryType;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  isVeg: boolean;
  spicyLevel?: 0 | 1 | 2 | 3; // 0=mild, 1=medium, 2=spicy, 3=super hero fire
  rating: number;
  reviewCount: number;
  preparationTime: string;
  badge?: string;
  tags?: string[];
  ingredients?: string[];
}

export interface ComboItem {
  id: string;
  name: string;
  heroCodename: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice: number;
  image: string;
  itemsIncluded: string[];
  badge: string;
  isVeg: boolean;
  colorTheme: 'gold' | 'red' | 'dark';
}

export interface CartItem {
  id: string; // unique cart entry id
  itemId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  isVeg: boolean;
  isCombo?: boolean;
  customization?: string;
}

export interface Review {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  date: string;
  heroTitle: string;
  comment: string;
  dishRecommended: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  span?: string;
}

export interface OrderCustomerInfo {
  name: string;
  phone: string;
  address: string;
  landmark?: string;
  orderType: 'delivery' | 'pickup' | 'dinein';
  tableNumber?: string;
  notes?: string;
  paymentMethod: 'cod' | 'upi_online' | 'cash_counter';
}
