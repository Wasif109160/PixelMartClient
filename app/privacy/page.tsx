import React from 'react';

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6 text-slate-300">
      <h1 className="text-3xl font-extrabold text-white">Privacy Policy</h1>
      <p className="text-sm text-slate-400">Last updated: December 2026</p>
      <section className="space-y-3 text-sm leading-relaxed">
        <h2 className="text-lg font-semibold text-white">1. Information We Collect</h2>
        <p>
          We collect information you provide directly when creating an account, applying as a seller, or purchasing digital assets, including your name, email address, and order history.
        </p>
        <h2 className="text-lg font-semibold text-white">2. Payment Security</h2>
        <p>
          All payment transactions are processed securely through PCI-compliant payment providers (such as Stripe). PixelMart never stores raw credit card numbers on our servers.
        </p>
        <h2 className="text-lg font-semibold text-white">3. Data Protection</h2>
        <p>
          Authentication tokens are encrypted and stored securely. You may update your profile or request account deletion at any time by contacting support@pixelmart.io.
        </p>
      </section>
    </div>
  );
}
