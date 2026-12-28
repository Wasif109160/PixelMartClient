import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
      <div className="space-y-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          About PixelMart
        </h1>
        <p className="text-lg text-slate-400 leading-relaxed">
          PixelMart is a curated digital assets marketplace connecting independent UI designers, 3D artists, and frontend engineers with product teams around the world.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-[#121420] border border-white/10 p-6 space-y-2">
          <h2 className="text-lg font-bold text-white">Our Mission</h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Empower creators to earn sustainable income from their digital craft while helping startups and teams ship polished software in a fraction of the time.
          </p>
        </div>
        <div className="rounded-2xl bg-[#121420] border border-white/10 p-6 space-y-2">
          <h2 className="text-lg font-bold text-white">Quality First</h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Every asset listed on PixelMart passes human curation for clean TypeScript architecture, organized Figma layers, and commercial-ready licensing.
          </p>
        </div>
      </div>

      <div className="flex gap-4">
        <Link href="/explore">
          <Button>Explore Marketplace</Button>
        </Link>
        <Link href="/become-seller">
          <Button variant="outline">Become a Seller</Button>
        </Link>
      </div>
    </div>
  );
}
