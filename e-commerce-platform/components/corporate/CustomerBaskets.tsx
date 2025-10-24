
import React, { useState } from 'react';
import { mockCarts } from '../../data';

const ChevronDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

export const CustomerBaskets: React.FC = () => {
    const [openCartId, setOpenCartId] = useState<number | null>(null);

    const toggleCart = (userId: number) => {
        setOpenCartId(openCartId === userId ? null : userId);
    };

    return (
        <div className="p-6">
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">Müşteri Sepetleri</h3>
            <div className="space-y-4">
                {mockCarts.map(cart => {
                    const total = cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
                    const isOpen = openCartId === cart.userId;

                    return (
                        <div key={cart.userId} className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
                            <button
                                onClick={() => toggleCart(cart.userId)}
                                className="w-full flex justify-between items-center p-4 text-left"
                            >
                                <div className="font-medium text-gray-900 dark:text-white">{cart.userName}</div>
                                <div className="flex items-center space-x-4">
                                    <span className="text-sm text-gray-500 dark:text-gray-400">{cart.items.length} ürün</span>
                                    <span className="font-semibold text-gray-800 dark:text-gray-200">${total.toFixed(2)}</span>
                                    <ChevronDownIcon />
                                </div>
                            </button>
                            {isOpen && (
                                <div className="border-t border-gray-200 dark:border-gray-700 p-4">
                                    <ul className="space-y-3">
                                        {cart.items.map(({ product, quantity }, index) => (
                                            <li key={index} className="flex justify-between items-center">
                                                <div className="flex items-center">
                                                     {/* FIX: Changed `product.imageUrl` to `product.imageUrls[0]` as `imageUrls` is an array. */}
                                                     <img src={product.imageUrls[0]} alt={product.name} className="w-12 h-12 rounded-md object-cover mr-4" />
                                                     <div>
                                                         <div className="text-sm font-medium text-gray-900 dark:text-white">{product.name}</div>
                                                         <div className="text-xs text-gray-500 dark:text-gray-400">Adet: {quantity}</div>
                                                     </div>
                                                </div>
                                                <div className="text-sm text-gray-800 dark:text-gray-200">${(product.price * quantity).toFixed(2)}</div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
