'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, ShoppingCart, Star } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { Product } from '@/types';
import { formatCurrency } from '@/utils/format';
import { Badge } from '@/components/ui/Badge';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, isInCart } = useCart();
  const inCart = isInCart(product._id);
  const sellerName =
    typeof product.seller === 'object' ? product.seller.name : 'Creator';
  const effectivePrice =
    product.discountPrice && product.discountPrice < product.price
      ? product.discountPrice
      : product.price;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group rounded-2xl bg-[#121420] border border-white/10 hover:border-indigo-500/40 overflow-hidden flex flex-col transition-colors"
    >
      <Link href={`/products/${product.slug || product._id}`} className="relative h-48 overflow-hidden bg-slate-900">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge variant="indigo" className="backdrop-blur-md bg-[#090a10]/75">
            {product.category}
          </Badge>
          {product.isFeatured && (
            <Badge variant="warning" className="backdrop-blur-md bg-[#090a10]/75">
              Featured
            </Badge>
          )}
        </div>
      </Link>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
            <span>by {sellerName}</span>
            <span className="inline-flex items-center gap-1 text-amber-400 font-medium">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              {product.ratingAverage ? product.ratingAverage.toFixed(1) : 'New'}
            </span>
          </div>
          <Link href={`/products/${product.slug || product._id}`}>
            <h3 className="font-semibold text-white group-hover:text-indigo-300 transition-colors line-clamp-1">
              {product.title}
            </h3>
          </Link>
          <p className="text-sm text-slate-400 mt-1.5 line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-3 border-t border-white/10 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-white">
              {formatCurrency(effectivePrice)}
            </span>
            {product.discountPrice && product.discountPrice < product.price && (
              <span className="text-xs text-slate-500 line-through">
                {formatCurrency(product.price)}
              </span>
            )}
          </div>

          <button
            onClick={() => addToCart(product)}
            disabled={inCart}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/30 transition cursor-pointer disabled:opacity-70"
          >
            {inCart ? (
              <>
                <Check className="w-3.5 h-3.5" /> Added
              </>
            ) : (
              <>
                <ShoppingCart className="w-3.5 h-3.5" /> Add
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
