import { useState, useEffect } from 'react';
import { Activity, TrendingUp, TrendingDown, AlertCircle, CheckCircle, Clock, RefreshCw, BarChart3 } from 'lucide-react';

export default function ApiMonitorPage() {
  const [metrics, setMetrics] = useState({
    totalRequests: 28450,
    failedRequests: 342,
    avgResponseTime: 245,
    errorRate: 1.2,
    successRate: 98.8,
    endpoints: [
      { path: '/api/auth/login', method: 'POST', requests: 8450, avgTime: 156, errorRate: 0.5, status: 'healthy' },
      { path: '/api/users', method: 'GET', requests: 12450, avgTime: 89, errorRate: 0.3, status: 'healthy' },
      { path: '/api/subscriptions', method: 'GET', requests: 3450, avgTime: 234, errorRate: 2.1, status: 'degraded' },
      { path: '/api/ai/analyze', method: 'POST', requests: 2100, avgTime: 1234, errorRate: 3.2, status: 'warning' },
      { path: '/api/dashboard/stats', method: 'GET', requests: 5600, avgTime: 67, errorRate: 0.1, status: 'healthy' },
    ]
  });

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'healthy': return 'text-green-400';
      case 'degraded': return 'text-yellow-400';
      case 'warning': return 'text-orange-400';
      default: return 'text-slate-400';
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">API Monitor</h1>
          <p className="text-sm text-slate-400">Monitor API performance, latency, and error rates</p>
        </div>
        <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition">
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-400">Total Requests</span>
            <Activity className="w-4 h-4 text-blue-400" />
          </div>
          <p className="text-2xl font-bold text-white">{metrics.totalRequests.toLocaleString()}</p>
          <span className="text-xs text-green-400">+12.5% vs last period</span>
        </div>

        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-400">Success Rate</span>
            <CheckCircle className="w-4 h-4 text-green-400" />
          </div>
          <p className="text-2xl font-bold text-green-400">{metrics.successRate}%</p>
          <span className="text-xs text-green-400">↑ 0.5%</span>
        </div>

        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-400">Avg Response Time</span>
            <Clock className="w-4 h-4 text-yellow-400" />
          </div>
          <p className="text-2xl font-bold text-white">{metrics.avgResponseTime}ms</p>
          <span className="text-xs text-red-400">↑ 23ms</span>
        </div>

        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-400">Error Rate</span>
            <AlertCircle className="w-4 h-4 text-red-400" />
          </div>
          <p className="text-2xl font-bold text-red-400">{metrics.errorRate}%</p>
          <span className="text-xs text-red-400">↑ 0.3%</span>
        </div>
      </div>

      {/* Endpoints Table */}
      <div className="bg-slate-800/40 rounded-xl border border-slate-700 overflow-hidden">
        <div className="p-5 border-b border-slate-700">
          <h3 className="text-lg font-semibold text-white">API Endpoints</h3>
          <p className="text-sm text-slate-400">Performance metrics by endpoint</p>
        </div>
        <table className="w-full">
          <thead className="bg-slate-800/80 border-b border-slate-700">
            <tr>
              <th className="text-left p-4 text-sm text-slate-400">Endpoint</th>
              <th className="text-left p-4 text-sm text-slate-400">Method</th>
              <th className="text-left p-4 text-sm text-slate-400">Requests</th>
              <th className="text-left p-4 text-sm text-slate-400">Avg Time</th>
              <th className="text-left p-4 text-sm text-slate-400">Error Rate</th>
              <th className="text-left p-4 text-sm text-slate-400">Status</th>
            </tr>
          </thead>
          <tbody>
            {metrics.endpoints.map((endpoint, idx) => (
              <tr key={idx} className="border-b border-slate-700/50 hover:bg-slate-800/30 transition">
                <td className="p-4 font-mono text-sm text-slate-300">{endpoint.path}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    endpoint.method === 'GET' ? 'bg-green-500/20 text-green-400' :
                    endpoint.method === 'POST' ? 'bg-blue-500/20 text-blue-400' : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {endpoint.method}
                  </span>
                </td>
                <td className="p-4 text-slate-300">{endpoint.requests.toLocaleString()}</td>
                <td className="p-4 text-slate-300">{endpoint.avgTime}ms</td>
                <td className="p-4 text-red-400">{endpoint.errorRate}%</td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${endpoint.status === 'healthy' ? 'bg-green-400' : endpoint.status === 'degraded' ? 'bg-yellow-400' : 'bg-orange-400'}`}></div>
                    <span className={getStatusColor(endpoint.status)}>{endpoint.status}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}