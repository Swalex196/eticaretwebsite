import React, { useState, useEffect } from 'react';
import { ThemeToggle } from './ThemeToggle';
import { userAPI } from '../services/api';

interface RegisterPageProps {
  onRegister: () => void;
  onNavigateToLogin: () => void;
}

// Icon for the resend button
const RefreshIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
    </svg>
);


export const RegisterPage: React.FC<RegisterPageProps> = ({ onRegister, onNavigateToLogin }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        code: ''
    });
    const [codeSent, setCodeSent] = useState(false);
    const [isSendingCode, setIsSendingCode] = useState(false);
    const [resendCooldown, setResendCooldown] = useState(0);

    useEffect(() => {
        let timer: number;
        if (resendCooldown > 0) {
            timer = window.setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
        }
        return () => window.clearTimeout(timer);
    }, [resendCooldown]);


    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleRequestCode = () => {
        if (!formData.phone.trim() || isSendingCode || resendCooldown > 0) {
            return;
        }
        setIsSendingCode(true);
        // Mock API call to send code
        setTimeout(() => {
            alert(`Doğrulama kodu ${formData.phone} numarasına gönderildi.\n\nTest için kodu: 1111`);
            setCodeSent(true);
            setIsSendingCode(false);
            setResendCooldown(30);
        }, 1000);
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        
        // Doğrulama kodu kontrolü
        if (formData.code !== '1111') {
            alert('Geçersiz doğrulama kodu! Lütfen 1111 yazın.');
            return;
        }
        
        try {
            // API'ye kullanıcı kaydı
            const userData = {
                name: formData.name,
                email: formData.email,
                password: formData.password,
                phoneNumber: formData.phone,
                role: 'customer'
            };
            
            await userAPI.register(userData);
            alert('Hesabınız başarıyla oluşturuldu!');
            onRegister();
        } catch (error) {
            console.error('Kayıt hatası:', error);
            alert('Kayıt olurken hata oluştu! Lütfen tekrar deneyin.');
        }
    };
    
    const canSendCode = formData.phone.trim().length > 9 && !isSendingCode && resendCooldown === 0;
    const canRegister = codeSent && formData.code.length === 4 && formData.name && formData.email && formData.password;

  return (
    <div className="relative min-h-screen bg-gray-50 dark:bg-black flex flex-col justify-center py-12 sm:px-6 lg:px-8">
       <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-4xl font-extrabold text-gray-800 dark:text-gold-400">
          Yeni Hesap Oluştur
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white dark:bg-black border border-gray-200 dark:border-2 dark:border-gold-800 shadow-xl dark:shadow-gold-900/50 rounded-lg px-4 py-8 sm:px-10">
            <form className="space-y-6" onSubmit={handleRegister}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gold-300">
                  Ad Soyad
                </label>
                <div className="mt-1">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gold-700 rounded-md shadow-sm placeholder-gray-500 focus:outline-none focus:ring-gold-500 focus:border-gold-500 sm:text-sm bg-white dark:bg-black text-gray-900 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gold-300">
                  Email Adresi
                </label>
                <div className="mt-1">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gold-700 rounded-md shadow-sm placeholder-gray-500 focus:outline-none focus:ring-gold-500 focus:border-gold-500 sm:text-sm bg-white dark:bg-black text-gray-900 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gold-300">
                  Şifre
                </label>
                <div className="mt-1">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    required
                    value={formData.password}
                    onChange={handleInputChange}
                    className="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gold-700 rounded-md shadow-sm placeholder-gray-500 focus:outline-none focus:ring-gold-500 focus:border-gold-500 sm:text-sm bg-white dark:bg-black text-gray-900 dark:text-white"
                  />
                </div>
              </div>
               <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gold-300">
                  Telefon Numarası
                </label>
                <div className="mt-1">
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    placeholder="555 123 4567"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gold-700 rounded-md shadow-sm placeholder-gray-500 focus:outline-none focus:ring-gold-500 focus:border-gold-500 sm:text-sm bg-white dark:bg-black text-gray-900 dark:text-white"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="code" className="block text-sm font-medium text-gray-700 dark:text-gold-300">
                    Doğrulama Kodu
                </label>
                <div className="mt-1 flex items-center space-x-2">
                    <input
                        id="code"
                        name="code"
                        type="text"
                        maxLength={4}
                        required
                        disabled={!codeSent}
                        placeholder="----"
                        value={formData.code}
                        onChange={handleInputChange}
                        className="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gold-700 rounded-md shadow-sm placeholder-gray-500 focus:outline-none focus:ring-gold-500 focus:border-gold-500 sm:text-sm bg-white dark:bg-black text-gray-900 dark:text-white text-center tracking-[0.5em] placeholder:tracking-normal disabled:bg-gray-100 dark:disabled:bg-gray-800"
                    />
                    <button
                        type="button"
                        onClick={handleRequestCode}
                        disabled={!canSendCode}
                        className="flex-shrink-0 w-28 text-center justify-center flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-black bg-gold-500 hover:bg-gold-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-500 disabled:opacity-50 disabled:cursor-not-allowed"
                        aria-label="Doğrulama kodu gönder"
                    >
                        { isSendingCode 
                            ? '...' 
                            : resendCooldown > 0 
                            ? `${resendCooldown}s` 
                            : (codeSent ? <RefreshIcon /> : 'Kodu Gönder')
                        }
                    </button>
                </div>
              </div>
              
              <div>
                <button
                  type="submit"
                  disabled={!canRegister}
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-black bg-gold-500 hover:bg-gold-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-500 focus:ring-offset-gray-50 dark:focus:ring-offset-black transition-colors disabled:opacity-50"
                >
                  Kayıt Ol
                </button>
              </div>
            </form>

          <div className="mt-6 text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Zaten bir hesabın var mı?{' '}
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