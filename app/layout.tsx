import type { Metadata } from 'next';
import './globals.css';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { AuthProvider } from '@/hooks/useAuth';
import { CartProvider } from '@/hooks/useCart';

export const metadata: Metadata = {
  title: 'PixelMart — Curated Digital Assets Marketplace',
  description:
    'Discover production-ready UI kits, Next.js templates, 3D icons, fonts, and illustrations crafted by independent creators.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#090a10] text-slate-100 selection:bg-indigo-500/30 selection:text-indigo-200">
        <AuthProvider>
          <CartProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
