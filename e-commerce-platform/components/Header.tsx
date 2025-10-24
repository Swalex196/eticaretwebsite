
import React from 'react';
import { ThemeToggle } from './ThemeToggle';
import { User } from '../types';

interface HeaderProps {
  cartItemCount: number;
  onCartClick: () => void;
  onLogout: () => void;
  loggedInUserType: User['role'] | null;
  onNavigateHome: () => void;
}

const CartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);


export const Header: React.FC<HeaderProps> = ({ cartItemCount, onCartClick, onLogout, loggedInUserType, onNavigateHome }) => {
  return (
    <header className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <button onClick={onNavigateHome} className="text-2xl font-bold text-gold-500 hover:text-gold-600 transition-colors">
              ALTIN &amp; TAŞ
            </button>
          </div>
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            {loggedInUserType === 'customer' && (
              <button onClick={onCartClick} className="relative p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700">
                <CartIcon />
                {cartItemCount > 0 && (
                  <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </button>
            )}
             {loggedInUserType && (
              <button
                onClick={onLogout}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors"
              >
                Çıkış Yap
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};