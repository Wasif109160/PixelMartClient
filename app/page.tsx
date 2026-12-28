'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Download,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Wand2,
  Zap,
} from 'lucide-react';
import { ProductCard } from '@/components/marketplace/ProductCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { LoadingGrid } from '@/components/ui/StateViews';
import { aiApi, productApi } from '@/services/marketplace.service';
import { CreatorProfile, Product } from '@/types';

const TESTIMONIALS = [
  {
    name: 'Liam Carter',
    role: 'Principal Product Designer',
    quote:
      'PixelMart cut our design-system kickoff from three weeks to an afternoon. Every Figma token and React component was production-grade.',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Liam',
  },
  {
    name: 'Nadia Patel',
    role: 'Founder at NovaAI',
    quote:
      'The AI asset recommender matched us with a 3D glass icon pack and Next.js template that fit our brand on the first try.',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Nadia',
  },
  {
    name: 'Devon Brooks',
    role: 'Senior Frontend Engineer',
    quote:
      'Clean TypeScript codebases, instant ZIP downloads, and transparent licensing. It is my go-to marketplace for client launches.',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Devon',
  },
];

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [featured, setFeatured] = useState<Product[]>([]);
  const [trending, setTrending] = useState<Product[]>([]);
  const [creators, setCreators] = useState<CreatorProfile[]>([]);
  const [loading, setLoading] = useState(true);

  const [aiQuery, setAiQuery] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<{
    summary: string;
    recommendations: Product[];
  } | null>(null);

  useEffect(() => {
    async function loadHomeData() {
      try {
        const [featRes, trendRes, creatorRes] = await Promise.all([
          productApi.getAll({ featured: true, limit: 3 }),
          productApi.getAll({ sort: 'popular', limit: 6 }),
          productApi.getCreators(),
        ]);
        setFeatured(featRes.data);
        setTrending(trendRes.data);
        setCreators(creatorRes.data);
      } catch {
        // Gracefully handle when backend is offline
      } finally {
        setLoading(false);
      }
    }
    loadHomeData();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/explore?search=${encodeURIComponent(searchQuery.trim())}`);
  };

  const handleAiRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;
    setAiLoading(true);
    try {
      const res = await aiApi.recommend(aiQuery.trim(), 3);
      setAiResult({
        summary: res.data.summary,
        recommendations: res.data.recommendations,
      });
    } catch {
      setAiResult(null);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-24 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 border-b border-white/10">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[380px] bg-indigo-600/20 blur-[140px] rounded-full" />
          <div className="absolute top-24 right-12 w-72 h-72 bg-emerald-500/10 blur-[120px] rounded-full" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <Badge variant="indigo" className="px-3.5 py-1 text-xs">
              <Sparkles className="w-3.5 h-3.5 mr-1.5" />
              Curated Digital Assets for Modern Builders
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              Ship faster with{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent">
                handcrafted
              </span>{' '}
              digital assets.
            </h1>

            <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Explore production-ready Next.js templates, Figma UI kits, 3D icons,
              variable fonts, and vector illustrations from vetted independent creators.
            </p>

            {/* Product Search */}
            <form
              onSubmit={handleSearch}
              className="mt-8 max-w-2xl mx-auto flex flex-col sm:flex-row gap-2.5 p-2 rounded-2xl bg-[#121420] border border-white/15 shadow-2xl"
            >
              <div className="flex-1 flex items-center gap-3 px-3">
                <Search className="w-5 h-5 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search UI kits, Next.js templates, 3D icons..."
                  className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none py-2"
                />
              </div>
              <Button type="submit" size="md" className="sm:w-auto w-full">
                Search Marketplace
              </Button>
            </form>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs text-slate-400">
              <span>Popular:</span>
              {['UI Kits', 'Templates', '3D Assets', 'Icons', 'Fonts'].map((cat) => (
                <Link
                  key={cat}
                  href={`/explore?category=${encodeURIComponent(cat)}`}
                  className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 transition"
                >
                  {cat}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* AI Asset Recommender */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#141729] to-[#10121d] border border-indigo-500/25 p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
                <Wand2 className="w-4 h-4" /> AI Asset Curator
              </div>
              <h2 className="text-2xl font-bold text-white">
                Describe what you are building
              </h2>
              <p className="text-sm text-slate-400">
                Tell our AI what your project needs and get instant recommendations from verified marketplace assets.
              </p>
            </div>

            <form
              onSubmit={handleAiRecommend}
              className="flex-1 max-w-xl flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="text"
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                placeholder="e.g. Fintech SaaS dashboard with 3D icons..."
                className="flex-1 px-4 py-3 rounded-xl bg-[#090a10] border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
              <Button type="submit" loading={aiLoading}>
                <Sparkles className="w-4 h-4" />
                Recommend
              </Button>
            </form>
          </div>

          {aiResult && (
            <div className="mt-8 pt-6 border-t border-white/10 space-y-5">
              <p className="text-sm text-indigo-300 font-medium">{aiResult.summary}</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {aiResult.recommendations.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <Badge variant="indigo" className="mb-2">Editor&apos;s Choice</Badge>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Featured Products
            </h2>
          </div>
          <Link
            href="/explore"
            className="text-sm font-medium text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1"
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <LoadingGrid count={3} />
        ) : featured.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featured.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-400">
            Featured products will appear here once seeded or published.
          </p>
        )}
      </section>

      {/* Trending Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-1">
              <TrendingUp className="w-4 h-4" /> Most Popular
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Trending This Week
            </h2>
          </div>
          <Link
            href="/explore?sort=popular"
            className="text-sm font-medium text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1"
          >
            Explore trending <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <LoadingGrid count={6} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trending.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Featured Creators */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Featured Creators
          </h2>
          <p className="text-sm text-slate-400">
            Independent designers and engineers building top-rated digital goods on PixelMart.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {creators.map((creator) => (
            <div
              key={creator._id}
              className="rounded-2xl bg-[#121420] border border-white/10 p-6 flex items-start gap-4"
            >
              <img
                src={creator.avatar}
                alt={creator.name}
                className="w-14 h-14 rounded-full bg-slate-800 border border-white/10 shrink-0"
              />
              <div className="space-y-1.5">
                <h3 className="font-semibold text-white">{creator.name}</h3>
                <p className="text-xs text-slate-400 line-clamp-2">{creator.bio}</p>
                <div className="flex items-center gap-3 pt-1 text-xs text-slate-300">
                  <span>{creator.productCount} assets</span>
                  <span>•</span>
                  <span>{creator.totalSales} sales</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 text-amber-400">
                    <Star className="w-3 h-3 fill-amber-400" /> {creator.avgRating}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose PixelMart */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Why Choose PixelMart
          </h2>
          <p className="text-sm text-slate-400">
            Built from the ground up for quality, speed, and creator fairness.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: 'Vetted Quality',
              desc: 'Every submission is reviewed by our moderation team for clean code and organized layers.',
            },
            {
              icon: Download,
              title: 'Instant Downloads',
              desc: 'Immediate access to source files, license keys, and lifetime updates after checkout.',
            },
            {
              icon: Award,
              title: '85% Creator Share',
              desc: 'Creators keep 85% of every sale with transparent analytics and automated payouts.',
            },
            {
              icon: Zap,
              title: 'AI Discovery',
              desc: 'Describe your project and let our AI curator surface the exact assets you need.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-[#121420] border border-white/10 p-6 space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center">
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-white">{item.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Loved by Product Teams
          </h2>
          <p className="text-sm text-slate-400">
            Real feedback from designers, founders, and developers shipping with PixelMart.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl bg-[#121420] border border-white/10 p-6 space-y-4"
            >
              <div className="flex gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-2">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full bg-slate-800"
                />
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Become a Seller CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-indigo-600/25 via-violet-600/20 to-emerald-500/20 border border-white/15 p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Ready to monetize your digital craft?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Join hundreds of creators earning recurring income selling UI kits, templates, icons, and 3D assets.
            </p>
            <div className="flex flex-wrap gap-4 pt-2 text-xs text-slate-200">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 85% revenue share
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Instant global checkout
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Real-time sales analytics
              </span>
            </div>
          </div>

          <Link href="/become-seller">
            <Button size="lg">
              Become a Seller <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
