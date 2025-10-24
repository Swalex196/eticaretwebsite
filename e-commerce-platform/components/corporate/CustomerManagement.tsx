import React, { useState, useMemo } from 'react';
import { mockUsers } from '../../data';
import type { User } from '../../types';

export const CustomerManagement: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUser, setSelectedUser] = useState<User | null>(null);

    const filteredCustomers = useMemo(() => {
        return mockUsers.filter(customer =>
            customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            customer.email.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);

    const formatCurrency = (amount: number) => {
         return `${amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')} ₺`;
    }

    return (
        <div className="p-6 flex flex-col md:flex-row gap-6">
            {/* Customer List */}
            <div className="w-full md:w-1/3 flex flex-col">
                <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">Müşteriler</h3>
                 <input
                    type="text"
                    placeholder="Müşteri ara..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full p-2 mb-4 rounded border bg-white dark:bg-gray-700 dark:border-gray-600"
                />
                <div className="flex-grow overflow-y-auto bg-white dark:bg-gray-800 rounded-lg shadow">
                    <ul className="divide-y divide-gray-200 dark:divide-gray-600">
                        {filteredCustomers.map(user => (
                            <li key={user.id}>
                                <button onClick={() => setSelectedUser(user)} className={`w-full text-left p-3 flex items-center space-x-3 transition-colors ${selectedUser?.id === user.id ? 'bg-gold-100 dark:bg-gold-900/50' : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'}`}>
                                    <img className="h-10 w-10 rounded-full object-cover" src={user.avatarUrl} alt={user.name} />
                                    <div>
                                        <p className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">{user.email}</p>
                                    </div>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            
            {/* Selected Customer Profile */}
            <div className="w-full md:w-2/3">
                 {selectedUser ? (
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center space-x-0 sm:space-x-6 pb-6 border-b border-gray-200 dark:border-gray-600">
                            <img className="h-24 w-24 rounded-full object-cover mb-4 sm:mb-0" src={selectedUser.avatarUrl} alt={selectedUser.name} />
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{selectedUser.name}</h2>
                                <p className="text-gray-500 dark:text-gray-400">{selectedUser.email}</p>
                                <p className="text-sm text-gray-400 mt-1">Kayıt Tarihi: {new Date(selectedUser.registrationDate).toLocaleDateString('tr-TR')}</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 py-6">
                            <div className="text-center">
                                <p className="text-sm text-gray-500 dark:text-gray-400">Toplam Harcama</p>
                                <p className="text-xl font-bold text-gray-900 dark:text-white">{formatCurrency(selectedUser.totalSpent)}</p>
                            </div>
                            <div className="text-center">
                                <p className="text-sm text-gray-500 dark:text-gray-400">Toplam Sipariş</p>
                                <p className="text-xl font-bold text-gray-900 dark:text-white">{selectedUser.totalOrders}</p>
                            </div>
                            <div className="text-center">
                                <p className="text-sm text-gray-500 dark:text-gray-400">İade Talepleri</p>
                                <p className="text-xl font-bold text-gray-900 dark:text-white">{selectedUser.returnRequests}</p>
                            </div>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Sipariş Geçmişi</h4>
                             <div className="overflow-x-auto">
                                <table className="min-w-full">
                                    <thead className="bg-gray-50 dark:bg-gray-700">
                                        <tr>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Sipariş ID</th>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Ürün</th>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Tarih</th>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Tutar</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                                        {selectedUser.purchaseHistory.map(order => (
                                            <tr key={order.orderId}>
                                                <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">{order.orderId}</td>
                                                <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white">{order.productName}</td>
                                                <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">{new Date(order.purchaseDate).toLocaleDateString('tr-TR')}</td>
                                                <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">{formatCurrency(order.amount)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                 ) : (
                    <div className="flex items-center justify-center h-full bg-white dark:bg-gray-800 rounded-lg shadow">
                        <p className="text-gray-500 dark:text-gray-400">Detayları görüntülemek için bir müşteri seçin.</p>
                    </div>
                 )}
            </div>
        </div>
    );
};
