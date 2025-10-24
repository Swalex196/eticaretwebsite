
import React from 'react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send the message
    alert('Mesajınız gönderildi! En kısa sürede size geri döneceğiz.');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 sm:p-8 max-w-lg w-full mx-4 shadow-xl transform transition-all">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Bize Ulaşın</h2>
            <button onClick={onClose} className="p-1 rounded-full text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Adınız</label>
                <input type="text" id="contact-name" required className="mt-1 w-full p-3 rounded border bg-gray-50 dark:bg-gray-700 dark:border-gray-600" />
            </div>
            <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email Adresiniz</label>
                <input type="email" id="contact-email" required className="mt-1 w-full p-3 rounded border bg-gray-50 dark:bg-gray-700 dark:border-gray-600" />
            </div>
             <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Mesajınız</label>
                <textarea id="contact-message" rows={4} required className="mt-1 w-full p-3 rounded border bg-gray-50 dark:bg-gray-700 dark:border-gray-600"></textarea>
            </div>
            <div className="pt-4">
                 <button
                    type="submit"
                    className="w-full px-4 py-3 bg-gold-500 text-black font-bold rounded-lg hover:bg-gold-600 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 transition-colors"
                >
                    Gönder
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};
