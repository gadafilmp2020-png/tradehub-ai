import React from 'react';
import { useStore } from '../store/context';
import { Trash2, Plus, Minus, CreditCard, ArrowRight } from 'lucide-react';
import { Page } from '../types';

export const Cart: React.FC = () => {
  const { cart, removeFromCart, updateCartQuantity, setCurrentPage } = useStore();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 text-slate-500">
        <div className="w-24 h-24 bg-slate-200 rounded-full flex items-center justify-center mb-4">
            <CreditCard className="w-10 h-10 text-slate-400" />
        </div>
        <h2 className="text-2xl font-semibold text-slate-900 mb-2">Your cart is empty</h2>
        <p className="mb-8">Looks like you haven't added anything yet.</p>
        <button 
          onClick={() => setCurrentPage(Page.MARKETPLACE)}
          className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Shopping Cart</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Cart Items List */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <ul className="divide-y divide-slate-100">
                {cart.map((item) => (
                  <li key={item.id} className="p-6 flex flex-col sm:flex-row sm:items-center">
                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-slate-200">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>

                    <div className="ml-4 flex-1 flex flex-col justify-between sm:ml-6">
                      <div className="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
                        <div>
                          <div className="flex justify-between">
                            <h3 className="text-sm font-medium text-slate-700 hover:text-indigo-600 cursor-pointer">
                              {item.title}
                            </h3>
                          </div>
                          <p className="mt-1 text-sm text-slate-500">{item.category}</p>
                          <p className="mt-1 text-sm font-medium text-slate-900">${item.price.toFixed(2)}</p>
                        </div>

                        <div className="mt-4 sm:mt-0 sm:pr-9">
                          <div className="flex items-center space-x-3">
                             <button 
                                onClick={() => updateCartQuantity(item.id, -1)}
                                className="p-1 rounded-full hover:bg-slate-100 text-slate-500"
                             >
                                <Minus className="w-4 h-4" />
                             </button>
                             <span className="font-medium text-slate-900 w-4 text-center">{item.quantity}</span>
                             <button 
                                onClick={() => updateCartQuantity(item.id, 1)}
                                className="p-1 rounded-full hover:bg-slate-100 text-slate-500"
                             >
                                <Plus className="w-4 h-4" />
                             </button>
                          </div>

                          <div className="absolute top-0 right-0">
                            <button
                              onClick={() => removeFromCart(item.id)}
                              type="button"
                              className="-m-2 p-2 inline-flex text-slate-400 hover:text-red-500 transition-colors"
                            >
                              <span className="sr-only">Remove</span>
                              <Trash2 className="h-5 w-5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sticky top-24">
              <h2 className="text-lg font-medium text-slate-900 mb-6">Order Summary</h2>
              
              <div className="flow-root">
                <dl className="-my-4 text-sm divide-y divide-slate-100">
                  <div className="py-4 flex items-center justify-between">
                    <dt className="text-slate-600">Subtotal</dt>
                    <dd className="font-medium text-slate-900">${subtotal.toFixed(2)}</dd>
                  </div>
                  <div className="py-4 flex items-center justify-between">
                    <dt className="text-slate-600">Shipping</dt>
                    <dd className="font-medium text-slate-900">Free</dd>
                  </div>
                  <div className="py-4 flex items-center justify-between">
                    <dt className="text-slate-600">Tax</dt>
                    <dd className="font-medium text-slate-900">${tax.toFixed(2)}</dd>
                  </div>
                  <div className="py-4 flex items-center justify-between border-t border-slate-200">
                    <dt className="text-base font-bold text-slate-900">Order Total</dt>
                    <dd className="text-base font-bold text-indigo-600">${total.toFixed(2)}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => alert('Checkout functionality is simulated.')}
                  className="w-full flex items-center justify-center rounded-lg border border-transparent bg-slate-900 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all active:scale-95"
                >
                  Checkout <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
