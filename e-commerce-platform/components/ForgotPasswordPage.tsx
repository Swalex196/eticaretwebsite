import React, { useState } from 'react';
import { ThemeToggle } from './ThemeToggle';

interface ForgotPasswordPageProps {
  onNavigateToLogin: () => void;
}

export const ForgotPasswordPage: React.FC<ForgotPasswordPageProps> = ({ onNavigateToLogin }) => {
    const [step, setStep] = useState(1); // 1 for phone number, 2 for code and new password
    const [phoneNumber, setPhoneNumber] = useState('');
    
    const handleSendCode = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock sending code
        alert('Doğrulama kodu telefon numaranıza gönderildi.');
        setStep(2);
    };

    const handleResetPassword = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock resetting password
        alert('Şifreniz başarıyla güncellendi. Lütfen giriş yapın.');
        onNavigateToLogin();
    };

  return (
    <div className="relative min-h-screen bg-gray-50 dark:bg-black flex flex-col justify-center py-12 sm:px-6 lg:px-8">
       <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-4xl font-extrabold text-gray-800 dark:text-gold-400">
          Şifre Sıfırlama
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white dark:bg-black border border-gray-200 dark:border-2 dark:border-gold-800 shadow-xl dark:shadow-gold-900/50 rounded-lg px-4 py-8 sm:px-10">
          {step === 1 && (
            <form className="space-y-6" onSubmit={handleSendCode}>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gold-300">
                  Kayıtlı Telefon Numarası
                </label>
                <div className="mt-1">
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="555 123 4567"
                    className="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gold-700 rounded-md shadow-sm placeholder-gray-500 focus:outline-none focus:ring-gold-500 focus:border-gold-500 sm:text-sm bg-white dark:bg-black text-gray-900 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-black bg-gold-500 hover:bg-gold-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-500 focus:ring-offset-gray-50 dark:focus:ring-offset-black transition-colors"
                >
                  Doğrulama Kodu Gönder
                </button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form className="space-y-6" onSubmit={handleResetPassword}>
              <div>
                <label htmlFor="code" className="block text-sm font-medium text-gray-700 dark:text-gold-300">
                  Doğrulama Kodu
                </label>
                <div className="mt-1">
                  <input
                    id="code"
                    name="code"
                    type="text"
                    required
                    className="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gold-700 rounded-md shadow-sm placeholder-gray-500 focus:outline-none focus:ring-gold-500 focus:border-gold-500 sm:text-sm bg-white dark:bg-black text-gray-900 dark:text-white"
                  />
                </div>
              </div>
               <div>
                <label htmlFor="new-password" className="block text-sm font-medium text-gray-700 dark:text-gold-300">
                  Yeni Şifre
                </label>
                <div className="mt-1">
                  <input
                    id="new-password"
                    name="new-password"
                    type="password"
                    autoComplete="new-password"
                    required
                    className="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gold-700 rounded-md shadow-sm placeholder-gray-500 focus:outline-none focus:ring-gold-500 focus:border-gold-500 sm:text-sm bg-white dark:bg-black text-gray-900 dark:text-white"
                  />
                </div>
              </div>
               <div>
                <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700 dark:text-gold-300">
                  Yeni Şifre (Tekrar)
                </label>
                <div className="mt-1">
                  <input
                    id="confirm-password"
                    name="confirm-password"
                    type="password"
                    autoComplete="new-password"
                    required
                    className="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gold-700 rounded-md shadow-sm placeholder-gray-500 focus:outline-none focus:ring-gold-500 focus:border-gold-500 sm:text-sm bg-white dark:bg-black text-gray-900 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-black bg-gold-500 hover:bg-gold-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-500 focus:ring-offset-gray-50 dark:focus:ring-offset-black transition-colors"
                >
                  Şifreyi Sıfırla
                </button>
              </div>
            </form>
          )}

          <div className="mt-6 text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Şifreni hatırladın mı?{' '}
                <button onClick={onNavigateToLogin} className="font-medium text-gold-600 hover:text-gold-500 dark:text-gold-500 dark:hover:text-gold-400">
                  Giriş Yap
                </button>
              </p>
            </div>
        </div>
      </div>
    </div>
  );
};