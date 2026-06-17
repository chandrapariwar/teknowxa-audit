import { useState, useEffect } from 'react';
import { Shield, AlertTriangle, Activity, CheckCircle } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../contexts/ToastContext';
import LoadingSpinner from '../components/LoadingSpinner';

interface SecurityEvent {
  id: string;
  eventType: string;
  username: string;
  ipAddress: string;
  description: string;
  severity: string;
  resolved: boolean;
  createdAt: string;
}

export default function SecurityDashboard() {
  const [events, setEvents] = useState<SecurityEvent[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const { showToast } = useToast();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // ✅ FIXED: Added /api/v1 prefix to all endpoints
      const [eventsRes, statsRes] = await Promise.all([
        api.get('/api/v1/security/events'),
        api.get('/api/v1/security/dashboard/stats')
      ]);
      setEvents(eventsRes.data);
      setStats(statsRes.data);
    } catch (error) {
      console.error('Error fetching security data:', error);
      showToast('Failed to fetch security data', 'error');
      // Fallback to mock data if API fails
      setEvents([
        { id: '1', eventType: 'FAILED_LOGIN', username: 'john.doe', ipAddress: '192.168.1.100', description: 'Failed login attempt', severity: 'MEDIUM', resolved: false, createdAt: new Date().toISOString() },
        { id: '2', eventType: 'SUCCESS_LOGIN', username: 'admin', ipAddress: '10.0.0.1', description: 'Successful login', severity: 'LOW', resolved: true, createdAt: new Date().toISOString() }
      ]);
      setStats({ totalEvents: 2, criticalUnresolved: 0 });
    } finally {
      setLoading(false);
    }
  };

  const resolveEvent = async (id: string) => {
    try {
      // ✅ FIXED: Added /api/v1 prefix
      await api.post(`/api/v1/security/events/${id}/resolve?resolvedBy=Admin`);
      showToast('Event resolved successfully', 'success');
      fetchData();
    } catch (error) {
      showToast('Failed to resolve event', 'error');
    }
  };

  const getSeverityColor = (severity: string) => {
    switch(severity) {
      case 'CRITICAL': return 'bg-red-500/20 text-red-400';
      case 'HIGH': return 'bg-orange-500/20 text-orange-400';
      case 'MEDIUM': return 'bg-yellow-500/20 text-yellow-400';
      default: return 'bg-blue-500/20 text-blue-400';
    }
  };

  const filteredEvents = filter === 'all' ? events : events.filter(e => e.severity === filter);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Security Dashboard</h1>
        <p className="text-sm text-slate-400">Monitor security events and threats</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-slate-400">Total Events</p>
              <p className="text-xl font-bold text-white">{stats?.totalEvents || events.length}</p>
            </div>
            <Shield className="w-5 h-5 text-blue-400" />
          </div>
        </div>
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-slate-400">Critical Unresolved</p>
              <p className="text-xl font-bold text-red-400">{stats?.criticalUnresolved || events.filter(e => e.severity === 'CRITICAL' && !e.resolved).length}</p>
            </div>
            <AlertTriangle className="w-5 h-5 text-red-400" />
          </div>
        </div>
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-slate-400">Threat Score</p>
              <p className="text-xl font-bold text-yellow-400">87</p>
            </div>
            <Activity className="w-5 h-5 text-yellow-400" />
          </div>
        </div>
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-slate-400">Resolved</p>
              <p className="text-xl font-bold text-green-400">{events.filter(e => e.resolved).length}</p>
            </div>
            <CheckCircle className="w-5 h-5 text-green-400" />
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        {['all', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map((sev) => (
          <button
            key={sev}
            onClick={() => setFilter(sev)}
            className={`px-4 py-1.5 rounded-lg text-sm transition ${filter === sev ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
          >
            {sev === 'all' ? 'All' : sev}
          </button>
        ))}
      </div>

      <div className="bg-slate-800/40 rounded-xl border border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-800/80 border-b border-slate-700">
              <tr>
                <th className="text-left p-4 text-sm text-slate-400">Timestamp</th>
                <th className="text-left p-4 text-sm text-slate-400">Event Type</th>
                <th className="text-left p-4 text-sm text-slate-400">User</th>
                <th className="text-left p-4 text-sm text-slate-400">IP Address</th>
                <th className="text-left p-4 text-sm text-slate-400">Description</th>
                <th className="text-left p-4 text-sm text-slate-400">Severity</th>
                <th className="text-left p-4 text-sm text-slate-400">Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredEvents.map((event) => (
                <tr key={event.id} className="border-b border-slate-700/50 hover:bg-slate-800/30">
                  <td className="p-4 text-sm text-slate-300 whitespace-nowrap">
                    {new Date(event.createdAt).toLocaleString()}
                  </td>
                  <td className="p-4 text-sm text-slate-300">{event.eventType}</td>
                  <td className="p-4 text-sm text-slate-300">{event.username || 'SYSTEM'}</td>
                  <td className="p-4 text-sm font-mono text-slate-300">{event.ipAddress}</td>
                  <td className="p-4 text-sm text-slate-300 max-w-md truncate">{event.description}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${getSeverityColor(event.severity)}`}>
                      {event.severity}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${event.resolved ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                      {event.resolved ? 'Resolved' : 'Open'}
                    </span>
                  </td>
                  <td className="p-4">
                    {!event.resolved && (
                      <button
                        onClick={() => resolveEvent(event.id)}
                        className="p-1 text-slate-400 hover:text-green-400 transition"
                        title="Resolve event"
                      >
                        <CheckCircle className="w-4 h-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredEvents.length === 0 && (
        <div className="text-center py-12 bg-slate-800/40 rounded-xl border border-slate-700">
          <Shield className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400">No security events found</p>
        </div>
      )}
    </div>
  );
}