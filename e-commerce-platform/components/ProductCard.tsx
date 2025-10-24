import React from 'react';
import { Product } from '../types';
import { StarRating } from './StarRating';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect, onAddToCart }) => {
  const averageRating = product.reviews.length > 0
    ? product.reviews.reduce((acc, review) => acc + review.rating, 0) / product.reviews.length
    : 0;

  return (
    <div 
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300 group cursor-pointer"
      onClick={() => onSelect(product)}
    >
      <div className="relative h-56 w-full overflow-hidden">
        <img className="h-full w-full object-cover" src={product.imageUrls[0]} alt={product.name} />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white truncate">{product.name}</h3>
         <div className="mt-2">
            <StarRating rating={averageRating} reviewCount={product.reviews.length} />
        </div>
        <p className="mt-2 text-xl font-bold text-gray-800 dark:text-gray-200">${product.price.toFixed(2)}</p>
        <div className="mt-4">
          <button 
            onClick={(e) => {
              e.stopPropagation(); // Prevent card's onClick from firing
              onAddToCart(product);
            }}
            className="w-full bg-gold-500 text-black font-bold py-2 px-4 rounded hover:bg-gold-600 transition-colors"
          >
            Sepete Ekle
          </button>
        </div>
      </div>
    </div>
  );
};