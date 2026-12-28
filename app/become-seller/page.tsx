'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import { sellerApi } from '@/services/marketplace.service';
import { SellerApplication } from '@/types';

export default function BecomeSellerPage() {
  const { user } = useAuth();
  const [existingApp, setExistingApp] = useState<SellerApplication | null>(null);
  const [storeName, setStoreName] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [specialty, setSpecialty] = useState('UI Kits & Design Systems');
  const [bio, setBio] = useState('');
  const [sampleWorkUrl, setSampleWorkUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user && user.role === 'Buyer') {
      sellerApi
        .getMyApplication()
        .then((res) => setExistingApp(res.data))
        .catch(() => {});
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');
    try {
      const res = await sellerApi.apply({
        storeName,
        portfolioUrl,
        specialty,
        bio,
        sampleWorkUrl,
      });
      setExistingApp(res.data);
      setMessage('Your creator application has been submitted for review!');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit application');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <div className="text-center space-y-4">
        <Badge variant="indigo">
          <Sparkles className="w-3.5 h-3.5 mr-1.5" /> Creator Program
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          Sell Your Digital Assets on PixelMart
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Keep 85% of every sale. Reach thousands of product teams, founders, and developers looking for high-craft templates, UI kits, and 3D assets.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          '85% Net Creator Payouts',
          'Global Stripe & Card Checkout',
          'Dedicated Seller Analytics',
        ].map((perk) => (
          <div
            key={perk}
            className="rounded-2xl bg-[#121420] border border-white/10 p-5 flex items-center gap-3 text-sm font-medium text-white"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{perk}</span>
          </div>
        ))}
      </div>

      <div className="rounded-3xl bg-[#121420] border border-white/10 p-6 sm:p-10">
        {!user ? (
          <div className="text-center space-y-4 py-6">
            <h2 className="text-xl font-bold text-white">Sign in to apply as a creator</h2>
            <p className="text-sm text-slate-400">
              Create a free PixelMart account or log in to submit your creator application.
            </p>
            <div className="flex justify-center gap-3">
              <Link href="/login">
                <Button variant="outline">Login</Button>
              </Link>
              <Link href="/register">
                <Button>Create Account</Button>
              </Link>
            </div>
          </div>
        ) : user.role === 'Seller' || user.role === 'Admin' ? (
          <div className="text-center space-y-4 py-6">
            <h2 className="text-xl font-bold text-white">You are already a creator!</h2>
            <p className="text-sm text-slate-400">
              Head to your Seller Dashboard to upload products and track earnings.
            </p>
            <Link href="/dashboard/seller">
              <Button>Go to Seller Dashboard</Button>
            </Link>
          </div>
        ) : existingApp ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Application Status</h2>
              <Badge
                variant={
                  existingApp.status === 'approved'
                    ? 'success'
                    : existingApp.status === 'rejected'
                      ? 'danger'
                      : 'warning'
                }
              >
                {existingApp.status.toUpperCase()}
              </Badge>
            </div>
            <p className="text-sm text-slate-300">
              Store Name: <span className="font-semibold text-white">{existingApp.storeName}</span>
            </p>
            <p className="text-sm text-slate-400">
              Specialty: {existingApp.specialty}
            </p>
            {existingApp.adminNote && (
              <p className="text-sm text-amber-300">Admin Note: {existingApp.adminNote}</p>
            )}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <h2 className="text-xl font-bold text-white">Creator Application</h2>

            {error && (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-sm text-rose-300">
                {error}
              </div>
            )}
            {message && (
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-sm text-emerald-300">
                {message}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">Studio / Store Name</label>
                <input
                  required
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  placeholder="e.g. Studio Prism"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#090a10] border border-white/10 text-sm text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">Primary Specialty</label>
                <select
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#090a10] border border-white/10 text-sm text-white focus:outline-none"
                >
                  <option>UI Kits & Design Systems</option>
                  <option>Next.js & React Templates</option>
                  <option>3D Assets & Illustrations</option>
                  <option>Icons & Typography</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">Portfolio / Dribbble / GitHub URL</label>
                <input
                  required
                  type="url"
                  value={portfolioUrl}
                  onChange={(e) => setPortfolioUrl(e.target.value)}
                  placeholder="https://dribbble.com/yourhandle"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#090a10] border border-white/10 text-sm text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">Sample Work URL (Optional)</label>
                <input
                  type="url"
                  value={sampleWorkUrl}
                  onChange={(e) => setSampleWorkUrl(e.target.value)}
                  placeholder="https://figma.com/..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#090a10] border border-white/10 text-sm text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300">Tell us about your work</label>
              <textarea
                required
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Describe your design/engineering background and what you plan to publish..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#090a10] border border-white/10 text-sm text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <Button type="submit" size="lg" loading={loading}>
              Submit Creator Application
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
