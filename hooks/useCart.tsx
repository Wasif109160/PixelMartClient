'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Product } from '@/types';

interface CartContextValue {
  items: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  isInCart: (productId: string) => boolean;
  totalPrice: number;
}

const CART_KEY = 'pixelmart_cart';
const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Product[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      if (saved) setItems(JSON.parse(saved));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persist = (next: Product[]) => {
    setItems(next);
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const addToCart = (product: Product) => {
    if (items.some((item) => item._id === product._id)) return;
    persist([...items, product]);
  };

  const removeFromCart = (productId: string) => {
    persist(items.filter((item) => item._id !== productId));
  };

  const clearCart = () => persist([]);

  const isInCart = (productId: string) => items.some((i) => i._id === productId);

  const totalPrice = items.reduce((sum, item) => {
    const effective =
      item.discountPrice && item.discountPrice < item.price
        ? item.discountPrice
        : item.price;
    return sum + effective;
  }, 0);

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, clearCart, isInCart, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
