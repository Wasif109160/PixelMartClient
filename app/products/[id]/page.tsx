'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Check,
  ExternalLink,
  FileArchive,
  ShoppingCart,
  Star,
  Tag,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ErrorState } from '@/components/ui/StateViews';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';
import { buyerApi, productApi } from '@/services/marketplace.service';
import { Product, Review } from '@/types';
import { formatCurrency, formatDate } from '@/utils/format';

export default function ProductDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const id = String(params.id);
  const { user } = useAuth();
  const { addToCart, isInCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewMsg, setReviewMsg] = useState('');

  const loadDetails = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await productApi.getOne(id);
      setProduct(res.data.product);
      setReviews(res.data.reviews);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load product');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadDetails();
  }, [loadDetails]);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product) return;
    setSubmittingReview(true);
    setReviewMsg('');
    try {
      await buyerApi.createReview({
        productId: product._id,
        rating,
        comment,
      });
      setComment('');
      setReviewMsg('Review submitted!');
      loadDetails();
    } catch (err) {
      setReviewMsg(err instanceof Error ? err.message : 'Could not submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-14 animate-pulse space-y-8">
        <div className="h-96 rounded-3xl bg-white/5" />
      </div>
    );
  }

  if (error || !product) {
    return <ErrorState message={error || 'Product not found'} onRetry={loadDetails} />;
  }

  const seller = typeof product.seller === 'object' ? product.seller : null;
  const effectivePrice =
    product.discountPrice && product.discountPrice < product.price
      ? product.discountPrice
      : product.price;
  const inCart = isInCart(product._id);

  const handleBuyNow = () => {
    if (!inCart) addToCart(product);
    router.push('/checkout');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Preview */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-3xl overflow-hidden border border-white/10 bg-[#121420]">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-[380px] object-cover"
            />
          </div>

          <div className="rounded-2xl bg-[#121420] border border-white/10 p-6 space-y-4">
            <h2 className="text-xl font-bold text-white">About this asset</h2>
            <p className="text-slate-300 leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300"
                >
                  <Tag className="w-3 h-3 text-indigo-400" /> {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Purchase Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl bg-[#121420] border border-white/10 p-6 sm:p-8 space-y-6 sticky top-24">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge variant="indigo">{product.category}</Badge>
                <span className="inline-flex items-center gap-1 text-xs text-amber-400 font-medium">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  {product.ratingAverage.toFixed(1)} ({product.ratingCount} reviews)
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                {product.title}
              </h1>
              <p className="text-sm text-slate-400">{product.shortDescription}</p>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-white">
                {formatCurrency(effectivePrice)}
              </span>
              {product.discountPrice && product.discountPrice < product.price && (
                <span className="text-base text-slate-500 line-through">
                  {formatCurrency(product.price)}
                </span>
              )}
            </div>

            <div className="space-y-2.5 text-sm text-slate-300 border-y border-white/10 py-4">
              <div className="flex justify-between">
                <span className="text-slate-400">Format</span>
                <span className="font-medium inline-flex items-center gap-1.5">
                  <FileArchive className="w-4 h-4 text-indigo-400" />
                  {product.fileFormat}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">File Size</span>
                <span className="font-medium">{product.fileSize}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Total Sales</span>
                <span className="font-medium">{product.salesCount} downloads</span>
              </div>
            </div>

            <div className="space-y-3">
              <Button size="lg" className="w-full" onClick={handleBuyNow}>
                Buy Now — {formatCurrency(effectivePrice)}
              </Button>
              <Button
                variant="secondary"
                size="lg"
                className="w-full"
                onClick={() => addToCart(product)}
                disabled={inCart}
              >
                {inCart ? (
                  <>
                    <Check className="w-4 h-4" /> Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" /> Add to Cart
                  </>
                )}
              </Button>
              {product.demoUrl && (
                <a
                  href={product.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 text-sm text-indigo-400 hover:text-indigo-300"
                >
                  Live Preview <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>

            {seller && (
              <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                <img
                  src={seller.avatar}
                  alt={seller.name}
                  className="w-11 h-11 rounded-full bg-slate-800"
                />
                <div>
                  <p className="text-sm font-semibold text-white">{seller.name}</p>
                  <p className="text-xs text-slate-400 line-clamp-1">{seller.bio}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-white">
          Customer Reviews ({reviews.length})
        </h2>

        {user && (
          <form
            onSubmit={handleReviewSubmit}
            className="rounded-2xl bg-[#121420] border border-white/10 p-6 space-y-4 max-w-2xl"
          >
            <h3 className="font-semibold text-white">Leave a Review</h3>
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-400">Rating:</span>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  className="cursor-pointer"
                >
                  <Star
                    className={`w-5 h-5 ${
                      star <= rating
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-slate-600'
                    }`}
                  />
                </button>
              ))}
            </div>
            <textarea
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience with this digital asset..."
              className="w-full px-4 py-2.5 rounded-xl bg-[#090a10] border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <div className="flex items-center gap-4">
              <Button type="submit" size="sm" loading={submittingReview}>
                Submit Review
              </Button>
              {reviewMsg && <span className="text-xs text-indigo-300">{reviewMsg}</span>}
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {reviews.map((rev) => (
            <div
              key={rev._id}
              className="rounded-2xl bg-[#121420] border border-white/10 p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img
                    src={rev.buyer?.avatar || 'https://api.dicebear.com/9.x/avataaars/svg?seed=User'}
                    alt={rev.buyer?.name || 'Buyer'}
                    className="w-8 h-8 rounded-full"
                  />
                  <div>
                    <p className="text-sm font-medium text-white">
                      {rev.buyer?.name || 'Verified Buyer'}
                    </p>
                    <p className="text-xs text-slate-500">{formatDate(rev.createdAt)}</p>
                  </div>
                </div>
                <div className="flex gap-0.5 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
              </div>
              <p className="text-sm text-slate-300">{rev.comment}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
