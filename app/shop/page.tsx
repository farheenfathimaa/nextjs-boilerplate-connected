'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { api } from '../../src/lib/api';
import Link from 'next/link';

interface Product {
  id: string;
  name: string;
  slug: string;
  base_price: number;
  images: string[];
}

function ShopContent() {
  const searchParams = useSearchParams();
  const category = searchParams.get('category');
  
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(false);
      try {
        const path = category ? `/products?category=${category}` : '/products';
        const data = await api.get(path);
        // data might be an array or an object depending on backend
        if (Array.isArray(data)) {
          setProducts(data);
        } else {
          setProducts([]);
        }
      } catch (err) {
        console.error('Failed to fetch products:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category]);

  // Dummy products as fallback
  const dummyProducts = [
    { id: '1', name: 'Premium Cashews', slug: 'premium-cashews', base_price: 900, images: ['https://via.placeholder.com/300'] },
    { id: '2', name: 'Almonds', slug: 'almonds', base_price: 800, images: ['https://via.placeholder.com/300'] },
    { id: '3', name: 'Walnuts', slug: 'walnuts', base_price: 1200, images: ['https://via.placeholder.com/300'] },
    { id: '4', name: 'Pistachios', slug: 'pistachios', base_price: 1100, images: ['https://via.placeholder.com/300'] },
  ];

  const displayProducts = error ? dummyProducts : products;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
        {category ? `${category.replace('-', ' ').toUpperCase()} ` : 'ALL PRODUCTS'}
      </h1>

      <div className="flex gap-8">
        {/* Sidebar */}
        <div className="w-64 hidden md:block">
          <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white">Categories</h3>
          <ul className="space-y-2">
            {['nuts', 'seeds', 'millets', 'super food', 'dry fruits', 'nosh on', 'energy bar', 'spreads'].map(cat => (
              <li key={cat}>
                <Link href={`/shop?category=${cat.replace(' ', '-')}`} className={`block py-2 text-gray-600 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-400 capitalize ${category === cat.replace(' ', '-') ? 'font-bold text-orange-600' : ''}`}>
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
            </div>
          ) : (
            <>
              {error && (
                <div className="bg-yellow-50 dark:bg-yellow-900/30 border-l-4 border-yellow-400 p-4 mb-8">
                  <p className="text-yellow-700 dark:text-yellow-400">Backend offline. Showing preview products.</p>
                </div>
              )}
              {displayProducts.length === 0 ? (
                <div className="text-center py-12 text-gray-500">No products found in this category.</div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {displayProducts.map(product => (
                    <div key={product.id} className="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 dark:border-zinc-800 flex flex-col">
                      <div className="aspect-square bg-gray-100 dark:bg-zinc-800 relative">
                        {product.images && product.images.length > 0 ? (
                          <>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                          </>
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400">No image</div>
                        )}
                      </div>
                      <div className="p-4 flex flex-col flex-grow">
                        <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">{product.name}</h3>
                        <p className="text-orange-600 dark:text-orange-400 font-semibold mb-4 mt-auto">₹{product.base_price}</p>
                        <button 
                          onClick={() => {
                            // Dummy add to cart
                            alert(`Added ${product.name} to cart`);
                          }}
                          className="w-full py-2 bg-zinc-100 hover:bg-orange-600 hover:text-white dark:bg-zinc-800 dark:hover:bg-orange-600 text-gray-900 dark:text-white rounded-xl transition-colors font-medium"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Shop() {
  return (
    <Suspense fallback={<div className="p-12 text-center">Loading shop...</div>}>
      <ShopContent />
    </Suspense>
  );
}
