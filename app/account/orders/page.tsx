'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '../../../src/lib/api';

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem('nutmeals_token');
      if (!token) {
        setLoading(false);
        return;
      }

      let userId = 'demo-user';
      try {
        if (token !== 'demo-offline-token') {
          const payload = JSON.parse(atob(token.split('.')[1]));
          userId = payload.sub;
        }
      } catch (e) {
        console.error('Invalid token');
      }

      try {
        if (token === 'demo-offline-token') {
          setIsOffline(true);
          setOrders([
            { id: '1', order_number: 'ORD-001', status: 'CONFIRMED', total_amount: 1500, created_at: new Date().toISOString() }
          ]);
          setLoading(false);
          return;
        }

        const data = await api.get(`/orders/${userId}`, token || undefined);
        if (Array.isArray(data)) {
          setOrders(data);
        }
      } catch (err) {
        console.error('Failed to fetch orders:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const token = typeof window !== 'undefined' ? localStorage.getItem('nutmeals_token') : null;

  if (!token) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">Please login to view your orders</h2>
        <Link href="/auth/login" className="px-6 py-2 bg-orange-600 text-white rounded-full">
          Login
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Order History</h1>
      
      {loading ? (
        <div className="text-center">Loading orders...</div>
      ) : error ? (
        <div className="bg-red-50 p-4 rounded-md text-red-800">Error loading orders from backend.</div>
      ) : orders.length === 0 ? (
        <div className="text-center py-12 text-gray-500">You haven&apos;t placed any orders yet.</div>
      ) : (
        <div className="space-y-6">
          {isOffline && (
            <div className="bg-yellow-50 p-4 text-sm text-yellow-800 rounded-lg">
              Offline mode: Showing demo order history.
            </div>
          )}
          {orders.map((order, idx) => (
            <div key={idx} className="bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-zinc-800 flex flex-col sm:flex-row justify-between items-start sm:items-center">
              <div className="mb-4 sm:mb-0">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-1">
                  Order {order.order_number || order.id.slice(0,8)}
                </h3>
                <p className="text-sm text-gray-500">
                  {new Date(order.created_at).toLocaleDateString()}
                </p>
                <div className="mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                  {order.status || 'PENDING'}
                </div>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-gray-900 dark:text-white">₹{order.total_amount}</p>
                <button className="mt-2 text-sm text-orange-600 hover:text-orange-500 dark:text-orange-400 font-medium">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
