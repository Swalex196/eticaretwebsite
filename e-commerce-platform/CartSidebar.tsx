
import React from 'react';
// FIX: Corrected import path for types.
import { CartItem } from './types';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (productId: number) => void;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onCheckout: () => void;
}

export const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose, items, onRemove, onUpdateQuantity, onCheckout }) => {
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black bg-opacity-60 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      <div className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white dark:bg-gray-900 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Sepetiniz</h2>
            <button onClick={onClose} className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          
          {items.length === 0 ? (
            <div className="flex-grow flex items-center justify-center text-gray-500 dark:text-gray-400">
              Sepetiniz boş.
            </div>
          ) : (
            <div className="flex-grow overflow-y-auto p-4 space-y-4">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex items-start space-x-4">
                  <img src={product.imageUrls[0]} alt={product.name} className="w-20 h-20 rounded-md object-cover flex-shrink-0"/>
                  <div className="flex-grow">
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{product.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">${product.price.toFixed(2)}</p>
                    <div className="flex items-center mt-2">
                        <input 
                            type="number" 
                            value={quantity}
                            onChange={(e) => onUpdateQuantity(product.id, parseInt(e.target.value, 10))}
                            min="1"
                            max={product.stock}
                            className="w-16 p-1 text-center border border-gray-300 rounded-md dark:bg-gray-800 dark:border-gray-600"
                        />
                        <button onClick={() => onRemove(product.id)} className="ml-3 text-red-500 hover:text-red-700 text-xs">Kaldır</button>
                    </div>
                  </div>
                  <p className="font-semibold text-gray-800 dark:text-gray-200">${(product.price * quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
          )}

          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center mb-4 text-lg font-bold">
              <span className="text-gray-900 dark:text-white">Toplam:</span>
              <span className="text-gray-900 dark:text-white">${total.toFixed(2)}</span>
            </div>
            <button 
              onClick={onCheckout}
              className="w-full bg-gold-500 text-black font-bold py-3 px-4 rounded-lg hover:bg-gold-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" 
              disabled={items.length === 0}
            >
              Ödeme Yap
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
