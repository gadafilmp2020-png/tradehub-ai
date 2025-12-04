export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  sellerId: string;
  views: number;
  createdAt: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export enum Page {
  MARKETPLACE = 'marketplace',
  SELLER_HUB = 'seller_hub',
  CART = 'cart'
}

export interface AiListingResponse {
  title: string;
  description: string;
  category: string;
  estimatedPrice: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}
