

import React, { useState, useEffect } from 'react';
import { CartItem, PaymentMethod, CreditCardDetails, Order, AddressDetails } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  items: CartItem[];
  onPlaceOrder: (order: Omit<Order, 'id' | 'date' | 'customerName'>) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, total, items, onPlaceOrder }) => {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>(PaymentMethod.CreditCard);
  const [cardDetails, setCardDetails] = useState<CreditCardDetails>({
      cardNumber: '4242 4242 4242 4242',
      cardHolder: 'Jane Doe',
      expiryDate: '12/25',
      cvv: '123'
  });
   const [addressDetails, setAddressDetails] = useState<AddressDetails>({
    addressLine1: '123 Altın Sokak',
    city: 'İstanbul',
    postalCode: '34000',
    country: 'Türkiye'
  });

  useEffect(() => {
    // Reset form when modal opens
    if (isOpen) {
      setSelectedMethod(PaymentMethod.CreditCard);
      setCardDetails({
          cardNumber: '4242 4242 4242 4242',
          cardHolder: 'Jane Doe',
          expiryDate: '12/25',
          cvv: '123'
      });
      setAddressDetails({
          addressLine1: '123 Altın Sokak',
          city: 'İstanbul',
          postalCode: '34000',
          country: 'Türkiye'
      });
    }
  }, [isOpen]);
  
  const handleCardInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setCardDetails(prev => ({ ...prev, [name]: value }));
  };
  
  const handleAddressInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAddressDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      let paymentDetails: Order['paymentDetails'] = null;
      let shippingAddress: Order['shippingAddress'] | undefined = undefined;

      if (selectedMethod === PaymentMethod.CreditCard) {
          paymentDetails = { ...cardDetails, cardNumber: cardDetails.cardNumber.replace(/\s/g, '') };
      } else if (selectedMethod === PaymentMethod.EFT) {
          paymentDetails = { iban: 'TR330006100519786457841326' }; // Example IBAN
      } else if (selectedMethod === PaymentMethod.CashOnDelivery) {
          shippingAddress = addressDetails;
      }
      onPlaceOrder({ items, total, paymentMethod: selectedMethod, paymentDetails, shippingAddress });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 sm:p-8 max-w-lg w-full mx-4 shadow-xl transform transition-all">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Ödeme</h2>
            <button onClick={onClose} className="p-1 rounded-full text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
        </div>
        
        <form onSubmit={handleSubmit}>
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Ödeme Yöntemi</h3>
                <div className="space-y-3">
                    {/* FIX: Cast Object.values to an array of PaymentMethod to resolve typing issues. */}
                    {(Object.values(PaymentMethod) as PaymentMethod[]).map(method => (
                         <label key={method} className="flex items-center p-4 border rounded-lg cursor-pointer transition-colors dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                            <input 
                                type="radio" 
                                name="paymentMethod" 
                                value={method}
                                checked={selectedMethod === method}
                                onChange={() => setSelectedMethod(method)}
                                className="h-5 w-5 text-gold-600 focus:ring-gold-500 border-gray-300 dark:border-gray-500 dark:bg-gray-700 dark:checked:bg-gold-600"
                            />
                            <span className="ml-4 text-sm font-medium text-gray-800 dark:text-gray-200">{method}</span>
                        </label>
                    ))}
                </div>
            </div>

            {selectedMethod === PaymentMethod.CreditCard && (
                <div className="space-y-4">
                    <input type="text" name="cardHolder" value={cardDetails.cardHolder} onChange={handleCardInputChange} placeholder="Kart Sahibi Adı" required className="w-full p-3 rounded border bg-gray-50 dark:bg-gray-700 dark:border-gray-600" />
                    <input type="text" name="cardNumber" value={cardDetails.cardNumber} onChange={handleCardInputChange} placeholder="Kart Numarası" required className="w-full p-3 rounded border bg-gray-50 dark:bg-gray-700 dark:border-gray-600" />
                    <div className="flex space-x-4">
                        <input type="text" name="expiryDate" value={cardDetails.expiryDate} onChange={handleCardInputChange} placeholder="MM/YY" required className="w-1/2 p-3 rounded border bg-gray-50 dark:bg-gray-700 dark:border-gray-600" />
                        <input type="text" name="cvv" value={cardDetails.cvv} onChange={handleCardInputChange} placeholder="CVV" required className="w-1/2 p-3 rounded border bg-gray-50 dark:bg-gray-700 dark:border-gray-600" />
                    </div>
                </div>
            )}

            {selectedMethod === PaymentMethod.EFT && (
                <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm">
                    <p className="font-semibold text-gray-800 dark:text-gray-200">Banka Bilgilerimiz:</p>
                    <p className="text-gray-600 dark:text-gray-300">TR33 0006 1005 1978 6457 8413 26</p>
                    <p className="text-gray-600 dark:text-gray-300 mt-1">Lütfen açıklama kısmına sipariş numaranızı yazınız.</p>
                </div>
            )}
            
            {selectedMethod === PaymentMethod.CashOnDelivery && (
                 <div className="mt-4 p-4 bg-gray-100 dark:bg-gray-700/50 rounded-lg space-y-4">
                    <h4 className="text-md font-semibold text-gray-800 dark:text-gray-200">Teslimat Adresi</h4>
                    <div>
                        <label htmlFor="addressLine1" className="block text-xs font-medium text-gray-700 dark:text-gray-300">Adres</label>
                        <input type="text" name="addressLine1" value={addressDetails.addressLine1} onChange={handleAddressInputChange} required className="w-full mt-1 p-2 rounded border bg-white dark:bg-gray-600 dark:border-gray-500" />
                    </div>
                    <div className="flex space-x-4">
                        <div className="w-1/2">
                            <label htmlFor="city" className="block text-xs font-medium text-gray-700 dark:text-gray-300">Şehir</label>
                            <input type="text" name="city" value={addressDetails.city} onChange={handleAddressInputChange} required className="w-full mt-1 p-2 rounded border bg-white dark:bg-gray-600 dark:border-gray-500" />
                        </div>
                        <div className="w-1/2">
                            <label htmlFor="postalCode" className="block text-xs font-medium text-gray-700 dark:text-gray-300">Posta Kodu</label>
                            <input type="text" name="postalCode" value={addressDetails.postalCode} onChange={handleAddressInputChange} required className="w-full mt-1 p-2 rounded border bg-white dark:bg-gray-600 dark:border-gray-500" />
                        </div>
                    </div>
                </div>
            )}

            <div className="mt-8">
                <div className="flex justify-between items-center mb-4 text-lg font-bold">
                    <span className="text-gray-900 dark:text-white">Toplam Tutar:</span>
                    <span className="text-gray-900 dark:text-white">${total.toFixed(2)}</span>
                </div>
                <button
                    type="submit"
                    className="w-full px-4 py-3 bg-gold-500 text-black font-bold rounded-lg hover:bg-gold-600 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 transition-colors"
                >
                    Ödemeyi Tamamla ve Siparişi Ver
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};