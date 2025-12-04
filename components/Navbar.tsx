import React from 'react';
import { ShoppingBag, Store, ShoppingCart, Search, PackagePlus } from 'lucide-react';
import { useStore } from '../store/context';
import { Page } from '../types';

export const Navbar: React.FC = () => {
  const { cart, currentPage, setCurrentPage, searchQuery, setSearchQuery } = useStore();
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navClass = (page: Page) => 
    `flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
      currentPage === page 
        ? 'bg-indigo-600 text-white' 
        : 'text-slate-600 hover:bg-slate-100'
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <div 
            className="flex-shrink-0 flex items-center cursor-pointer" 
            onClick={() => setCurrentPage(Page.MARKETPLACE)}
          >
            <div className="bg-indigo-600 p-2 rounded-lg mr-2">
              <ShoppingBag className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">TradeHub</span>
          </div>

          {/* Search - Desktop */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-full leading-5 bg-slate-50 placeholder-slate-500 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Nav Links */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button 
              onClick={() => setCurrentPage(Page.MARKETPLACE)}
              className={navClass(Page.MARKETPLACE)}
            >
              <Store className="h-5 w-5" />
              <span className="hidden sm:inline font-medium">Shop</span>
            </button>

            <button 
              onClick={() => setCurrentPage(Page.SELLER_HUB)}
              className={navClass(Page.SELLER_HUB)}
            >
              <PackagePlus className="h-5 w-5" />
              <span className="hidden sm:inline font-medium">Sell</span>
            </button>

            <button 
              onClick={() => setCurrentPage(Page.CART)}
              className="relative p-2 text-slate-600 hover:text-indigo-600 transition-colors"
            >
              <ShoppingCart className="h-6 w-6" />
              {cartItemCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Search Bar (only visible on small screens) */}
      <div className="md:hidden px-4 pb-3">
        <div className="relative">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-9 pr-3 py-2 border border-slate-300 rounded-md leading-5 bg-slate-50 placeholder-slate-500 focus:outline-none focus:bg-white focus:ring-1 focus:ring-indigo-500 sm:text-sm"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
        </div>
      </div>
    </nav>
  );
};
