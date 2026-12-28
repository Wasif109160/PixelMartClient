import {
  CreatorProfile,
  Order,
  Pagination,
  Payment,
  Product,
  Review,
  SellerApplication,
  User,
  UserRole,
} from '@/types';
import { apiRequest } from './api';

export const authApi = {
  register: (data: { name: string; email: string; password: string }) =>
    apiRequest<{ user: User; token: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  login: (data: { email: string; password: string }) =>
    apiRequest<{ user: User; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  googleLogin: (data: {
    email: string;
    name: string;
    googleId: string;
    avatar?: string;
  }) =>
    apiRequest<{ user: User; token: string }>('/auth/google', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getMe: () => apiRequest<User>('/auth/me'),

  updateProfile: (data: { name?: string; bio?: string; avatar?: string }) =>
    apiRequest<User>('/auth/profile', {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
};

export const productApi = {
  getAll: (params?: {
    search?: string;
    category?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
    page?: number;
    limit?: number;
    featured?: boolean;
  }) => {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined && v !== '' && v !== 'All') {
          query.set(k, String(v));
        }
      });
    }
    const qs = query.toString();
    return apiRequest<Product[]>(`/products${qs ? `?${qs}` : ''}`) as Promise<{
      success: boolean;
      data: Product[];
      pagination: Pagination;
    }>;
  },

  getOne: (idOrSlug: string) =>
    apiRequest<{ product: Product; reviews: Review[] }>(`/products/${idOrSlug}`),

  getCreators: () => apiRequest<CreatorProfile[]>('/products/creators'),

  create: (data: Partial<Product>) =>
    apiRequest<Product>('/products', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: string, data: Partial<Product>) =>
    apiRequest<Product>(`/products/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  remove: (id: string) =>
    apiRequest<{ deleted: boolean }>(`/products/${id}`, {
      method: 'DELETE',
    }),
};

export const sellerApi = {
  apply: (data: {
    storeName: string;
    portfolioUrl: string;
    specialty: string;
    bio: string;
    sampleWorkUrl?: string;
  }) =>
    apiRequest<SellerApplication>('/seller/apply', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getMyApplication: () => apiRequest<SellerApplication | null>('/seller/application'),
  getProducts: () => apiRequest<Product[]>('/seller/products'),
  getSales: () =>
    apiRequest<
      Array<{
        orderId: string;
        orderNumber: string;
        buyer: { name: string; email: string };
        productTitle: string;
        price: number;
        netEarning: number;
        platformFee: number;
        createdAt: string;
      }>
    >('/seller/sales'),
  getEarnings: () =>
    apiRequest<{
      grossRevenue: number;
      platformFees: number;
      netEarnings: number;
      totalSalesCount: number;
      totalProducts: number;
      approvedProducts: number;
      pendingProducts: number;
      totalDownloads: number;
      averageRating: number;
    }>('/seller/earnings'),
  getReviews: () => apiRequest<Review[]>('/seller/reviews'),
};

export const buyerApi = {
  getPurchases: () => apiRequest<Order[]>('/buyer/purchases'),
  getDownloads: () =>
    apiRequest<
      Array<{
        orderId: string;
        orderNumber: string;
        purchasedAt: string;
        title: string;
        thumbnail: string;
        fileUrl: string;
        price: number;
        product: Product;
      }>
    >('/buyer/downloads'),
  getReviews: () => apiRequest<Review[]>('/buyer/reviews'),
  createReview: (data: { productId: string; rating: number; comment: string }) =>
    apiRequest<Review>('/buyer/reviews', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

export const paymentApi = {
  createCheckout: (productIds: string[], provider: 'stripe' | 'sslcommerz' | 'mock' = 'stripe') =>
    apiRequest<{
      order: Order;
      checkoutUrl: string;
      mode: string;
    }>('/payments/checkout', {
      method: 'POST',
      body: JSON.stringify({ productIds, provider }),
    }),

  confirm: (orderId: string) =>
    apiRequest<Order>('/payments/confirm', {
      method: 'POST',
      body: JSON.stringify({ orderId }),
    }),

  markStatus: (orderId: string, status: 'failed' | 'cancelled') =>
    apiRequest<Order>('/payments/status', {
      method: 'POST',
      body: JSON.stringify({ orderId, status }),
    }),
};

export const adminApi = {
  getOverview: () =>
    apiRequest<{
      totalUsers: number;
      totalSellers: number;
      totalProducts: number;
      pendingProducts: number;
      pendingApplications: number;
      totalOrders: number;
      totalRevenue: number;
      recentOrders: Order[];
    }>('/admin/overview'),
  getUsers: () => apiRequest<User[]>('/admin/users'),
  updateUser: (id: string, data: { role?: UserRole; isActive?: boolean }) =>
    apiRequest<User>(`/admin/users/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  getSellerApplications: () =>
    apiRequest<SellerApplication[]>('/admin/seller-applications'),
  reviewApplication: (
    id: string,
    decision: 'approved' | 'rejected',
    adminNote?: string
  ) =>
    apiRequest<SellerApplication>(`/admin/seller-applications/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ decision, adminNote }),
    }),
  getProducts: () => apiRequest<Product[]>('/admin/products'),
  moderateProduct: (
    id: string,
    data: { status?: 'approved' | 'rejected' | 'pending'; isFeatured?: boolean }
  ) =>
    apiRequest<Product>(`/admin/products/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  getOrders: () => apiRequest<Order[]>('/admin/orders'),
  updateOrder: (id: string, status: Order['status']) =>
    apiRequest<Order>(`/admin/orders/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  getPayments: () => apiRequest<Payment[]>('/admin/payments'),
  getReviews: () => apiRequest<Review[]>('/admin/reviews'),
  moderateReview: (id: string, isApproved: boolean) =>
    apiRequest<Review>(`/admin/reviews/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ isApproved }),
    }),
  deleteReview: (id: string) =>
    apiRequest<void>(`/admin/reviews/${id}`, { method: 'DELETE' }),
};

export const aiApi = {
  recommend: (query: string, limit = 4) =>
    apiRequest<{
      summary: string;
      recommendations: Product[];
      source: string;
    }>('/ai/recommend', {
      method: 'POST',
      body: JSON.stringify({ query, limit }),
    }),
};
