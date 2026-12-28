'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  Check,
  CreditCard,
  FileCheck2,
  LayoutDashboard,
  MessageSquare,
  Package,
  ShoppingCart,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { ProtectedRoute } from '@/components/marketplace/ProtectedRoute';
import { Badge } from '@/components/ui/Badge';
import { adminApi } from '@/services/marketplace.service';
import {
  Order,
  Payment,
  Product,
  Review,
  SellerApplication,
  User,
  UserRole,
} from '@/types';
import { formatCurrency, formatDate } from '@/utils/format';

type Tab =
  | 'overview'
  | 'users'
  | 'applications'
  | 'products'
  | 'orders'
  | 'payments'
  | 'reviews';

export default function AdminDashboardPage() {
  const [tab, setTab] = useState<Tab>('overview');
  const [overview, setOverview] = useState<{
    totalUsers: number;
    totalSellers: number;
    totalProducts: number;
    pendingProducts: number;
    pendingApplications: number;
    totalOrders: number;
    totalRevenue: number;
  } | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [applications, setApplications] = useState<SellerApplication[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [ov, us, apps, prods, ords, pays, revs] = await Promise.all([
        adminApi.getOverview(),
        adminApi.getUsers(),
        adminApi.getSellerApplications(),
        adminApi.getProducts(),
        adminApi.getOrders(),
        adminApi.getPayments(),
        adminApi.getReviews(),
      ]);
      setOverview(ov.data);
      setUsers(us.data);
      setApplications(apps.data);
      setProducts(prods.data);
      setOrders(ords.data);
      setPayments(pays.data);
      setReviews(revs.data);
    } catch {
      // Handle offline
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleRoleChange = async (userId: string, role: UserRole) => {
    await adminApi.updateUser(userId, { role });
    loadAll();
  };

  const handleToggleActive = async (userId: string, isActive: boolean) => {
    await adminApi.updateUser(userId, { isActive: !isActive });
    loadAll();
  };

  const handleReviewApp = async (id: string, decision: 'approved' | 'rejected') => {
    await adminApi.reviewApplication(id, decision);
    loadAll();
  };

  const handleProductMod = async (
    id: string,
    updates: { status?: 'approved' | 'rejected'; isFeatured?: boolean }
  ) => {
    await adminApi.moderateProduct(id, updates);
    loadAll();
  };

  const handleOrderStatus = async (id: string, status: Order['status']) => {
    await adminApi.updateOrder(id, status);
    loadAll();
  };

  const handleDeleteReview = async (id: string) => {
    await adminApi.deleteReview(id);
    loadAll();
  };

  return (
    <ProtectedRoute allowedRoles={['Admin']}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Admin Control Center</h1>
          <p className="text-sm text-slate-400">
            Manage users, creator applications, products, orders, payments, and reviews.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
          {[
            { id: 'overview', label: 'Overview', icon: LayoutDashboard },
            { id: 'users', label: 'Users', icon: Users },
            { id: 'applications', label: 'Seller Applications', icon: FileCheck2 },
            { id: 'products', label: 'Products', icon: Package },
            { id: 'orders', label: 'Orders', icon: ShoppingCart },
            { id: 'payments', label: 'Payments', icon: CreditCard },
            { id: 'reviews', label: 'Reviews', icon: MessageSquare },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id as Tab)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition cursor-pointer ${
                tab === item.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-[#121420] text-slate-300 hover:bg-white/10 border border-white/10'
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="h-48 rounded-2xl bg-white/5 animate-pulse" />
        ) : (
          <>
            {tab === 'overview' && overview && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="rounded-2xl bg-[#121420] border border-white/10 p-6">
                  <p className="text-xs text-slate-400">Total Revenue</p>
                  <p className="text-3xl font-bold text-emerald-400 mt-2">
                    {formatCurrency(overview.totalRevenue)}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#121420] border border-white/10 p-6">
                  <p className="text-xs text-slate-400">Users / Sellers</p>
                  <p className="text-3xl font-bold text-white mt-2">
                    {overview.totalUsers} / {overview.totalSellers}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#121420] border border-white/10 p-6">
                  <p className="text-xs text-slate-400">Pending Products</p>
                  <p className="text-3xl font-bold text-amber-400 mt-2">
                    {overview.pendingProducts}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#121420] border border-white/10 p-6">
                  <p className="text-xs text-slate-400">Pending Seller Apps</p>
                  <p className="text-3xl font-bold text-indigo-400 mt-2">
                    {overview.pendingApplications}
                  </p>
                </div>
              </div>
            )}

            {tab === 'users' && (
              <div className="rounded-2xl bg-[#121420] border border-white/10 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-white/10 text-xs text-slate-400">
                    <tr>
                      <th className="p-4">Name</th>
                      <th className="p-4">Email</th>
                      <th className="p-4">Role</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {users.map((u) => (
                      <tr key={u._id}>
                        <td className="p-4 font-medium text-white">{u.name}</td>
                        <td className="p-4 text-slate-400">{u.email}</td>
                        <td className="p-4">
                          <select
                            value={u.role}
                            onChange={(e) =>
                              handleRoleChange(u._id, e.target.value as UserRole)
                            }
                            className="px-2.5 py-1 rounded-lg bg-[#090a10] border border-white/10 text-xs text-white"
                          >
                            <option value="Buyer">Buyer</option>
                            <option value="Seller">Seller</option>
                            <option value="Admin">Admin</option>
                          </select>
                        </td>
                        <td className="p-4">
                          <Badge variant={u.isActive ? 'success' : 'danger'}>
                            {u.isActive ? 'Active' : 'Suspended'}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <button
                            onClick={() => handleToggleActive(u._id, u.isActive)}
                            className="text-xs text-indigo-400 hover:underline cursor-pointer"
                          >
                            {u.isActive ? 'Suspend' : 'Activate'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === 'applications' && (
              <div className="space-y-4">
                {applications.map((app) => (
                  <div
                    key={app._id}
                    className="rounded-2xl bg-[#121420] border border-white/10 p-6 flex flex-col sm:flex-row justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2.5">
                        <h3 className="font-bold text-white">{app.storeName}</h3>
                        <Badge
                          variant={
                            app.status === 'approved'
                              ? 'success'
                              : app.status === 'rejected'
                                ? 'danger'
                                : 'warning'
                          }
                        >
                          {app.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-400">
                        Applicant: {app.user?.name} ({app.user?.email}) • {app.specialty}
                      </p>
                      <p className="text-sm text-slate-300">{app.bio}</p>
                      <a
                        href={app.portfolioUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-indigo-400 hover:underline inline-block"
                      >
                        {app.portfolioUrl}
                      </a>
                    </div>

                    {app.status === 'pending' && (
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => handleReviewApp(app._id, 'approved')}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600/20 text-emerald-300 hover:bg-emerald-600 hover:text-white text-xs font-medium cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" /> Approve
                        </button>
                        <button
                          onClick={() => handleReviewApp(app._id, 'rejected')}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-600/20 text-rose-300 hover:bg-rose-600 hover:text-white text-xs font-medium cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" /> Reject
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {tab === 'products' && (
              <div className="rounded-2xl bg-[#121420] border border-white/10 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-white/10 text-xs text-slate-400">
                    <tr>
                      <th className="p-4">Title</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Price</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Featured</th>
                      <th className="p-4">Moderation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {products.map((p) => (
                      <tr key={p._id}>
                        <td className="p-4 font-medium text-white">{p.title}</td>
                        <td className="p-4 text-slate-400">{p.category}</td>
                        <td className="p-4 text-white">{formatCurrency(p.price)}</td>
                        <td className="p-4">
                          <Badge
                            variant={
                              p.status === 'approved'
                                ? 'success'
                                : p.status === 'rejected'
                                  ? 'danger'
                                  : 'warning'
                            }
                          >
                            {p.status}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <button
                            onClick={() =>
                              handleProductMod(p._id, { isFeatured: !p.isFeatured })
                            }
                            className="text-xs text-indigo-400 hover:underline cursor-pointer"
                          >
                            {p.isFeatured ? 'Featured ★' : 'Set Featured'}
                          </button>
                        </td>
                        <td className="p-4 flex gap-2">
                          <button
                            onClick={() => handleProductMod(p._id, { status: 'approved' })}
                            className="text-xs text-emerald-400 hover:underline cursor-pointer"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleProductMod(p._id, { status: 'rejected' })}
                            className="text-xs text-rose-400 hover:underline cursor-pointer"
                          >
                            Reject
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === 'orders' && (
              <div className="rounded-2xl bg-[#121420] border border-white/10 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-white/10 text-xs text-slate-400">
                    <tr>
                      <th className="p-4">Order #</th>
                      <th className="p-4">Amount</th>
                      <th className="p-4">Payment</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {orders.map((o) => (
                      <tr key={o._id}>
                        <td className="p-4 font-medium text-white">{o.orderNumber}</td>
                        <td className="p-4 text-white">{formatCurrency(o.totalAmount)}</td>
                        <td className="p-4">
                          <Badge variant={o.paymentStatus === 'paid' ? 'success' : 'warning'}>
                            {o.paymentStatus}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <select
                            value={o.status}
                            onChange={(e) =>
                              handleOrderStatus(o._id, e.target.value as Order['status'])
                            }
                            className="px-2.5 py-1 rounded-lg bg-[#090a10] border border-white/10 text-xs text-white"
                          >
                            <option value="pending">pending</option>
                            <option value="completed">completed</option>
                            <option value="cancelled">cancelled</option>
                            <option value="refunded">refunded</option>
                          </select>
                        </td>
                        <td className="p-4 text-slate-400">{formatDate(o.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === 'payments' && (
              <div className="rounded-2xl bg-[#121420] border border-white/10 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-white/10 text-xs text-slate-400">
                    <tr>
                      <th className="p-4">Transaction ID</th>
                      <th className="p-4">Provider</th>
                      <th className="p-4">Amount</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {payments.map((pay) => (
                      <tr key={pay._id}>
                        <td className="p-4 font-mono text-xs text-white">
                          {pay.transactionId}
                        </td>
                        <td className="p-4 text-slate-300 uppercase">{pay.provider}</td>
                        <td className="p-4 text-emerald-400 font-semibold">
                          {formatCurrency(pay.amount)}
                        </td>
                        <td className="p-4">
                          <Badge variant={pay.status === 'succeeded' ? 'success' : 'warning'}>
                            {pay.status}
                          </Badge>
                        </td>
                        <td className="p-4 text-slate-400">{formatDate(pay.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === 'reviews' && (
              <div className="space-y-3">
                {reviews.map((rev) => (
                  <div
                    key={rev._id}
                    className="rounded-2xl bg-[#121420] border border-white/10 p-5 flex justify-between items-center gap-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {typeof rev.product === 'object' ? rev.product.title : 'Product'} — ★{' '}
                        {rev.rating}
                      </p>
                      <p className="text-sm text-slate-300 mt-1">{rev.comment}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteReview(rev._id)}
                      className="text-rose-400 hover:text-rose-300 p-2 cursor-pointer"
                      title="Delete review"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </ProtectedRoute>
  );
}
