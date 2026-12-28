'use client';

import React, { Suspense, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { XCircle } from 'lucide-react';
import { ProtectedRoute } from '@/components/marketplace/ProtectedRoute';
import { Button } from '@/components/ui/Button';
import { paymentApi } from '@/services/marketplace.service';

function FailedContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  useEffect(() => {
    if (orderId) {
      paymentApi.markStatus(orderId, 'failed').catch(() => {});
    }
  }, [orderId]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-3xl bg-[#121420] border border-rose-500/25 p-10 text-center space-y-5">
        <div className="mx-auto w-14 h-14 rounded-full bg-rose-500/15 text-rose-400 flex items-center justify-center">
          <XCircle className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-white">Payment Failed</h1>
        <p className="text-sm text-slate-400">
          We could not process your payment. No charges were made.
        </p>
        <Link href="/checkout" className="block pt-2">
          <Button className="w-full">Try Checkout Again</Button>
        </Link>
      </div>
    </div>
  );
}

export default function PaymentFailedPage() {
  return (
    <ProtectedRoute>
      <Suspense fallback={null}>
        <FailedContent />
      </Suspense>
    </ProtectedRoute>
  );
}
