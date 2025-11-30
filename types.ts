export interface Product {
  id: string;
  name: string;
  originalPrice: number;
  salePrice: number;
  image: string;
  category: string;
  description: string;
  stock: number;
}

export interface BusinessInfo {
  name: string;
  legalName: string;
  nuit: string;
  phone: string;
  whatsapp: string;
  email: string;
  province: string;
  district: string;
  location: string;
  currency: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}