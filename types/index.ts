export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  reviewCount: number;
  priceRange: string;
  image: string;
  location: string;
  sponsored?: boolean;
  badge?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Deal {
  id: string;
  title: string;
  description: string;
  bgColor: string;
  image?: string;
}

export interface SpotlightItem {
  id: string;
  image: string;
  category: string;
  title: string;
  description: string;
}
