import React from 'react';
import { Product } from '../types';
import { BUSINESS_INFO } from '../constants';
import { ShoppingCart, Phone } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const discount = Math.round(((product.originalPrice - product.salePrice) / product.originalPrice) * 100);

  const handleBuyClick = () => {
    const message = `Olá! Tenho interesse no produto: ${product.name} (Preço: ${product.salePrice}MT). Ainda está disponível?`;
    const url = `https://wa.me/258${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="bg-brand-dark border border-gray-800 rounded-xl overflow-hidden shadow-xl hover:shadow-brand-red/20 transition-all duration-300 group">
      <div className="relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 bg-brand-red text-white font-bold px-3 py-1 rounded-full text-sm animate-pulse">
          -{discount}%
        </div>
        {product.stock < 20 && (
          <div className="absolute bottom-2 left-2 bg-yellow-500 text-black text-xs font-bold px-2 py-0.5 rounded">
            Só restam {product.stock}
          </div>
        )}
      </div>
      
      <div className="p-4">
        <span className="text-gray-400 text-xs uppercase tracking-wider">{product.category}</span>
        <h3 className="text-white font-bold text-lg leading-tight mt-1 mb-2 h-14 line-clamp-2">
          {product.name}
        </h3>
        
        <div className="flex items-end gap-2 mb-4">
          <span className="text-3xl font-black text-brand-red">
            {product.salePrice.toLocaleString()}<span className="text-sm ml-0.5">{BUSINESS_INFO.currency}</span>
          </span>
          <span className="text-gray-500 text-sm line-through mb-1">
            {product.originalPrice.toLocaleString()}{BUSINESS_INFO.currency}
          </span>
        </div>

        <button 
          onClick={handleBuyClick}
          className="w-full bg-white text-black hover:bg-brand-red hover:text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200"
        >
          <ShoppingCart size={18} />
          COMPRAR AGORA
        </button>
      </div>
    </div>
  );
};

export default ProductCard;