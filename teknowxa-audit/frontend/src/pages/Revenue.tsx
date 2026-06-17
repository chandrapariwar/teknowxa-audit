// src/pages/Revenue.tsx
import React, { useState, useEffect } from 'react';
import { revenueService } from '../services/revenueService';

const Revenue: React.FC = () => {
  const [summary, setSummary] = useState<any>({ totalRevenue: 0, recentTransactions: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    try {
      const data = await revenueService.getSummary();
      setSummary(data);
    } catch (error) {
      console.error('Error fetching revenue:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64 text-white">Loading...</div>;
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Revenue Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">Track your earnings and transactions</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-r from-green-900 to-green-800 rounded-lg p-6">
          <p className="text-green-300 text-sm">Total Revenue</p>
          <p className="text-3xl font-bold text-white">${summary.totalRevenue?.toLocaleString() || 0}</p>
        </div>
        <div className="bg-gradient-to-r from-blue-900 to-blue-800 rounded-lg p-6">
          <p className="text-blue-300 text-sm">Monthly Recurring</p>
          <p className="text-3xl font-bold text-white">$0</p>
        </div>
        <div className="bg-gradient-to-r from-purple-900 to-purple-800 rounded-lg p-6">
          <p className="text-purple-300 text-sm">Active Subscriptions</p>
          <p className="text-3xl font-bold text-white">0</p>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
        <h2 className="text-lg font-semibold text-white p-4 border-b border-gray-700">Recent Transactions</h2>
        <table className="w-full">
          <thead className="bg-gray-700">
            <tr>
              <th className="px-4 py-3 text-left text-xs text-gray-300 uppercase">Invoice</th>
              <th className="px-4 py-3 text-left text-xs text-gray-300 uppercase">Company</th>
              <th className="px-4 py-3 text-left text-xs text-gray-300 uppercase">Amount</th>
              <th className="px-4 py-3 text-left text-xs text-gray-300 uppercase">Status</th>
              <th className="px-4 py-3 text-left text-xs text-gray-300 uppercase">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {summary.recentTransactions?.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-gray-400">
                  No transactions found
                </td>
              </tr>
            ) : (
              summary.recentTransactions?.map((transaction: any) => (
                <tr key={transaction.id} className="hover:bg-gray-700">
                  <td className="px-4 py-3 text-gray-300">{transaction.invoiceNumber}</td>
                  <td className="px-4 py-3 text-white">{transaction.companyName || '-'}</td>
                  <td className="px-4 py-3 text-white font-medium">${transaction.amount}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      transaction.status === 'paid'
                        ? 'bg-green-900 text-green-300'
                        : transaction.status === 'failed'
                        ? 'bg-red-900 text-red-300'
                        : 'bg-yellow-900 text-yellow-300'
                    }`}>
                      {transaction.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-300">
                    {new Date(transaction.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Revenue;