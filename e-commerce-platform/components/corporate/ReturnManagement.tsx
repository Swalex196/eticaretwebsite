import React, { useState } from 'react';
import { mockReturnRequests } from '../../data';
import type { ReturnRequest } from '../../types';

export const ReturnManagement: React.FC = () => {
    const [returnRequests, setReturnRequests] = useState<ReturnRequest[]>(mockReturnRequests);

    const handleStatusChange = (id: number, status: 'approved' | 'rejected') => {
        setReturnRequests(prev => 
            prev.map(req => req.id === id ? { ...req, status } : req)
        );
    };

    const StatusBadge = ({ status }: { status: ReturnRequest['status'] }) => {
        const baseClasses = "px-2 inline-flex text-xs leading-5 font-semibold rounded-full";
        if (status === 'approved') {
            return <span className={`${baseClasses} bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100`}>Onaylandı</span>;
        }
        if (status === 'rejected') {
            return <span className={`${baseClasses} bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100`}>Reddedildi</span>;
        }
        return <span className={`${baseClasses} bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100`}>Beklemede</span>;
    };

    return (
        <div className="p-6">
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">İade Talepleri Yönetimi</h3>
            <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow">
                <table className="min-w-full">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Müşteri</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Ürün</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">İade Sebebi</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Durum</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">İşlemler</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                        {returnRequests.map(request => (
                            <tr key={request.id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900 dark:text-white">{request.customerName}</div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400">Sipariş: {request.orderId}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{request.productName}</td>
                                <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-300 max-w-sm">
                                    <p className="truncate hover:whitespace-normal">{request.reason}</p>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <StatusBadge status={request.status} />
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                    {request.status === 'pending' ? (
                                        <>
                                            <button 
                                                onClick={() => handleStatusChange(request.id, 'approved')}
                                                className="px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-700 text-xs"
                                            >
                                                Onayla
                                            </button>
                                            <button 
                                                onClick={() => handleStatusChange(request.id, 'rejected')}
                                                className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 text-xs"
                                            >
                                                Reddet
                                            </button>
                                        </>
                                    ) : (
                                        <span className="text-xs text-gray-400 italic">İşlem yapıldı</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
