'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Download, LayoutDashboard, ShoppingBag, Star, User } from 'lucide-react';
import { ProtectedRoute } from '@/components/marketplace/ProtectedRoute';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import { buyerApi } from '@/services/marketplace.service';
import { Order, Review } from '@/types';
import { formatCurrency, formatDate } from '@/utils/format';

type Tab = 'overview' | 'purchases' | 'reviews' | 'profile';

export default function BuyerDashboardPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<Tab>('overview');
  const [orders, setOrders] = useState<Order[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([buyerApi.getPurchases(), buyerApi.getReviews()])
      .then(([ordRes, revRes]) => {
        setOrders(ordRes.data);
        setReviews(revRes.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const paidOrders = orders.filter((o) => o.paymentStatus === 'paid');
  const totalSpent = paidOrders.reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <ProtectedRoute allowedRoles={['Buyer', 'Seller', 'Admin']}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">Buyer Dashboard</h1>
            <p className="text-sm text-slate-400">
              Welcome back, {user?.name}. Manage your purchases and downloads.
            </p>
          </div>
          <Link href="/explore">
            <Button>Explore More Assets</Button>
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
          {[
            { id: 'overview', label: 'Overview', icon: LayoutDashboard },
            { id: 'purchases', label: 'Purchases & Downloads', icon: ShoppingBag },
            { id: 'reviews', label: 'My Reviews', icon: Star },
            { id: 'profile', label: 'Profile', icon: User },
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
            {tab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="rounded-2xl bg-[#121420] border border-white/10 p-6">
                    <p className="text-xs text-slate-400">Completed Orders</p>
                    <p className="text-3xl font-bold text-white mt-2">{paidOrders.length}</p>
                  </div>
                  <div className="rounded-2xl bg-[#121420] border border-white/10 p-6">
                    <p className="text-xs text-slate-400">Total Invested</p>
                    <p className="text-3xl font-bold text-emerald-400 mt-2">
                      {formatCurrency(totalSpent)}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#121420] border border-white/10 p-6">
                    <p className="text-xs text-slate-400">Reviews Written</p>
                    <p className="text-3xl font-bold text-indigo-400 mt-2">{reviews.length}</p>
                  </div>
                </div>
              </div>
            )}

            {tab === 'purchases' && (
              <div className="space-y-4">
                {orders.length === 0 ? (
                  <p className="text-sm text-slate-400">You have not made any purchases yet.</p>
                ) : (
                  orders.map((order) => (
                    <div
                      key={order._id}
                      className="rounded-2xl bg-[#121420] border border-white/10 p-6 space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                        <div>
                          <span className="font-semibold text-white">{order.orderNumber}</span>
                          <span className="text-xs text-slate-400 ml-3">
                            {formatDate(order.createdAt)}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge
                            variant={order.paymentStatus === 'paid' ? 'success' : 'warning'}
                          >
                            {order.paymentStatus.toUpperCase()}
                          </Badge>
                          <span className="font-bold text-white">
                            {formatCurrency(order.totalAmount)}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-3">
                        {order.items.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between gap-4"
                          >
                            <div className="flex items-center gap-3">
                              <img
                                src={item.thumbnail}
                                alt={item.title}
                                className="w-12 h-12 rounded-lg object-cover"
                              />
                              <div>
                                <p className="text-sm font-medium text-white">{item.title}</p>
                                <p className="text-xs text-slate-400">
                                  {formatCurrency(item.price)}
                                </p>
                              </div>
                            </div>
                            {order.paymentStatus === 'paid' && (
                              <a
                                href={item.fileUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600/20 text-indigo-300 hover:bg-indigo-600 hover:text-white text-xs font-medium transition"
                              >
                                <Download className="w-3.5 h-3.5" /> Download
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {tab === 'reviews' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {reviews.length === 0 ? (
                  <p className="text-sm text-slate-400">You have not written any reviews yet.</p>
                ) : (
                  reviews.map((rev) => (
                    <div
                      key={rev._id}
                      className="rounded-2xl bg-[#121420] border border-white/10 p-5 space-y-2"
                    >
                      <div className="flex justify-between items-center">
                        <p className="font-semibold text-white text-sm">
                          {typeof rev.product === 'object' ? rev.product.title : 'Product'}
                        </p>
                        <span className="text-xs text-amber-400">★ {rev.rating}/5</span>
                      </div>
                      <p className="text-sm text-slate-300">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>
            )}

            {tab === 'profile' && (
              <div className="rounded-2xl bg-[#121420] border border-white/10 p-6 max-w-lg space-y-4">
                <h2 className="text-lg font-bold text-white">Profile Details</h2>
                <p className="text-sm text-slate-300">Name: {user?.name}</p>
                <p className="text-sm text-slate-300">Email: {user?.email}</p>
                <p className="text-sm text-slate-300">Role: {user?.role}</p>
                <Link href="/profile" className="inline-block">
                  <Button variant="secondary" size="sm">
                    Edit Profile
                  </Button>
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </ProtectedRoute>
  );
}
