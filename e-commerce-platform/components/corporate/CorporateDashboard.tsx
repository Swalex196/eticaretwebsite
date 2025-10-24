
import React, { useState } from 'react';
import { ProductManagement } from './ProductManagement';
import { StockManagement } from './StockManagement';
import { CustomerBaskets } from './CustomerBaskets';
import { ReviewManagement } from './ReviewManagement';
import { CustomerManagement } from './CustomerManagement';
import { ReturnManagement } from './ReturnManagement';
import { ProfitLossDashboard } from './ProfitLossDashboard';
import { MessageCenter } from './MessageCenter';
import { PaymentManagement } from './PaymentManagement';
import { mockOrders } from '../../data';
import type { Conversation } from '../../types';

type DashboardView = 'products' | 'stock' | 'baskets' | 'reviews' | 'customers' | 'returns' | 'profit-loss' | 'messages' | 'payments';

interface CorporateDashboardProps {
  onLogout: () => void;
  conversations: Conversation[];
  onSendMessage: (conversationId: number, text: string) => void;
  onMarkAsRead: (conversationId: number) => void;
  onProductAdded?: () => void;
  onResetAll?: () => void;
}

const menuItems: { id: DashboardView; label: string }[] = [
    { id: 'profit-loss', label: 'Kar/Zarar Analizi' },
    { id: 'payments', label: 'Ödemeler ve Siparişler' },
    { id: 'products', label: 'Ürün Yönetimi' },
    { id: 'stock', label: 'Stok Durumu' },
    { id: 'reviews', label: 'Yorum Yönetimi' },
    { id: 'returns', label: 'İade Talepleri' },
    { id: 'customers', label: 'Müşteri Yönetimi' },
    { id: 'baskets', label: 'Müşteri Sepetleri' },
    { id: 'messages', label: 'Mesaj Merkezi' },
];

export const CorporateDashboard: React.FC<CorporateDashboardProps> = ({ onLogout, conversations, onSendMessage, onMarkAsRead, onProductAdded, onResetAll }) => {
    const [activeView, setActiveView] = useState<DashboardView>('profit-loss');

    const renderActiveView = () => {
        switch (activeView) {
            case 'products': return <ProductManagement onProductAdded={onProductAdded} />;
            case 'stock': return <StockManagement />;
            case 'baskets': return <CustomerBaskets />;
            case 'reviews': return <ReviewManagement />;
            case 'customers': return <CustomerManagement />;
            case 'returns': return <ReturnManagement />;
            case 'profit-loss': return <ProfitLossDashboard />;
            case 'messages': return <MessageCenter conversations={conversations} onSendMessage={onSendMessage} onMarkAsRead={onMarkAsRead} />;
            case 'payments': return <PaymentManagement orders={mockOrders} />;
            default: return <ProfitLossDashboard />;
        }
    };
    
    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white dark:bg-gray-800 shadow-md flex-shrink-0">
                <div className="p-4">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white">Yönetim Paneli</h2>
                </div>
                <nav className="mt-4">
                    <ul>
                        {menuItems.map(item => (
                             <li key={item.id}>
                                <button
                                    onClick={() => setActiveView(item.id)}
                                    className={`w-full text-left px-4 py-2 text-sm font-medium transition-colors ${
                                        activeView === item.id 
                                        ? 'bg-gold-500 text-black' 
                                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                                    }`}
                                >
                                    {item.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
                 <div className="absolute bottom-0 w-64 p-4 space-y-2">
                    {onResetAll && (
                        <button
                            onClick={() => {
                                if (confirm('TÜM VERİLER SİLİNECEK! Emin misiniz?')) {
                                    onResetAll();
                                }
                            }}
                            className="w-full bg-orange-600 text-white py-2 rounded-md hover:bg-orange-700 transition-colors"
                        >
                            Tüm Verileri Sıfırla
                        </button>
                    )}
                    <button
                        onClick={onLogout}
                        className="w-full bg-red-600 text-white py-2 rounded-md hover:bg-red-700 transition-colors"
                    >
                        Çıkış Yap
                    </button>
                </div>
            </aside>
            
            {/* Main Content */}
            <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
                {renderActiveView()}
            </main>
        </div>
    );
};