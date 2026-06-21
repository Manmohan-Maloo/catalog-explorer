export interface Item {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
  tags: string[];
  sku: string;
  weight: number;
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: "In Stock" | "Low Stock" | "Out of Stock";
  reviews: Review[];
  returnPolicy: string;
  minimumOrderQuantity: number;
  meta: {
    createdAt: string;
    updatedAt: string;
    barcode: string;
    qrCode: string;
  };
}

export interface Review {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface Category {
  slug: string;
  name: string;
  url: string;
}

export type SortOption =
  | "default"
  | "price-asc"
  | "price-desc"
  | "rating-desc"
  | "title-asc";

export interface FilterState {
  category:  string;
  search:    string;
  minPrice:  number;
  maxPrice:  number;
  minRating: number;
  sortBy:    SortOption;
  page:      number;
  vegOnly:   boolean;
}

export interface ProductsResponse {
  products: Item[];
  total: number;
  skip: number;
  limit: number;
}

// Minimal subset stored in localStorage — avoids persisting reviews, images, meta, etc.
export interface FavoriteItem {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  category: string;
  thumbnail: string;
  availabilityStatus?: "In Stock" | "Low Stock" | "Out of Stock";
  stock?: number;
}

export interface CartItem extends FavoriteItem {
  quantity: number;
}
