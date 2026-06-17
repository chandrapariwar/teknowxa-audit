import { useState, useEffect } from 'react';
import { Activity, Server, Database, Cpu, HardDrive, Wifi, AlertTriangle, CheckCircle, Clock, RefreshCw } from 'lucide-react';

export default function SystemMonitoring() {
  const [metrics, setMetrics] = useState({
    cpu: 45,
    memory: 62,
    disk: 38,
    network: 28,
    uptime: '14d 8h 32m',
    services: [
      { name: 'API Gateway', status: 'healthy', responseTime: '45ms', uptime: '99.99%' },
      { name: 'Database', status: 'healthy', responseTime: '12ms', uptime: '99.95%' },
      { name: 'Redis Cache', status: 'healthy', responseTime: '2ms', uptime: '99.98%' },
      { name: 'Queue Service', status: 'degraded', responseTime: '128ms', uptime: '98.50%' },
      { name: 'AI Service', status: 'healthy', responseTime: '234ms', uptime: '99.92%' },
      { name: 'Storage Service', status: 'healthy', responseTime: '67ms', uptime: '99.97%' },
    ]
  });

  const [loading, setLoading] = useState(false);

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'healthy': return 'text-green-400';
      case 'degraded': return 'text-yellow-400';
      case 'down': return 'text-red-400';
      default: return 'text-slate-400';
    }
  };

  const getStatusBg = (status: string) => {
    switch(status) {
      case 'healthy': return 'bg-green-500/20 text-green-400';
      case 'degraded': return 'bg-yellow-500/20 text-yellow-400';
      case 'down': return 'bg-red-500/20 text-red-400';
      default: return 'bg-slate-500/20 text-slate-400';
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">System Monitoring</h1>
          <p className="text-sm text-slate-400">Real-time system health and performance metrics</p>
        </div>
        <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition">
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>

      {/* System Health Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-400">CPU Usage</span>
            <Cpu className="w-4 h-4 text-blue-400" />
          </div>
          <p className="text-2xl font-bold text-white">{metrics.cpu}%</p>
          <div className="mt-2 h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 rounded-full" style={{ width: `${metrics.cpu}%` }}></div>
          </div>
        </div>

        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-400">Memory Usage</span>
            <Database className="w-4 h-4 text-green-400" />
          </div>
          <p className="text-2xl font-bold text-white">{metrics.memory}%</p>
          <div className="mt-2 h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-green-500 rounded-full" style={{ width: `${metrics.memory}%` }}></div>
          </div>
        </div>

        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-400">Disk Usage</span>
            <HardDrive className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-2xl font-bold text-white">{metrics.disk}%</p>
          <div className="mt-2 h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-purple-500 rounded-full" style={{ width: `${metrics.disk}%` }}></div>
          </div>
        </div>

        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-400">Network I/O</span>
            <Wifi className="w-4 h-4 text-yellow-400" />
          </div>
          <p className="text-2xl font-bold text-white">{metrics.network} MB/s</p>
          <div className="mt-2 h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-yellow-500 rounded-full" style={{ width: `${(metrics.network / 100) * 100}%` }}></div>
          </div>
        </div>

        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-400">Uptime</span>
            <Clock className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="text-xl font-bold text-white">{metrics.uptime}</p>
          <p className="text-xs text-green-400 mt-1">System stable</p>
        </div>
      </div>

      {/* Services Status */}
      <div className="bg-slate-800/40 rounded-xl border border-slate-700">
        <div className="p-5 border-b border-slate-700">
          <h3 className="text-lg font-semibold text-white">Service Status</h3>
          <p className="text-sm text-slate-400">Real-time status of all system services</p>
        </div>
        <div className="divide-y divide-slate-700">
          {metrics.services.map((service, idx) => (
            <div key={idx} className="p-5 flex items-center justify-between hover:bg-slate-800/30 transition">
              <div className="flex items-center gap-3">
                <Server className="w-5 h-5 text-slate-400" />
                <div>
                  <p className="text-white font-medium">{service.name}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-slate-500">Response: {service.responseTime}</span>
                    <span className="text-xs text-slate-500">Uptime: {service.uptime}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${service.status === 'healthy' ? 'bg-green-400 animate-pulse' : service.status === 'degraded' ? 'bg-yellow-400 animate-pulse' : 'bg-red-400'}`}></div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBg(service.status)}`}>
                  {service.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}