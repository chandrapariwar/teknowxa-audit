import { useState, useEffect } from 'react';
import { FileText, Search, Filter, Download, Calendar, User, Activity } from 'lucide-react';

export default function AuditLogs() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterModule, setFilterModule] = useState('all');

  useEffect(() => {
    // Mock data - replace with API call
    const mockLogs = [
      { id: 1, user: 'admin@teknowxa.com', action: 'LOGIN', module: 'Auth', details: 'User logged in successfully', ip: '192.168.1.1', status: 'success', timestamp: new Date().toISOString() },
      { id: 2, user: 'john@acme.com', action: 'CREATE', module: 'Companies', details: 'Created new company "Acme Corp"', ip: '192.168.1.2', status: 'success', timestamp: new Date().toISOString() },
      { id: 3, user: 'sarah@globex.com', action: 'UPDATE', module: 'Users', details: 'Updated user permissions for jane@acme.com', ip: '192.168.1.3', status: 'success', timestamp: new Date().toISOString() },
      { id: 4, user: 'api-gateway', action: 'API_CALL', module: 'API', details: 'POST /api/users - 200 OK', ip: '10.0.0.1', status: 'success', timestamp: new Date().toISOString() },
      { id: 5, user: 'system', action: 'DELETE', module: 'Subscriptions', details: 'Expired subscription cleaned up', ip: '127.0.0.1', status: 'warning', timestamp: new Date().toISOString() },
      { id: 6, user: 'mike@tech.com', action: 'LOGIN_FAILED', module: 'Auth', details: 'Failed login attempt', ip: '203.0.113.5', status: 'error', timestamp: new Date().toISOString() },
    ];
    setLogs(mockLogs);
    setLoading(false);
  }, []);

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          log.details.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesModule = filterModule === 'all' || log.module === filterModule;
    return matchesSearch && matchesModule;
  });

  const modules = ['all', ...new Set(logs.map(l => l.module))];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Audit Logs</h1>
          <p className="text-sm text-slate-400">Track and monitor all system activities</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition">
          <Download className="w-4 h-4" /> Export
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search logs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={filterModule}
            onChange={(e) => setFilterModule(e.target.value)}
            className="px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
          >
            {modules.map(module => (
              <option key={module} value={module}>{module === 'all' ? 'All Modules' : module}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-3">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-blue-400" />
            <span className="text-xs text-slate-400">Total Events</span>
          </div>
          <p className="text-xl font-bold text-white">{logs.length}</p>
        </div>
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-3">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-green-400" />
            <span className="text-xs text-slate-400">Unique Users</span>
          </div>
          <p className="text-xl font-bold text-white">{new Set(logs.map(l => l.user)).size}</p>
        </div>
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-3">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-purple-400" />
            <span className="text-xs text-slate-400">Modules</span>
          </div>
          <p className="text-xl font-bold text-white">{modules.length - 1}</p>
        </div>
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-yellow-400" />
            <span className="text-xs text-slate-400">Last 24h</span>
          </div>
          <p className="text-xl font-bold text-white">{logs.filter(l => new Date(l.timestamp) > new Date(Date.now() - 24*60*60*1000)).length}</p>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-slate-800/40 rounded-xl border border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-800/80 border-b border-slate-700">
              <tr>
                <th className="text-left p-4 text-sm font-medium text-slate-400">Timestamp</th>
                <th className="text-left p-4 text-sm font-medium text-slate-400">User</th>
                <th className="text-left p-4 text-sm font-medium text-slate-400">Action</th>
                <th className="text-left p-4 text-sm font-medium text-slate-400">Module</th>
                <th className="text-left p-4 text-sm font-medium text-slate-400">Details</th>
                <th className="text-left p-4 text-sm font-medium text-slate-400">IP Address</th>
                <th className="text-left p-4 text-sm font-medium text-slate-400">Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} className="text-center p-8 text-slate-400">Loading...</td></tr>
              ) : filteredLogs.length === 0 ? (
                <tr><td colSpan={7} className="text-center p-8 text-slate-400">No logs found</td></tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="border-b border-slate-700/50 hover:bg-slate-800/30 transition">
                    <td className="p-4 text-sm text-slate-300 whitespace-nowrap">
                      {new Date(log.timestamp).toLocaleString()}
                    </td>
                    <td className="p-4 text-sm text-slate-300">{log.user}</td>
                    <td className="p-4">
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-400">
                        {log.action}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-slate-300">{log.module}</td>
                    <td className="p-4 text-sm text-slate-300 max-w-md truncate">{log.details}</td>
                    <td className="p-4 text-sm text-slate-300 font-mono">{log.ip}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        log.status === 'success' ? 'bg-green-500/20 text-green-400' :
                        log.status === 'error' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}