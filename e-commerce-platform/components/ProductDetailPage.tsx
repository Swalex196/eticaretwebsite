
import React, { useState } from 'react';
import { Product } from '../types';
import { StarRating } from './StarRating';

interface ProductDetailPageProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product, onBack, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(product.imageUrls[0]);
  
  const averageRating = product.reviews.length > 0
    ? product.reviews.reduce((acc, review) => acc + review.rating, 0) / product.reviews.length
    : 0;

  const handleAddToCartClick = () => {
      onAddToCart(product, quantity);
  };

  return (
    <div className="bg-white dark:bg-gray-900 flex-grow">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button onClick={onBack} className="mb-6 text-sm font-medium text-gold-600 hover:text-gold-500 dark:text-gold-400 dark:hover:text-gold-300">
          &larr; Geri
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div>
            <div className="aspect-w-1 aspect-h-1 rounded-lg overflow-hidden mb-4">
              <img src={activeImage} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex space-x-2">
              {product.imageUrls.map(url => (
                <button key={url} onClick={() => setActiveImage(url)} className={`w-20 h-20 rounded-md overflow-hidden border-2 ${activeImage === url ? 'border-gold-500' : 'border-transparent'}`}>
                  <img src={url} alt="" className="w-full h-full object-cover"/>
                </button>
              ))}
            </div>
          </div>
          
          {/* Product Info */}
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">{product.name}</h1>
            <div className="mt-3">
              <StarRating rating={averageRating} reviewCount={product.reviews.length} />
            </div>
            <p className="mt-4 text-3xl text-gray-900 dark:text-white">${product.price.toFixed(2)}</p>
            <p className="mt-6 text-base text-gray-600 dark:text-gray-300">{product.description}</p>
            
            <div className="mt-6 flex items-center">
                <label htmlFor="quantity" className="mr-4 font-medium text-gray-700 dark:text-gray-300">Adet:</label>
                <input 
                    type="number" 
                    id="quantity"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10)))}
                    min="1"
                    max={product.stock}
                    className="w-20 p-2 text-center border border-gray-300 rounded-md dark:bg-gray-800 dark:border-gray-600"
                />
                 <p className="ml-4 text-sm text-gray-500 dark:text-gray-400">{product.stock} adet stokta.</p>
            </div>

            <div className="mt-8">
                <button 
                    onClick={handleAddToCartClick}
                    className="w-full bg-gold-500 text-black font-bold py-3 px-8 rounded-md hover:bg-gold-600 transition-colors disabled:opacity-50"
                    disabled={product.stock === 0}
                >
                    {product.stock > 0 ? 'Sepete Ekle' : 'Tükendi'}
                </button>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Müşteri Yorumları</h2>
            <div className="mt-6 space-y-6">
                {product.reviews.filter(r => r.status === 'approved').map(review => (
                    <div key={review.id} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="flex items-center mb-2">
                           <StarRating rating={review.rating} />
                           <p className="ml-4 font-semibold text-gray-900 dark:text-white">{review.author}</p>
                        </div>
                        <p className="text-gray-600 dark:text-gray-300">{review.comment}</p>
                        <p className="text-xs text-gray-400 mt-2">{new Date(review.date).toLocaleDateString()}</p>
                    </div>
                ))}
                {product.reviews.filter(r => r.status === 'approved').length === 0 && (
                    <p className="text-gray-500 dark:text-gray-400">Bu ürün için henüz onaylanmış yorum bulunmamaktadır.</p>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};
