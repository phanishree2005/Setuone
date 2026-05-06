import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useKeycloak } from '../hooks/useKeycloak';
import { useCart } from '../context/CartContext';

interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  image_url?: string;
  image?: string;
}

export default function Marketplace() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { keycloak } = useKeycloak();
  const { addToCart } = useCart();

  useEffect(() => {
    axios.get('http://localhost:8000/products')
      .then(response => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching products:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="flex gap-8">
      {/* Sidebar Filters */}
      <div className="w-64 flex-shrink-0 bg-white p-6 rounded-2xl shadow-sm h-fit sticky top-24 hidden lg:block">
        <h3 className="font-bold text-lg mb-6">Filters</h3>
        
        <div className="mb-6">
          <h4 className="font-medium text-sm text-gray-500 uppercase tracking-wider mb-3">Categories</h4>
          <div className="space-y-2">
            {['All', 'Electronics', 'Accessories', 'Home', 'Fashion'].map(cat => (
              <label key={cat} className="flex items-center space-x-3 cursor-pointer group">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" defaultChecked={cat === 'All'} />
                <span className="text-gray-700 group-hover:text-blue-600 transition-colors">{cat}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-medium text-sm text-gray-500 uppercase tracking-wider mb-3">Price Range</h4>
          <input type="range" min="0" max="1000" className="w-full accent-blue-600" />
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>$0</span>
            <span>$1000+</span>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="flex-1">
        <div className="mb-6 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Marketplace</h1>
            <p className="text-gray-500 mt-1">Discover premium products selected for you.</p>
          </div>
          <select className="bg-white border border-gray-200 text-gray-700 py-2 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Sort by: Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="bg-white rounded-2xl p-4 shadow-sm animate-pulse">
                <div className="bg-gray-200 h-48 rounded-xl mb-4"></div>
                <div className="bg-gray-200 h-4 w-2/3 rounded mb-2"></div>
                <div className="bg-gray-200 h-4 w-1/3 rounded"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map(product => {
              // Fix for black SVG images: if it's an SVG data URI, we use picsum or unplash fallback to ensure it renders correctly
              const isSvg = product.image_url?.includes('image/svg+xml');
              const imageUrl = isSvg ? `https://picsum.photos/seed/${product.id}/500/500` : (product.image_url || product.image || 'https://via.placeholder.com/500');
              
              return (
                <div key={product.id} className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full transform hover:-translate-y-1">
                  <div className="relative overflow-hidden rounded-xl mb-4 bg-gray-100 aspect-square">
                    <img src={imageUrl} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center">
                      <button className="bg-white text-gray-900 font-medium py-2 px-6 rounded-full opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-lg hover:bg-gray-50">
                        Quick View
                      </button>
                    </div>
                  </div>
                  <div className="mt-auto">
                    <div className="text-xs text-teal-600 font-medium mb-1 uppercase tracking-wider">{product.category}</div>
                    <h3 className="font-semibold text-gray-900 text-lg mb-1">{product.title}</h3>
                    <div className="flex justify-between items-center mt-3">
                      <span className="font-bold text-xl text-gray-900">${product.price.toFixed(2)}</span>
                      <button 
                        onClick={() => addToCart({ id: product.id, title: product.title, price: product.price, quantity: 1, image: imageUrl })}
                        className="bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-600 p-2 rounded-full transition-colors"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
