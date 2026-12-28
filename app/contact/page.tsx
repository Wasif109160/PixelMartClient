'use client';

import React, { useState } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-white">Contact Us</h1>
        <p className="text-slate-400">
          Have questions about licensing, creator payouts, or enterprise teams? Reach out below.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl bg-[#121420] border border-white/10 p-6 space-y-4">
          <div className="flex items-center gap-3 text-sm text-slate-300">
            <Mail className="w-5 h-5 text-indigo-400" />
            <span>support@pixelmart.io</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-300">
            <MapPin className="w-5 h-5 text-indigo-400" />
            <span>San Francisco, CA & Remote</span>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="md:col-span-2 rounded-2xl bg-[#121420] border border-white/10 p-6 space-y-4"
        >
          {sent ? (
            <div className="py-8 text-center space-y-2">
              <h3 className="text-lg font-bold text-emerald-400">Message Received!</h3>
              <p className="text-sm text-slate-400">
                Our support team will reply within 24 hours.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  placeholder="Your Name"
                  className="px-4 py-2.5 rounded-xl bg-[#090a10] border border-white/10 text-sm text-white focus:outline-none focus:border-indigo-500"
                />
                <input
                  required
                  type="email"
                  placeholder="Your Email"
                  className="px-4 py-2.5 rounded-xl bg-[#090a10] border border-white/10 text-sm text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
              <input
                required
                placeholder="Subject"
                className="w-full px-4 py-2.5 rounded-xl bg-[#090a10] border border-white/10 text-sm text-white focus:outline-none focus:border-indigo-500"
              />
              <textarea
                required
                rows={4}
                placeholder="How can we help?"
                className="w-full px-4 py-2.5 rounded-xl bg-[#090a10] border border-white/10 text-sm text-white focus:outline-none focus:border-indigo-500"
              />
              <Button type="submit">
                <Send className="w-4 h-4" /> Send Message
              </Button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
