import React from 'react';

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6 text-slate-300">
      <h1 className="text-3xl font-extrabold text-white">Terms & Conditions</h1>
      <p className="text-sm text-slate-400">Last updated: December 2026</p>
      <section className="space-y-3 text-sm leading-relaxed">
        <h2 className="text-lg font-semibold text-white">1. Digital Asset Licensing</h2>
        <p>
          Each purchase grants a non-exclusive, worldwide commercial license to use the downloaded assets in personal or client projects. Redistribution or resale of raw source files as standalone assets is prohibited.
        </p>
        <h2 className="text-lg font-semibold text-white">2. Creator Payouts</h2>
        <p>
          Approved Sellers receive 85% of the net sale price for each completed order. PixelMart retains a 15% platform fee for hosting, payment processing, and curation.
        </p>
        <h2 className="text-lg font-semibold text-white">3. Refunds</h2>
        <p>
          Due to the irrevocable nature of digital downloads, refunds are granted only when a file is defective or materially differs from its description.
        </p>
      </section>
    </div>
  );
}
