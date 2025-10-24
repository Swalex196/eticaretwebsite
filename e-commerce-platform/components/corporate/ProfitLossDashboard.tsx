import React, { useMemo } from 'react';
import { mockTransactions } from '../../data';

export const ProfitLossDashboard: React.FC = () => {
    const dailySummaries = useMemo(() => {
        const summaries: Record<string, { totalRevenue: number, totalCost: number }> = {};
        
        mockTransactions.forEach(transaction => {
            const date = transaction.date;
            if (!summaries[date]) {
                summaries[date] = { totalRevenue: 0, totalCost: 0 };
            }
            summaries[date].totalRevenue += transaction.totalRevenue;
            summaries[date].totalCost += transaction.totalCost;
        });

        return Object.entries(summaries)
            .map(([date, { totalRevenue, totalCost }]) => ({
                date,
                totalRevenue,
                totalCost,
                profit: totalRevenue - totalCost,
            }))
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()); // Sort descending
    }, []);

    const overallTotal = useMemo(() => {
        return dailySummaries.reduce((acc, summary) => {
            acc.totalRevenue += summary.totalRevenue;
            acc.totalCost += summary.totalCost;
            acc.profit += summary.profit;
            return acc;
        }, { totalRevenue: 0, totalCost: 0, profit: 0 });
    }, [dailySummaries]);

    const formatCurrency = (amount: number) => {
         return `${amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')} ₺`;
    }

    return (
        <div className="p-0 sm:p-6">
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">Günlük Kar/Zarar Analizi</h3>
            <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow">
                <table className="min-w-full">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Tarih</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Toplam Ciro</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Toplam Maliyet</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Net Kar/Zarar</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                        {dailySummaries.map(summary => (
                            <tr key={summary.date}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{new Date(summary.date).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long', day: 'numeric' })}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{formatCurrency(summary.totalRevenue)}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{formatCurrency(summary.totalCost)}</td>
                                <td className={`px-6 py-4 whitespace-nowrap text-sm font-semibold ${summary.profit >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                                    {formatCurrency(summary.profit)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot className="bg-gray-100 dark:bg-gray-700 border-t-2 border-gray-200 dark:border-gray-600">
                        <tr>
                            <th className="px-6 py-4 text-left text-sm font-bold text-gray-900 dark:text-white uppercase">Genel Toplam</th>
                            <td className="px-6 py-4 text-sm font-bold text-gray-900 dark:text-white">{formatCurrency(overallTotal.totalRevenue)}</td>
                            <td className="px-6 py-4 text-sm font-bold text-gray-900 dark:text-white">{formatCurrency(overallTotal.totalCost)}</td>
                            <td className={`px-6 py-4 text-sm font-bold ${overallTotal.profit >= 0 ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}>
                                {formatCurrency(overallTotal.profit)}
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </div>
    );
};