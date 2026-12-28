'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CreditCard, Trash2 } from 'lucide-react';
import { ProtectedRoute } from '@/components/marketplace/ProtectedRoute';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/StateViews';
import { useCart } from '@/hooks/useCart';
import { paymentApi } from '@/services/marketplace.service';
import { formatCurrency } from '@/utils/format';

export default function CheckoutPage() {
  const { items, removeFromCart, totalPrice } = useCart();
  const [provider, setProvider] = useState<'stripe' | 'sslcommerz'>('stripe');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCheckout = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await paymentApi.createCheckout(
        items.map((i) => i._id),
        provider
      );
      window.location.href = res.data.checkoutUrl;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Checkout failed');
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <h1 className="text-3xl font-bold text-white">Checkout</h1>

        {items.length === 0 ? (
          <EmptyState
            title="Your cart is empty"
            description="Browse the marketplace to add UI kits, templates, and digital assets."
            action={
              <Link href="/explore">
                <Button>Explore Products</Button>
              </Link>
            }
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              {items.map((item) => {
                const price =
                  item.discountPrice && item.discountPrice < item.price
                    ? item.discountPrice
                    : item.price;
                return (
                  <div
                    key={item._id}
                    className="rounded-2xl bg-[#121420] border border-white/10 p-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-16 h-16 rounded-xl object-cover"
                      />
                      <div>
                        <h3 className="font-semibold text-white text-sm">{item.title}</h3>
                        <p className="text-xs text-slate-400">{item.category} • {item.fileFormat}</p>
                        <p className="text-sm font-bold text-indigo-300 mt-1">
                          {formatCurrency(price)}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item._id)}
                      className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-white/5 cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#121420] border border-white/10 p-6 space-y-5">
                <h2 className="text-lg font-bold text-white">Order Summary</h2>

                {error && (
                  <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs text-rose-300">
                    {error}
                  </div>
                )}

                <div className="space-y-2 text-sm">
                  <label className="text-xs font-medium text-slate-300 block">
                    Payment Gateway
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setProvider('stripe')}
                      className={`py-2.5 px-3 rounded-xl text-xs font-medium border cursor-pointer ${
                        provider === 'stripe'
                          ? 'bg-indigo-600/20 border-indigo-500 text-white'
                          : 'bg-[#090a10] border-white/10 text-slate-400'
                      }`}
                    >
                      Stripe (Card)
                    </button>
                    <button
                      type="button"
                      onClick={() => setProvider('sslcommerz')}
                      className={`py-2.5 px-3 rounded-xl text-xs font-medium border cursor-pointer ${
                        provider === 'sslcommerz'
                          ? 'bg-indigo-600/20 border-indigo-500 text-white'
                          : 'bg-[#090a10] border-white/10 text-slate-400'
                      }`}
                    >
                      SSLCommerz
                    </button>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4 flex justify-between text-base font-bold text-white">
                  <span>Total</span>
                  <span>{formatCurrency(totalPrice)}</span>
                </div>

                <Button
                  size="lg"
                  className="w-full"
                  loading={loading}
                  onClick={handleCheckout}
                >
                  <CreditCard className="w-4 h-4" />
                  Pay {formatCurrency(totalPrice)}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
