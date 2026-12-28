'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { ProtectedRoute } from '@/components/marketplace/ProtectedRoute';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/hooks/useCart';
import { paymentApi } from '@/services/marketplace.service';

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');
  const { clearCart } = useCart();
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (orderId) {
      paymentApi
        .confirm(orderId)
        .then(() => {
          clearCart();
          setConfirmed(true);
        })
        .catch(() => setConfirmed(true));
    }
  }, [orderId, clearCart]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-3xl bg-[#121420] border border-emerald-500/25 p-10 text-center space-y-5">
        <div className="mx-auto w-14 h-14 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-white">Payment Successful!</h1>
        <p className="text-sm text-slate-400">
          {confirmed
            ? 'Your order has been confirmed and your digital assets are ready to download.'
            : 'Finalizing your order...'}
        </p>
        <div className="flex flex-col gap-2.5 pt-2">
          <Link href="/dashboard/buyer">
            <Button className="w-full">Go to My Downloads</Button>
          </Link>
          <Link href="/explore">
            <Button variant="outline" className="w-full">
              Continue Exploring
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <ProtectedRoute>
      <Suspense fallback={null}>
        <SuccessContent />
      </Suspense>
    </ProtectedRoute>
  );
}
