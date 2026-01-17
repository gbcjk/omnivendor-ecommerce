
export enum Role {
  ADMIN = 'ADMIN',
  SELLER = 'SELLER',
  BUYER = 'BUYER'
}

export enum OrderStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
  DISPUTED = 'DISPUTED'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  isVerified?: boolean;
  isSuspended?: boolean;
  storeName?: string;
  storeDescription?: string;
  bankDetails?: string;
}

export interface ProductVariant {
  id: string;
  name: string; // e.g., "Red / XL"
  price: number;
  stock: number;
  attributes: { [key: string]: string };
}

export interface Product {
  id: string;
  sellerId: string;
  sellerName: string;
  name: string;
  description: string;
  category: string;
  basePrice: number;
  discountPrice?: number;
  images: string[];
  variants: ProductVariant[];
  isApproved: boolean;
  isActive: boolean;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
  product: Product;
  variant: ProductVariant;
}

export interface Order {
  id: string;
  buyerId: string;
  buyerName: string;
  sellerId: string;
  items: CartItem[];
  totalAmount: number;
  status: OrderStatus;
  shippingAddress: string;
  paymentMethod: 'COD' | 'ONLINE';
  trackingNumber?: string;
  createdAt: string;
}

export interface SiteSettings {
  siteName: string;
  logo: string;
  themeColor: string;
  announcement: string;
}
