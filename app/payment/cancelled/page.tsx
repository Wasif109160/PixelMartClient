'use client';

import React, { Suspense, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Ban } from 'lucide-react';
import { ProtectedRoute } from '@/components/marketplace/ProtectedRoute';
import { Button } from '@/components/ui/Button';
import { paymentApi } from '@/services/marketplace.service';

function CancelledContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  useEffect(() => {
    if (orderId) {
      paymentApi.markStatus(orderId, 'cancelled').catch(() => {});
    }
  }, [orderId]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-3xl bg-[#121420] border border-amber-500/25 p-10 text-center space-y-5">
        <div className="mx-auto w-14 h-14 rounded-full bg-amber-500/15 text-amber-400 flex items-center justify-center">
          <Ban className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-white">Payment Cancelled</h1>
        <p className="text-sm text-slate-400">
          Your checkout session was cancelled. Your cart items are still saved.
        </p>
        <Link href="/checkout" className="block pt-2">
          <Button variant="secondary" className="w-full">
            Return to Checkout
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default function PaymentCancelledPage() {
  return (
    <ProtectedRoute>
      <Suspense fallback={null}>
        <CancelledContent />
      </Suspense>
    </ProtectedRoute>
  );
}
