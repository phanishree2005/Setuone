import React from 'react';
import { useKeycloak } from '../hooks/useKeycloak';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Home, Grid, Briefcase } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { keycloak, initialized } = useKeycloak();
  const { cart } = useCart();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-teal-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md mr-3">
                PVN
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl text-gray-900 leading-tight">SetuOne</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-wider font-medium">Owned by Phanishree N</span>
              </div>
            </Link>
          </div>
          
          <div className="hidden sm:ml-6 sm:flex sm:items-center sm:space-x-8">
            <Link to="/dashboard" className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium flex items-center transition-colors">
              <Home className="w-4 h-4 mr-2" />
              Home
            </Link>
            <Link to="/services" className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium flex items-center transition-colors">
              <Briefcase className="w-4 h-4 mr-2" />
              Services
            </Link>
            <Link to="/marketplace" className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium flex items-center transition-colors">
              <Grid className="w-4 h-4 mr-2" />
              Marketplace
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Link to="/cart" className="text-gray-500 hover:text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-teal-500 rounded-full">{cartCount}</span>
              )}
            </Link>
            
            {initialized && keycloak.authenticated ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-200">
                  <User className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-medium text-gray-700">{keycloak.tokenParsed?.preferred_username || 'User'}</span>
                </div>
                <button 
                  onClick={() => keycloak.logout()}
                  className="text-gray-500 hover:text-red-600 p-2 rounded-full hover:bg-red-50 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => keycloak.login()}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
