import React from 'react';
import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function UnauthorizedPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-3xl bg-[#121420] border border-rose-500/20 p-10 text-center space-y-4">
        <div className="mx-auto w-14 h-14 rounded-full bg-rose-500/15 text-rose-400 flex items-center justify-center">
          <ShieldAlert className="w-7 h-7" />
        </div>
        <h1 className="text-2xl font-bold text-white">Access Denied</h1>
        <p className="text-sm text-slate-400">
          You do not have permission to view this page with your current account role.
        </p>
        <Link href="/" className="inline-block pt-2">
          <Button>Return Home</Button>
        </Link>
      </div>
    </div>
  );
}
