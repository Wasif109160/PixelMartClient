export type UserRole = 'Admin' | 'Seller' | 'Buyer';

export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  bio: string;
  isActive: boolean;
  createdAt: string;
}

export type ProductCategory =
  | 'UI Kits'
  | 'Templates'
  | 'Icons'
  | '3D Assets'
  | 'Illustrations'
  | 'Fonts'
  | 'Code Snippets';

export interface Product {
  _id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  discountPrice?: number;
  category: ProductCategory;
  tags: string[];
  thumbnail: string;
  images: string[];
  fileUrl: string;
  fileFormat: string;
  fileSize: string;
  demoUrl?: string;
  seller: Pick<User, '_id' | 'name' | 'avatar' | 'bio'> | string;
  status: 'pending' | 'approved' | 'rejected';
  isFeatured: boolean;
  salesCount: number;
  ratingAverage: number;
  ratingCount: number;
  createdAt: string;
}

export interface Review {
  _id: string;
  product: Pick<Product, '_id' | 'title' | 'slug' | 'thumbnail' | 'price'> | string;
  buyer: Pick<User, '_id' | 'name' | 'avatar' | 'email'>;
  rating: number;
  comment: string;
  isApproved: boolean;
  createdAt: string;
}

export interface OrderItem {
  product: string | Pick<Product, '_id' | 'title' | 'slug' | 'thumbnail' | 'category' | 'fileFormat' | 'fileSize'>;
  seller: string;
  title: string;
  price: number;
  thumbnail: string;
  fileUrl: string;
}

export interface Order {
  _id: string;
  orderNumber: string;
  buyer: string | Pick<User, '_id' | 'name' | 'email' | 'avatar'>;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'completed' | 'cancelled' | 'refunded';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  createdAt: string;
}

export interface Payment {
  _id: string;
  order: string | Pick<Order, '_id' | 'orderNumber' | 'status'>;
  buyer: Pick<User, '_id' | 'name' | 'email'>;
  amount: number;
  currency: string;
  provider: 'stripe' | 'sslcommerz' | 'mock';
  transactionId: string;
  status: 'pending' | 'succeeded' | 'failed' | 'cancelled' | 'refunded';
  createdAt: string;
}

export interface SellerApplication {
  _id: string;
  user: Pick<User, '_id' | 'name' | 'email' | 'avatar' | 'role'>;
  storeName: string;
  portfolioUrl: string;
  specialty: string;
  bio: string;
  sampleWorkUrl?: string;
  status: 'pending' | 'approved' | 'rejected';
  adminNote?: string;
  createdAt: string;
}

export interface CreatorProfile {
  _id: string;
  name: string;
  avatar: string;
  bio: string;
  productCount: number;
  totalSales: number;
  avgRating: number;
}

export interface Pagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
