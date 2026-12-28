import React from 'react';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#07080d] text-slate-400 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <Link href="/" className="flex items-center gap-2 text-white font-bold text-lg">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <span>PixelMart</span>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed">
            Curated digital assets marketplace for designers, developers, and product teams worldwide.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-3">Marketplace</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/explore" className="hover:text-white transition">Explore Products</Link></li>
            <li><Link href="/explore?category=UI+Kits" className="hover:text-white transition">UI Kits</Link></li>
            <li><Link href="/explore?category=Templates" className="hover:text-white transition">Templates</Link></li>
            <li><Link href="/explore?category=3D+Assets" className="hover:text-white transition">3D Assets</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-3">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/become-seller" className="hover:text-white transition">Become a Seller</Link></li>
            <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-3">Legal</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white transition">Terms & Conditions</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 px-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} PixelMart Inc. All rights reserved.
      </div>
    </footer>
  );
}
