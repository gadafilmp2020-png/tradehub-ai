import React from 'react';
import { Plus, Eye } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../store/context';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useStore();

  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100 overflow-hidden flex flex-col h-full">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img 
          src={product.imageUrl} 
          alt={product.title} 
          className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-medium text-slate-600 flex items-center shadow-sm">
          <Eye className="w-3 h-3 mr-1" />
          {product.views}
        </div>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider bg-indigo-50 px-2 py-0.5 rounded-full">
            {product.category}
          </span>
          <span className="text-lg font-bold text-slate-900">
            ${product.price.toFixed(2)}
          </span>
        </div>
        
        <h3 className="text-base font-semibold text-slate-800 mb-1 line-clamp-1" title={product.title}>
          {product.title}
        </h3>
        
        <p className="text-sm text-slate-500 mb-4 line-clamp-2 flex-grow" title={product.description}>
          {product.description}
        </p>

        <button 
          onClick={() => addToCart(product)}
          className="w-full mt-auto flex items-center justify-center space-x-2 bg-slate-900 hover:bg-indigo-600 text-white py-2.5 px-4 rounded-lg transition-colors font-medium active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
};
