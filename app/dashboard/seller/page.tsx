'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  DollarSign,
  LayoutDashboard,
  Package,
  PlusCircle,
  Star,
  Trash2,
  TrendingUp,
  User,
} from 'lucide-react';
import { ProtectedRoute } from '@/components/marketplace/ProtectedRoute';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import { productApi, sellerApi } from '@/services/marketplace.service';
import { Product, ProductCategory, Review } from '@/types';
import { formatCurrency, formatDate } from '@/utils/format';

type Tab = 'overview' | 'add' | 'products' | 'sales' | 'earnings' | 'reviews' | 'profile';

export default function SellerDashboardPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<Tab>('overview');
  const [products, setProducts] = useState<Product[]>([]);
  const [sales, setSales] = useState<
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
  >([]);
  const [earnings, setEarnings] = useState<{
    grossRevenue: number;
    platformFees: number;
    netEarnings: number;
    totalSalesCount: number;
    totalProducts: number;
    approvedProducts: number;
    pendingProducts: number;
    totalDownloads: number;
    averageRating: number;
  } | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  // Add Product Form State
  const [title, setTitle] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('39');
  const [category, setCategory] = useState<ProductCategory>('UI Kits');
  const [thumbnail, setThumbnail] = useState(
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80'
  );
  const [fileUrl, setFileUrl] = useState('https://pixelmart.io/downloads/sample.zip');
  const [fileFormat, setFileFormat] = useState('FIG + ZIP');
  const [tags, setTags] = useState('ui, figma, modern');
  const [submitting, setSubmitting] = useState(false);
  const [formMsg, setFormMsg] = useState('');

  const loadSellerData = useCallback(async () => {
    setLoading(true);
    try {
      const [prodRes, salesRes, earnRes, revRes] = await Promise.all([
        sellerApi.getProducts(),
        sellerApi.getSales(),
        sellerApi.getEarnings(),
        sellerApi.getReviews(),
      ]);
      setProducts(prodRes.data);
      setSales(salesRes.data);
      setEarnings(earnRes.data);
      setReviews(revRes.data);
    } catch {
      // Handle offline
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSellerData();
  }, [loadSellerData]);

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormMsg('');
    try {
      await productApi.create({
        title,
        shortDescription,
        description,
        price: Number(price),
        category,
        thumbnail,
        fileUrl,
        fileFormat,
        tags: tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      });
      setTitle('');
      setShortDescription('');
      setDescription('');
      setFormMsg('Product created and submitted for review!');
      loadSellerData();
      setTab('products');
    } catch (err) {
      setFormMsg(err instanceof Error ? err.message : 'Failed to create product');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    await productApi.remove(id);
    loadSellerData();
  };

  return (
    <ProtectedRoute allowedRoles={['Seller', 'Admin']}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Seller Dashboard</h1>
          <p className="text-sm text-slate-400">
            Manage your digital products, track sales, and monitor earnings.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
          {[
            { id: 'overview', label: 'Overview', icon: LayoutDashboard },
            { id: 'add', label: 'Add Product', icon: PlusCircle },
            { id: 'products', label: 'My Products', icon: Package },
            { id: 'sales', label: 'Sales', icon: TrendingUp },
            { id: 'earnings', label: 'Earnings', icon: DollarSign },
            { id: 'reviews', label: 'Reviews', icon: Star },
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
            {tab === 'overview' && earnings && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="rounded-2xl bg-[#121420] border border-white/10 p-6">
                  <p className="text-xs text-slate-400">Net Earnings (85%)</p>
                  <p className="text-3xl font-bold text-emerald-400 mt-2">
                    {formatCurrency(earnings.netEarnings)}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#121420] border border-white/10 p-6">
                  <p className="text-xs text-slate-400">Total Sales</p>
                  <p className="text-3xl font-bold text-white mt-2">
                    {earnings.totalSalesCount}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#121420] border border-white/10 p-6">
                  <p className="text-xs text-slate-400">Published Products</p>
                  <p className="text-3xl font-bold text-indigo-400 mt-2">
                    {earnings.approvedProducts} / {earnings.totalProducts}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#121420] border border-white/10 p-6">
                  <p className="text-xs text-slate-400">Average Rating</p>
                  <p className="text-3xl font-bold text-amber-400 mt-2">
                    {earnings.averageRating || '—'} ★
                  </p>
                </div>
              </div>
            )}

            {tab === 'add' && (
              <form
                onSubmit={handleCreateProduct}
                className="rounded-3xl bg-[#121420] border border-white/10 p-6 sm:p-8 space-y-5 max-w-3xl"
              >
                <h2 className="text-xl font-bold text-white">Publish New Digital Asset</h2>
                {formMsg && (
                  <p className="text-sm text-indigo-300">{formMsg}</p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Product Title"
                    className="px-4 py-2.5 rounded-xl bg-[#090a10] border border-white/10 text-sm text-white"
                  />
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ProductCategory)}
                    className="px-4 py-2.5 rounded-xl bg-[#090a10] border border-white/10 text-sm text-white"
                  >
                    <option value="UI Kits">UI Kits</option>
                    <option value="Templates">Templates</option>
                    <option value="Icons">Icons</option>
                    <option value="3D Assets">3D Assets</option>
                    <option value="Illustrations">Illustrations</option>
                    <option value="Fonts">Fonts</option>
                    <option value="Code Snippets">Code Snippets</option>
                  </select>
                </div>

                <input
                  required
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="Short summary (10–260 characters)"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#090a10] border border-white/10 text-sm text-white"
                />

                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Detailed description of features, files included, and compatibility..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#090a10] border border-white/10 text-sm text-white"
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    required
                    type="number"
                    min={0}
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="Price ($)"
                    className="px-4 py-2.5 rounded-xl bg-[#090a10] border border-white/10 text-sm text-white"
                  />
                  <input
                    value={fileFormat}
                    onChange={(e) => setFileFormat(e.target.value)}
                    placeholder="Format (e.g. FIG + ZIP)"
                    className="px-4 py-2.5 rounded-xl bg-[#090a10] border border-white/10 text-sm text-white"
                  />
                  <input
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="Tags (comma separated)"
                    className="px-4 py-2.5 rounded-xl bg-[#090a10] border border-white/10 text-sm text-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    value={thumbnail}
                    onChange={(e) => setThumbnail(e.target.value)}
                    placeholder="Thumbnail Image URL"
                    className="px-4 py-2.5 rounded-xl bg-[#090a10] border border-white/10 text-sm text-white"
                  />
                  <input
                    required
                    value={fileUrl}
                    onChange={(e) => setFileUrl(e.target.value)}
                    placeholder="Download File URL"
                    className="px-4 py-2.5 rounded-xl bg-[#090a10] border border-white/10 text-sm text-white"
                  />
                </div>

                <Button type="submit" loading={submitting}>
                  Publish Asset
                </Button>
              </form>
            )}

            {tab === 'products' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {products.map((p) => (
                  <div
                    key={p._id}
                    className="rounded-2xl bg-[#121420] border border-white/10 overflow-hidden flex flex-col"
                  >
                    <img src={p.thumbnail} alt={p.title} className="h-40 object-cover" />
                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <div className="flex justify-between items-center mb-2">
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
                          <span className="font-bold text-white">{formatCurrency(p.price)}</span>
                        </div>
                        <h3 className="font-semibold text-white">{p.title}</h3>
                        <p className="text-xs text-slate-400 mt-1">{p.salesCount} sales</p>
                      </div>

                      <div className="flex justify-between items-center pt-2 border-t border-white/10">
                        <Link
                          href={`/products/${p.slug || p._id}`}
                          className="text-xs text-indigo-400 hover:underline"
                        >
                          View Listing
                        </Link>
                        <button
                          onClick={() => handleDelete(p._id)}
                          className="text-rose-400 hover:text-rose-300 p-1 cursor-pointer"
                          title="Delete product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'sales' && (
              <div className="rounded-2xl bg-[#121420] border border-white/10 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-white/10 text-xs text-slate-400">
                    <tr>
                      <th className="p-4">Order</th>
                      <th className="p-4">Product</th>
                      <th className="p-4">Buyer</th>
                      <th className="p-4">Gross</th>
                      <th className="p-4">Net (85%)</th>
                      <th className="p-4">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {sales.map((s, idx) => (
                      <tr key={idx}>
                        <td className="p-4 font-medium text-white">{s.orderNumber}</td>
                        <td className="p-4 text-slate-300">{s.productTitle}</td>
                        <td className="p-4 text-slate-400">{s.buyer?.name || 'Customer'}</td>
                        <td className="p-4 text-slate-300">{formatCurrency(s.price)}</td>
                        <td className="p-4 text-emerald-400 font-semibold">
                          {formatCurrency(s.netEarning)}
                        </td>
                        <td className="p-4 text-slate-400">{formatDate(s.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === 'earnings' && earnings && (
              <div className="rounded-2xl bg-[#121420] border border-white/10 p-6 max-w-xl space-y-4">
                <h2 className="text-lg font-bold text-white">Earnings Breakdown</h2>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Gross Revenue</span>
                  <span className="text-white font-semibold">
                    {formatCurrency(earnings.grossRevenue)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Platform Fee (15%)</span>
                  <span className="text-rose-400">
                    -{formatCurrency(earnings.platformFees)}
                  </span>
                </div>
                <div className="flex justify-between text-base border-t border-white/10 pt-3">
                  <span className="font-bold text-white">Net Creator Earnings</span>
                  <span className="font-bold text-emerald-400">
                    {formatCurrency(earnings.netEarnings)}
                  </span>
                </div>
              </div>
            )}

            {tab === 'reviews' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {reviews.map((rev) => (
                  <div
                    key={rev._id}
                    className="rounded-2xl bg-[#121420] border border-white/10 p-5 space-y-2"
                  >
                    <div className="flex justify-between">
                      <span className="font-semibold text-white text-sm">
                        {typeof rev.product === 'object' ? rev.product.title : 'Product'}
                      </span>
                      <span className="text-xs text-amber-400">★ {rev.rating}</span>
                    </div>
                    <p className="text-sm text-slate-300">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}

            {tab === 'profile' && (
              <div className="rounded-2xl bg-[#121420] border border-white/10 p-6 max-w-lg space-y-3">
                <h2 className="text-lg font-bold text-white">Creator Profile</h2>
                <p className="text-sm text-slate-300">Name: {user?.name}</p>
                <p className="text-sm text-slate-300">Email: {user?.email}</p>
                <Link href="/profile" className="inline-block pt-2">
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
