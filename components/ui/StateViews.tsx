import React from 'react';
import { AlertCircle, PackageOpen } from 'lucide-react';
import { Button } from './Button';

export function LoadingGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-2xl bg-[#121420] border border-white/10 overflow-hidden animate-pulse"
        >
          <div className="h-48 bg-white/5" />
          <div className="p-5 space-y-3">
            <div className="h-4 w-24 bg-white/10 rounded" />
            <div className="h-5 w-3/4 bg-white/10 rounded" />
            <div className="h-4 w-full bg-white/5 rounded" />
            <div className="pt-2 flex justify-between items-center">
              <div className="h-6 w-16 bg-white/10 rounded" />
              <div className="h-8 w-24 bg-white/10 rounded-lg" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ErrorState({
  message = 'Something went wrong while loading data.',
  onRetry,
}: {
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="rounded-2xl bg-[#121420] border border-rose-500/20 p-10 text-center max-w-lg mx-auto my-8">
      <div className="mx-auto w-12 h-12 rounded-full bg-rose-500/15 flex items-center justify-center text-rose-400 mb-4">
        <AlertCircle className="w-6 h-6" />
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">Unable to load</h3>
      <p className="text-sm text-slate-400 mb-5">{message}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          Try Again
        </Button>
      )}
    </div>
  );
}

export function EmptyState({
  title = 'No items found',
  description = 'Try adjusting your filters or search query.',
  action,
}: {
  title?: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-[#121420] border border-white/10 p-12 text-center max-w-lg mx-auto my-8">
      <div className="mx-auto w-12 h-12 rounded-full bg-indigo-500/15 flex items-center justify-center text-indigo-400 mb-4">
        <PackageOpen className="w-6 h-6" />
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-sm text-slate-400 mb-5">{description}</p>
      {action}
    </div>
  );
}
