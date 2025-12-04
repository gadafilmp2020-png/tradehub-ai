import React from 'react';
import { useStore } from '../store/context';
import { ProductCard } from '../components/ProductCard';
import { Search, Tag } from 'lucide-react';

export const Marketplace: React.FC = () => {
  const { products, searchQuery } = useStore();

  const filteredProducts = products.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categories = Array.from(new Set(products.map(p => p.category)));

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header Banner */}
      <div className="bg-indigo-900 text-white py-12 px-4 sm:px-6 lg:px-8 mb-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Discover Unique Items
          </h1>
          <p className="text-indigo-200 text-lg max-w-2xl">
            Explore our curated marketplace or sell your own treasures with the help of our AI listing assistant.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Categories / Filters Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-2 md:pb-0">
            <Tag className="text-slate-400 w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-medium text-slate-500 flex-shrink-0">Trending:</span>
            {categories.map(cat => (
              <span key={cat} className="px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-medium text-slate-600 whitespace-nowrap">
                {cat}
              </span>
            ))}
          </div>
          <div className="text-sm text-slate-500">
            Showing {filteredProducts.length} results
          </div>
        </div>

        {/* Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="bg-white p-6 rounded-full shadow-sm mb-4">
              <Search className="w-12 h-12 text-slate-300" />
            </div>
            <h3 className="text-lg font-medium text-slate-900 mb-1">No products found</h3>
            <p className="text-slate-500">Try adjusting your search terms.</p>
          </div>
        )}
      </div>
    </div>
  );
};
