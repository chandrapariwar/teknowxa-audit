// src/pages/AIControlCenter.tsx
import { useState } from 'react';
import { useApi } from '../hooks/useApi';
import Pagination from '../components/common/Pagination';

export default function AIControlCenter() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedLog, setSelectedLog] = useState<any>(null);
  const [filter, setFilter] = useState('all');

  const { data: logs, loading, execute: refreshLogs } = useApi(
    () => fetch(`/api/ai/logs?page=${currentPage}&filter=${filter}`).then(res => res.json())
  );

  const { data: analytics, execute: refreshAnalytics } = useApi(
    () => fetch('/api/ai/analytics').then(res => res.json())
  );

  const handleRetry = async (logId: number) => {
    await fetch(`/api/ai/retry/${logId}`, { method: 'POST' });
    refreshLogs();
    refreshAnalytics();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">AI Control Center</h1>

      {/* Analytics Summary */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-gray-500">Total AI Requests</p>
          <p className="text-2xl font-bold">{analytics?.totalRequests || 0}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-gray-500">Success Rate</p>
          <p className="text-2xl font-bold text-green-600">{analytics?.successRate || 0}%</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-gray-500">Avg Response Time</p>
          <p className="text-2xl font-bold">{analytics?.avgResponseTime || 0}ms</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-gray-500">Cost Today</p>
          <p className="text-2xl font-bold">${analytics?.costToday || 0}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex space-x-2 mb-4">
        {['all', 'success', 'error', 'pending'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded ${filter === f ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
          >
            {f.toUpperCase()}
          </button>
        ))}
      </div>

      {/* AI Logs Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-left">Timestamp</th>
              <th className="p-3 text-left">Request Type</th>
              <th className="p-3 text-left">Input</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Response Time</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} className="p-3 text-center">Loading...</td></tr>
            ) : (
              logs?.data?.map((log: any) => (
                <tr key={log.id} className="border-t hover:bg-gray-50">
                  <td className="p-3 text-sm">{new Date(log.timestamp).toLocaleString()}</td>
                  <td className="p-3">
                    <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs">
                      {log.type}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="max-w-xs truncate">{log.input}</div>
                  </td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded text-xs ${
                      log.status === 'success' ? 'bg-green-100 text-green-800' :
                      log.status === 'error' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {log.status}
                    </span>
                  </td>
                  <td className="p-3">{log.responseTime}ms</td>
                  <td className="p-3">
                    <button onClick={() => setSelectedLog(log)} className="text-blue-500 mr-2">View</button>
                    {log.status === 'error' && (
                      <button onClick={() => handleRetry(log.id)} className="text-green-500">Retry</button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Pagination 
        currentPage={currentPage}
        totalPages={logs?.totalPages || 1}
        onPageChange={setCurrentPage}
      />

      {/* Log Details Modal */}
      {selectedLog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-96 overflow-auto">
            <div className="flex justify-between mb-4">
              <h2 className="text-xl font-bold">AI Request Details</h2>
              <button onClick={() => setSelectedLog(null)} className="text-gray-500">✕</button>
            </div>
            <div className="space-y-3">
              <p><strong>Request ID:</strong> {selectedLog.id}</p>
              <p><strong>Timestamp:</strong> {new Date(selectedLog.timestamp).toLocaleString()}</p>
              <p><strong>Request Type:</strong> {selectedLog.type}</p>
              <div>
                <strong>Input:</strong>
                <pre className="mt-1 p-2 bg-gray-100 rounded text-sm">{JSON.stringify(selectedLog.input, null, 2)}</pre>
              </div>
              <div>
                <strong>Output:</strong>
                <pre className="mt-1 p-2 bg-gray-100 rounded text-sm">{JSON.stringify(selectedLog.output, null, 2)}</pre>
              </div>
              <p><strong>Status:</strong> {selectedLog.status}</p>
              <p><strong>Response Time:</strong> {selectedLog.responseTime}ms</p>
              {selectedLog.error && (
                <div>
                  <strong>Error:</strong>
                  <pre className="mt-1 p-2 bg-red-50 text-red-800 rounded">{selectedLog.error}</pre>
                </div>
              )}
              <p><strong>Model:</strong> {selectedLog.model}</p>
              <p><strong>Cost:</strong> ${selectedLog.cost}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}