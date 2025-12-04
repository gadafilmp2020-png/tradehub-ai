import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, Page } from '../types';

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  currentPage: Page;
  addProduct: (product: Product) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, delta: number) => void;
  setCurrentPage: (page: Page) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

// Mock Data
const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Vintage Film Camera',
    description: 'A classic 35mm film camera in excellent condition. Perfect for photography enthusiasts.',
    price: 125.00,
    category: 'Electronics',
    imageUrl: 'https://picsum.photos/400/300?random=1',
    sellerId: 'user1',
    views: 120,
    createdAt: Date.now(),
  },
  {
    id: '2',
    title: 'Leather Weekend Bag',
    description: 'Handcrafted genuine leather bag. Spacious and durable for short trips.',
    price: 199.50,
    category: 'Fashion',
    imageUrl: 'https://picsum.photos/400/300?random=2',
    sellerId: 'user2',
    views: 85,
    createdAt: Date.now() - 100000,
  },
  {
    id: '3',
    title: 'Smart Home Hub',
    description: 'Control your lights, music, and security with voice commands.',
    price: 89.99,
    category: 'Electronics',
    imageUrl: 'https://picsum.photos/400/300?random=3',
    sellerId: 'user1',
    views: 250,
    createdAt: Date.now() - 500000,
  },
  {
    id: '4',
    title: 'Ceramic Plant Pot Set',
    description: 'Set of 3 minimal ceramic pots. Drainage holes included.',
    price: 45.00,
    category: 'Home',
    imageUrl: 'https://picsum.photos/400/300?random=4',
    sellerId: 'user3',
    views: 45,
    createdAt: Date.now() - 200000,
  }
];

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentPage, setCurrentPage] = useState<Page>(Page.MARKETPLACE);
  const [searchQuery, setSearchQuery] = useState('');

  const addProduct = (product: Product) => {
    setProducts(prev => [product, ...prev]);
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateCartQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQuantity = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  return (
    <StoreContext.Provider value={{
      products,
      cart,
      currentPage,
      addProduct,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      setCurrentPage,
      searchQuery,
      setSearchQuery
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
};
