export interface ImagePlaceholder {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  description: string;
  longDescription: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  category: 'Lipsticks' | 'Skincare' | 'Haircare' | 'Perfumes' | 'Makeup';
  images: ImagePlaceholder[];
  stock: number;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  image: ImagePlaceholder;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  avatar: ImagePlaceholder;
  rating: number;
  title: string;
  comment: string;
  date: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  total: number;
  items: {
    product: Product;
    quantity: number;
  }[];
}
