import React, { useState } from 'react';
import type { Order, CreditCardDetails } from '../../types';

interface PaymentManagementProps {
    orders: Order[];
}

const ChevronDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

export const PaymentManagement: React.FC<PaymentManagementProps> = ({ orders }) => {
    const [openOrderId, setOpenOrderId] = useState<string | null>(null);

    const toggleOrderDetails = (orderId: string) => {
        setOpenOrderId(openOrderId === orderId ? null : orderId);
    };
    
    // IMPORTANT: In a real application, you would NEVER have access to the full credit card number.
    // This is for simulation purposes only. We are displaying it masked as per security best practices.
    const formatCardNumber = (cardNumber: string) => {
        return `**** **** **** ${cardNumber.slice(-4)}`;
    };

    const formatCurrency = (amount: number) => {
         return `${amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')} ₺`;
    };

    return (
        <div className="p-0 sm:p-6">
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">Ödeme ve Sipariş Yönetimi</h3>
            <div className="space-y-2">
                {orders.map(order => {
                    const isOpen = openOrderId === order.id;
                    return (
                        <div key={order.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
                            <button
                                onClick={() => toggleOrderDetails(order.id)}
                                className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-700/50"
                            >
                                <div className="font-semibold text-gray-900 dark:text-white">{order.id}</div>
                                <div className="text-sm text-gray-600 dark:text-gray-300">{order.customerName}</div>
                                <div className="text-sm text-gray-500 dark:text-gray-400">{order.paymentMethod}</div>
                                <div className="flex items-center space-x-4">
                                    <span className="font-bold text-gray-800 dark:text-gray-200">{formatCurrency(order.total)}</span>
                                     <ChevronDownIcon />
                                </div>
                            </button>

                            {isOpen && (
                                <div className="p-4 border-t border-gray-200 dark:border-gray-700 grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <h4 className="text-sm font-semibold text-gray-600 dark:text-gray-300 mb-2">Sipariş Detayları</h4>
                                        <ul className="text-xs space-y-1 text-gray-500 dark:text-gray-400">
                                            {order.items.map(item => (
                                                <li key={item.product.id} className="flex justify-between">
                                                    <span>{item.product.name} x {item.quantity}</span>
                                                    <span>{formatCurrency(item.product.price * item.quantity)}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-semibold text-gray-600 dark:text-gray-300 mb-2">Ödeme Bilgileri</h4>
                                        <div className="text-xs space-y-1 text-gray-500 dark:text-gray-400">
                                            <p><strong>Yöntem:</strong> {order.paymentMethod}</p>
                                            {order.paymentMethod === 'Kredi / Banka Kartı' && order.paymentDetails && 'cardNumber' in order.paymentDetails && (
                                                <>
                                                    <p><strong>Kart Sahibi:</strong> {(order.paymentDetails as CreditCardDetails).cardHolder}</p>
                                                    <p><strong>Kart Numarası:</strong> {formatCardNumber((order.paymentDetails as CreditCardDetails).cardNumber)}</p>
                                                    <p><strong>Son Kul. Tar.:</strong> {(order.paymentDetails as CreditCardDetails).expiryDate}</p>
                                                </>
                                            )}
                                            {order.paymentMethod === 'EFT / Havale' && order.paymentDetails && 'iban' in order.paymentDetails && (
                                                <p><strong>IBAN:</strong> {order.paymentDetails.iban}</p>
                                            )}
                                        </div>
                                    </div>
                                    {order.shippingAddress && (
                                        <div className="md:col-span-2">
                                            <h4 className="text-sm font-semibold text-gray-600 dark:text-gray-300 mb-2">Teslimat Adresi</h4>
                                            <div className="text-xs space-y-1 text-gray-500 dark:text-gray-400">
                                                <p><strong>Adres:</strong> {order.shippingAddress.addressLine1}</p>
                                                <p><strong>Şehir:</strong> {order.shippingAddress.city}</p>
                                                <p><strong>Posta Kodu:</strong> {order.shippingAddress.postalCode}</p>
                                                <p><strong>Ülke:</strong> {order.shippingAddress.country}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};