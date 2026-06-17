import { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle, Clock, Flag, Shield, Eye, Check, X } from 'lucide-react';

export default function Findings() {
  const [findings, setFindings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // Mock data - replace with API call
    setFindings([
      { id: 1, title: 'Unusual login pattern detected', severity: 'high', status: 'open', module: 'Security', description: 'Multiple failed login attempts from unusual IP', assignedTo: 'Security Team', createdAt: new Date().toISOString() },
      { id: 2, title: 'API rate limit exceeded', severity: 'medium', status: 'in_progress', module: 'API', description: 'API rate limit exceeded 3 times in last hour', assignedTo: 'API Team', createdAt: new Date().toISOString() },
      { id: 3, title: 'Database connection timeout', severity: 'critical', status: 'open', module: 'Database', description: 'Connection pool exhausted', assignedTo: 'DB Team', createdAt: new Date().toISOString() },
      { id: 4, title: 'Security vulnerability detected', severity: 'high', status: 'resolved', module: 'Security', description: 'CVE-2024-1234 in dependency', assignedTo: 'Security Team', createdAt: new Date().toISOString() },
      { id: 5, title: 'Data inconsistency in reports', severity: 'low', status: 'closed', module: 'Reports', description: 'Report data mismatch', assignedTo: 'Data Team', createdAt: new Date().toISOString() },
    ]);
    setLoading(false);
  }, []);

  const getSeverityColor = (severity: string) => {
    switch(severity) {
      case 'critical': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'high': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'low': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default: return 'bg-slate-500/20 text-slate-400';
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'open': return 'bg-red-500/20 text-red-400';
      case 'in_progress': return 'bg-yellow-500/20 text-yellow-400';
      case 'resolved': return 'bg-green-500/20 text-green-400';
      case 'closed': return 'bg-slate-500/20 text-slate-400';
      default: return 'bg-slate-500/20 text-slate-400';
    }
  };

  const filteredFindings = findings.filter(f => filter === 'all' || f.status === filter);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Findings</h1>
          <p className="text-sm text-slate-400">Security findings, audit issues, and compliance violations</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <p className="text-sm text-slate-400">Total Findings</p>
          <p className="text-2xl font-bold text-white">{findings.length}</p>
        </div>
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <p className="text-sm text-slate-400">Critical/High</p>
          <p className="text-2xl font-bold text-orange-400">{findings.filter(f => f.severity === 'critical' || f.severity === 'high').length}</p>
        </div>
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <p className="text-sm text-slate-400">Open Issues</p>
          <p className="text-2xl font-bold text-red-400">{findings.filter(f => f.status === 'open').length}</p>
        </div>
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <p className="text-sm text-slate-400">Resolved</p>
          <p className="text-2xl font-bold text-green-400">{findings.filter(f => f.status === 'resolved' || f.status === 'closed').length}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6">
        {['all', 'open', 'in_progress', 'resolved', 'closed'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              filter === status ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Findings Cards */}
      <div className="grid grid-cols-1 gap-4">
        {loading ? (
          <div className="text-center p-8 text-slate-400">Loading...</div>
        ) : filteredFindings.length === 0 ? (
          <div className="text-center p-8 text-slate-400">No findings found</div>
        ) : (
          filteredFindings.map((finding) => (
            <div key={finding.id} className={`bg-slate-800/40 rounded-xl border ${getSeverityColor(finding.severity)} p-5 hover:bg-slate-800/60 transition`}>
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5" />
                  <div>
                    <h3 className="text-white font-semibold">{finding.title}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${getSeverityColor(finding.severity)}`}>
                        {finding.severity.toUpperCase()}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${getStatusColor(finding.status)}`}>
                        {finding.status}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-1.5 text-slate-400 hover:text-blue-400 rounded-lg hover:bg-slate-700 transition">
                    <Eye className="w-4 h-4" />
                  </button>
                  {finding.status === 'open' && (
                    <button className="p-1.5 text-slate-400 hover:text-green-400 rounded-lg hover:bg-slate-700 transition">
                      <Check className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
              <p className="text-sm text-slate-400 mb-3">{finding.description}</p>
              <div className="flex justify-between items-center text-xs text-slate-500">
                <span>Module: {finding.module}</span>
                <span>Assigned to: {finding.assignedTo}</span>
                <span>Created: {new Date(finding.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}