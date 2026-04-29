'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '../../src/lib/api';

interface CartItem {
  variant_id: string;
  quantity: number;
}

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const fetchCart = async () => {
      const token = localStorage.getItem('nutmeals_token');
      if (!token) {
        setLoading(false);
        return; // not logged in
      }

      let userId = '';
      try {
        if (token === 'demo-offline-token') {
          userId = 'demo-user';
        } else {
          const payload = JSON.parse(atob(token.split('.')[1]));
          userId = payload.sub;
        }
      } catch (e) {
        console.error('Invalid token');
        setLoading(false);
        return;
      }

      if (token === 'demo-offline-token') {
        setIsOffline(true);
        setItems([
          { variant_id: 'dummy-variant-1', quantity: 2 },
          { variant_id: 'dummy-variant-2', quantity: 1 }
        ]);
        setLoading(false);
        return;
      }

      try {
        const data = await api.get(`/cart/${userId}`, token || undefined);
        if (data && data.items) {
          setItems(data.items);
        }
      } catch (err) {
        console.error('Failed to fetch cart:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  const token = typeof window !== 'undefined' ? localStorage.getItem('nutmeals_token') : null;

  if (!token) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">Please login to view your cart</h2>
        <Link href="/auth/login" className="px-6 py-2 bg-orange-600 text-white rounded-full">
          Login
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Your Cart</h1>
      
      {loading ? (
        <div className="text-center">Loading cart...</div>
      ) : error ? (
        <div className="bg-red-50 p-4 rounded-md text-red-800">Error loading cart from backend.</div>
      ) : items.length === 0 ? (
        <div className="text-center py-12 text-gray-500">Your cart is empty.</div>
      ) : (
        <div className="bg-white dark:bg-zinc-900 shadow rounded-2xl overflow-hidden">
          {isOffline && (
            <div className="bg-yellow-50 p-4 text-sm text-yellow-800 border-b border-yellow-200">
              Offline mode: Showing demo cart items.
            </div>
          )}
          <ul className="divide-y divide-gray-200 dark:divide-zinc-800">
            {items.map((item, idx) => (
              <li key={idx} className="p-6 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">Product {item.variant_id.slice(0,8)}</h3>
                  <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                </div>
                <div className="font-semibold">₹{(Math.random() * 500 + 100).toFixed(0)}</div>
              </li>
            ))}
          </ul>
          <div className="p-6 bg-gray-50 dark:bg-zinc-800/50 flex justify-between items-center">
            <span className="font-bold text-lg">Total: ₹---</span>
            <Link href="/checkout" className="px-8 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-bold">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
