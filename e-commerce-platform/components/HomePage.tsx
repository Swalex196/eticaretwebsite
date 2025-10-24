
import React from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { mockProducts } from '../data';

interface HomePageProps {
  products?: Product[];
  loading?: boolean;
  onProductSelect: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ products, loading, onProductSelect, onAddToCart }) => {
  return (
    <main className="bg-gray-100 dark:bg-gray-900 flex-grow">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 text-center">
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight sm:text-5xl">
                Koleksiyon
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400">
                En zarif ve özel tasarım altın takıları keşfedin.
            </p>
        </div>
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="text-lg text-gray-600 dark:text-gray-400">Ürünler yükleniyor...</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {(products || mockProducts).map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onSelect={onProductSelect} 
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};
