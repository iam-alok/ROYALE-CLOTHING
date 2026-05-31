export type ProductType =
  | 'Oversized T-shirts'
  | 'Hoodies'
  | 'Shirts'
  | 'Jackets'
  | 'Sneakers'
  | 'Cargo Pants'
  | 'Jeans'
  | 'Ethnic Wear'
  | 'Dresses'
  | 'Kids Wear'
  | 'Streetwear';

export type Category = 'men' | 'women' | 'boys' | 'girls' | 'kids';

export interface Product {
  id: string;
  name: string;
  type: ProductType;
  category: Category[];
  price: number;
  discountPrice?: number;
  rating: number;
  images: string[];
  sizes: string[];
  colors: string[];
  description: string;
  trending: boolean;
  onSale: boolean;
}

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

export type LineKey = string;

export type SortKey = 'price-asc' | 'price-desc' | 'rating' | 'featured';

export interface FilterState {
  types: ProductType[];
  minPrice: number;
  maxPrice: number;
}

export interface CatalogQuery {
  category?: Category;
  filter: FilterState;
  sort: SortKey;
  search: string;
}

export interface CartState {
  items: CartItem[];
  wishlist: string[];
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  date: string;
  body: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
}
