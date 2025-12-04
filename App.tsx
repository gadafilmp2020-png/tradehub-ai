import React from 'react';
import { StoreProvider, useStore } from './store/context';
import { Navbar } from './components/Navbar';
import { Marketplace } from './pages/Marketplace';
import { SellerHub } from './pages/SellerHub';
import { Cart } from './pages/Cart';
import { AiAssistant } from './components/AiAssistant';
import { Page } from './types';

const MainContent: React.FC = () => {
  const { currentPage } = useStore();

  switch (currentPage) {
    case Page.MARKETPLACE:
      return <Marketplace />;
    case Page.SELLER_HUB:
      return <SellerHub />;
    case Page.CART:
      return <Cart />;
    default:
      return <Marketplace />;
  }
};

const App: React.FC = () => {
  return (
    <StoreProvider>
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
        <Navbar />
        <MainContent />
        <AiAssistant />
      </div>
    </StoreProvider>
  );
};

export default App;
