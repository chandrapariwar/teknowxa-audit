import { useState } from 'react';
import {
  Activity, AlertTriangle, Shield, FileText,
  TrendingUp, Users, Server, Zap, Download, Plus, X
} from 'lucide-react';
import { useToast } from '../contexts/ToastContext';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { showToast } = useToast();
  const navigate = useNavigate();

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [auditForm, setAuditForm] = useState({
    title: '',
    description: '',
    severity: 'MEDIUM',
    assignedTo: '',
    dueDate: ''
  });

  const stats = {
    totalAuditLogs: 12453,
    openFindings: 23,
    criticalFindings: 5,
    apiSuccessRate: 98.8,
    totalUsers: 156,
    activeSessions: 42,
    avgResponseTime: 234,
    uptime: 99.99
  };

  const recentActivities = [
    { id: 1, user: 'admin@teknowxa.com', action: 'User Login', module: 'Auth', timestamp: '2 minutes ago' },
    { id: 2, user: 'john.doe', action: 'Medical Report Upload', module: 'Medical', timestamp: '15 minutes ago' },
    { id: 3, user: 'jane.smith', action: 'Finding Resolved', module: 'Findings', timestamp: '1 hour ago' },
  ];

  const topFindings = [
    { id: 1, title: 'Unusual login pattern detected', severity: 'high', module: 'Security' },
    { id: 2, title: 'API rate limit exceeded', severity: 'medium', module: 'API' },
    { id: 3, title: 'Database connection timeout', severity: 'critical', module: 'Database' },
  ];

  const getSeverityColor = (severity: string) => {
    switch(severity) {
      case 'critical': return 'bg-red-500/20 text-red-400';
      case 'high': return 'bg-orange-500/20 text-orange-400';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400';
      default: return 'bg-blue-500/20 text-blue-400';
    }
  };

  // Download Report Handler
  const handleDownloadReport = async () => {
    try {
      showToast('Preparing report...', 'info');
      const headers = ['ID', 'User', 'Action', 'Module', 'Timestamp'];
      const rows = recentActivities.map(activity => [
        activity.id, activity.user, activity.action, activity.module, activity.timestamp
      ]);
      const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `audit_report_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      showToast('Report downloaded successfully!', 'success');
    } catch (error) {
      showToast('Failed to download report', 'error');
    }
  };

  // ✅ New Audit Handler - Opens Modal
  const handleNewAudit = () => {
    setShowModal(true);
  };

  // Create Audit Handler
  const handleCreateAudit = () => {
    console.log('New Audit:', auditForm);
    showToast('Audit created successfully!', 'success');
    setShowModal(false);
    setAuditForm({ title: '', description: '', severity: 'MEDIUM', assignedTo: '', dueDate: '' });
  };

  const handleViewAllActivity = () => navigate('/audit-logs');
  const handleViewAllFindings = () => navigate('/findings');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-sm text-slate-400 mt-1">Welcome back! Here's what's happening with your audit platform.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={handleDownloadReport} className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm">
            <Download className="w-4 h-4" /> Download Report
          </button>
          <button onClick={handleNewAudit} className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm">
            <Plus className="w-4 h-4" /> New Audit
          </button>
        </div>
      </div>

      {/* System Status */}
      <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-green-500 text-sm">All Systems Operational</span>
          <span className="text-slate-400 text-sm">Uptime: {stats.uptime}% over last 30 days</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <div className="flex justify-between">
            <div><p className="text-sm text-slate-400">Total Audit Logs</p><p className="text-2xl font-bold text-white">{stats.totalAuditLogs.toLocaleString()}</p></div>
            <FileText className="w-5 h-5 text-blue-400" />
          </div>
        </div>
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <div className="flex justify-between">
            <div><p className="text-sm text-slate-400">Open Findings</p><p className="text-2xl font-bold text-yellow-500">{stats.openFindings}</p></div>
            <AlertTriangle className="w-5 h-5 text-yellow-400" />
          </div>
        </div>
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <div className="flex justify-between">
            <div><p className="text-sm text-slate-400">Critical Issues</p><p className="text-2xl font-bold text-red-500">{stats.criticalFindings}</p></div>
            <Shield className="w-5 h-5 text-red-400" />
          </div>
        </div>
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <div className="flex justify-between">
            <div><p className="text-sm text-slate-400">API Success Rate</p><p className="text-2xl font-bold text-green-400">{stats.apiSuccessRate}%</p></div>
            <Activity className="w-5 h-5 text-green-400" />
          </div>
        </div>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-3">
          <div className="flex items-center gap-2"><Users className="w-4 h-4 text-purple-400" /><span className="text-xs text-slate-400">Total Users</span><span className="text-lg font-bold text-white ml-auto">{stats.totalUsers}</span></div>
        </div>
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-3">
          <div className="flex items-center gap-2"><Zap className="w-4 h-4 text-yellow-400" /><span className="text-xs text-slate-400">Active Sessions</span><span className="text-lg font-bold text-white ml-auto">{stats.activeSessions}</span></div>
        </div>
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-3">
          <div className="flex items-center gap-2"><Server className="w-4 h-4 text-cyan-400" /><span className="text-xs text-slate-400">Avg Response</span><span className="text-lg font-bold text-white ml-auto">{stats.avgResponseTime}ms</span></div>
        </div>
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-3">
          <div className="flex items-center gap-2"><TrendingUp className="w-4 h-4 text-green-400" /><span className="text-xs text-slate-400">Growth</span><span className="text-lg font-bold text-green-400 ml-auto">+23%</span></div>
        </div>
      </div>

      {/* Recent Activity & Top Findings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <h3 className="text-white font-semibold mb-3">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivities.map(activity => (
              <div key={activity.id} className="flex justify-between items-center">
                <div><p className="text-white text-sm">{activity.action}</p><p className="text-xs text-slate-500">{activity.user} • {activity.module}</p></div>
                <span className="text-xs text-slate-500">{activity.timestamp}</span>
              </div>
            ))}
          </div>
          <button onClick={handleViewAllActivity} className="mt-3 text-sm text-blue-400 hover:text-blue-300">View All Activity →</button>
        </div>

        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <h3 className="text-white font-semibold mb-3">Top Findings</h3>
          <div className="space-y-2">
            {topFindings.map(finding => (
              <div key={finding.id} className="flex justify-between items-center">
                <span className="text-white text-sm">{finding.title}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${getSeverityColor(finding.severity)}`}>{finding.severity}</span>
              </div>
            ))}
          </div>
          <button onClick={handleViewAllFindings} className="mt-3 text-sm text-blue-400 hover:text-blue-300">View All Findings →</button>
        </div>
      </div>

      {/* System Health */}
      <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
        <h3 className="text-white font-semibold mb-3">System Health Monitor</h3>
        <div className="space-y-2">
          {[
            { name: 'API Gateway', status: 'operational', latency: '45ms', uptime: '99.99%' },
            { name: 'Database', status: 'operational', latency: '12ms', uptime: '99.95%' },
            { name: 'Redis Cache', status: 'operational', latency: '2ms', uptime: '99.98%' },
          ].map(service => (
            <div key={service.name} className="flex justify-between items-center py-2 border-b border-slate-700/50">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${service.status === 'operational' ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                <span className="text-white text-sm">{service.name}</span>
              </div>
              <div className="flex gap-4"><span className="text-xs text-slate-400">Latency: {service.latency}</span><span className="text-xs text-green-400">Uptime: {service.uptime}</span></div>
            </div>
          ))}
        </div>
      </div>

      {/* ✅ NEW AUDIT MODAL - YEH ADD KIYA HAI */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50" onClick={() => setShowModal(false)}>
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 max-w-lg w-full mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-white">Create New Audit</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>

            <div className="space-y-4">
              <input type="text" placeholder="Audit Title" value={auditForm.title} onChange={(e) => setAuditForm({...auditForm, title: e.target.value})} className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white" />
              <textarea placeholder="Description" rows={3} value={auditForm.description} onChange={(e) => setAuditForm({...auditForm, description: e.target.value})} className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white"></textarea>

              <div className="flex gap-3">
                <select value={auditForm.severity} onChange={(e) => setAuditForm({...auditForm, severity: e.target.value})} className="flex-1 px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white">
                  <option value="LOW">Low</option><option value="MEDIUM">Medium</option><option value="HIGH">High</option><option value="CRITICAL">Critical</option>
                </select>
                <input type="date" value={auditForm.dueDate} onChange={(e) => setAuditForm({...auditForm, dueDate: e.target.value})} className="flex-1 px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white" />
              </div>

              <input type="text" placeholder="Assigned To" value={auditForm.assignedTo} onChange={(e) => setAuditForm({...auditForm, assignedTo: e.target.value})} className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white" />
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg">Cancel</button>
              <button onClick={handleCreateAudit} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">Create Audit</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}



// import { useState, useEffect } from 'react';
// import {
//   Activity, AlertTriangle, Shield, CheckCircle, Clock, FileText,
//   TrendingUp, Users, Server, Zap, Download, Plus
// } from 'lucide-react';
// import axios from 'axios';
// import { useToast } from '../contexts/ToastContext';
// import { useNavigate } from 'react-router-dom';
//
// export default function Dashboard() {
//   const [loading, setLoading] = useState(false);
//   const { showToast } = useToast();
//   const navigate = useNavigate();
//
//   const stats = {
//     totalAuditLogs: 12453,
//     openFindings: 23,
//     criticalFindings: 5,
//     apiSuccessRate: 98.8,
//     totalUsers: 156,
//     activeSessions: 42,
//     avgResponseTime: 234,
//     uptime: 99.99
//   };
//
//   const recentActivities = [
//     { id: 1, user: 'admin@teknowxa.com', action: 'User Login', module: 'Auth', timestamp: '2 minutes ago', status: 'success' },
//     { id: 2, user: 'john.doe', action: 'Medical Report Upload', module: 'Medical', timestamp: '15 minutes ago', status: 'success' },
//     { id: 3, user: 'jane.smith', action: 'Finding Resolved', module: 'Findings', timestamp: '1 hour ago', status: 'success' },
//     { id: 4, user: 'system', action: 'Rule Executed', module: 'Rules Engine', timestamp: '2 hours ago', status: 'info' },
//     { id: 5, user: 'mike.wilson', action: 'API Key Generated', module: 'API', timestamp: '3 hours ago', status: 'warning' },
//   ];
//
//   const topFindings = [
//     { id: 1, title: 'Unusual login pattern detected', severity: 'high', module: 'Security', status: 'open' },
//     { id: 2, title: 'API rate limit exceeded', severity: 'medium', module: 'API', status: 'in_progress' },
//     { id: 3, title: 'Database connection timeout', severity: 'critical', module: 'Database', status: 'open' },
//   ];
//
//   const getSeverityColor = (severity: string) => {
//     switch(severity) {
//       case 'critical': return 'bg-red-500/20 text-red-400 border-red-500/30';
//       case 'high': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
//       case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
//       default: return 'bg-blue-500/20 text-blue-400';
//     }
//   };
//
//   // ✅ FIX 1: Download Report Handler
//   const handleDownloadReport = async () => {
//     try {
//       showToast('Preparing report...', 'info');
//
//       // Create CSV content
//       const headers = ['ID', 'User', 'Action', 'Module', 'Timestamp', 'Status'];
//       const rows = recentActivities.map(activity => [
//         activity.id,
//         activity.user,
//         activity.action,
//         activity.module,
//         activity.timestamp,
//         activity.status
//       ]);
//
//       const csvContent = [
//         headers.join(','),
//         ...rows.map(row => row.join(','))
//       ].join('\n');
//
//       const blob = new Blob([csvContent], { type: 'text/csv' });
//       const url = window.URL.createObjectURL(blob);
//       const link = document.createElement('a');
//       link.href = url;
//       link.setAttribute('download', `audit_report_${new Date().toISOString().split('T')[0]}.csv`);
//       document.body.appendChild(link);
//       link.click();
//       link.remove();
//       window.URL.revokeObjectURL(url);
//
//       showToast('Report downloaded successfully!', 'success');
//     } catch (error) {
//       showToast('Failed to download report', 'error');
//     }
//   };
//
// // ✅ FIX 2: New Audit Handler - YAHI CHANGE KARO
// const handleNewAudit = () => {
//   // Direct alert - ye immediately dikhega
//   alert('New Audit button clicked!\n\nCreate audit form will open here.');
//
//   // Toast notification bhi
//   showToast('Opening new audit form...', 'info');
//
//   // Baad mein navigation add karna
//   // navigate('/audits/create');
// };
//
//   // ✅ FIX 3: View All Activity Handler
//   const handleViewAllActivity = () => {
//     navigate('/audit-logs');
//     showToast('Loading audit logs...', 'info');
//   };
//
//   // ✅ FIX 4: View All Findings Handler
//   const handleViewAllFindings = () => {
//     navigate('/findings');
//     showToast('Loading findings...', 'info');
//   };
//
//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
//       </div>
//     );
//   }
//
//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <div>
//           <h1 className="text-2xl font-bold text-white">Dashboard</h1>
//           <p className="text-sm text-slate-400 mt-1">Welcome back! Here's what's happening with your audit platform.</p>
//         </div>
//         <div className="flex gap-2">
//           {/* ✅ FIXED: Download Report Button */}
//           <button
//             onClick={handleDownloadReport}
//             className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition text-sm"
//           >
//             <Download className="w-4 h-4" /> Download Report
//           </button>
//           {/* ✅ FIXED: New Audit Button */}
//           <button
//             onClick={handleNewAudit}
//             className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition text-sm"
//           >
//             <Plus className="w-4 h-4" /> New Audit
//           </button>
//         </div>
//       </div>
//
//       {/* System Status Banner */}
//       <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
//         <div className="flex items-center gap-3">
//           <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
//           <span className="text-green-500 text-sm font-medium">All Systems Operational</span>
//           <span className="text-slate-400 text-sm">Uptime: {stats.uptime}% over last 30 days</span>
//         </div>
//       </div>
//
//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//         <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4 hover:border-slate-600 transition">
//           <div className="flex justify-between items-start">
//             <div>
//               <p className="text-sm text-slate-400">Total Audit Logs</p>
//               <p className="text-2xl font-bold text-white">{stats.totalAuditLogs.toLocaleString()}</p>
//               <p className="text-xs text-green-400 mt-1">↑ 12% vs last month</p>
//             </div>
//             <FileText className="w-5 h-5 text-blue-400" />
//           </div>
//         </div>
//
//         <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4 hover:border-slate-600 transition">
//           <div className="flex justify-between items-start">
//             <div>
//               <p className="text-sm text-slate-400">Open Findings</p>
//               <p className="text-2xl font-bold text-yellow-500">{stats.openFindings}</p>
//               <p className="text-xs text-red-400 mt-1">↑ 3 new today</p>
//             </div>
//             <AlertTriangle className="w-5 h-5 text-yellow-400" />
//           </div>
//         </div>
//
//         <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4 hover:border-slate-600 transition">
//           <div className="flex justify-between items-start">
//             <div>
//               <p className="text-sm text-slate-400">Critical Issues</p>
//               <p className="text-2xl font-bold text-red-500">{stats.criticalFindings}</p>
//               <p className="text-xs text-orange-400 mt-1">Requires attention</p>
//             </div>
//             <Shield className="w-5 h-5 text-red-400" />
//           </div>
//         </div>
//
//         <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4 hover:border-slate-600 transition">
//           <div className="flex justify-between items-start">
//             <div>
//               <p className="text-sm text-slate-400">API Success Rate</p>
//               <p className="text-2xl font-bold text-green-400">{stats.apiSuccessRate}%</p>
//               <p className="text-xs text-green-400 mt-1">↑ 0.5% improvement</p>
//             </div>
//             <Activity className="w-5 h-5 text-green-400" />
//           </div>
//         </div>
//       </div>
//
//       {/* Second Row Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//         <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-3">
//           <div className="flex items-center gap-2">
//             <Users className="w-4 h-4 text-purple-400" />
//             <span className="text-xs text-slate-400">Total Users</span>
//             <span className="text-lg font-bold text-white ml-auto">{stats.totalUsers}</span>
//           </div>
//         </div>
//         <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-3">
//           <div className="flex items-center gap-2">
//             <Zap className="w-4 h-4 text-yellow-400" />
//             <span className="text-xs text-slate-400">Active Sessions</span>
//             <span className="text-lg font-bold text-white ml-auto">{stats.activeSessions}</span>
//           </div>
//         </div>
//         <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-3">
//           <div className="flex items-center gap-2">
//             <Server className="w-4 h-4 text-cyan-400" />
//             <span className="text-xs text-slate-400">Avg Response</span>
//             <span className="text-lg font-bold text-white ml-auto">{stats.avgResponseTime}ms</span>
//           </div>
//         </div>
//         <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-3">
//           <div className="flex items-center gap-2">
//             <TrendingUp className="w-4 h-4 text-green-400" />
//             <span className="text-xs text-slate-400">Growth</span>
//             <span className="text-lg font-bold text-green-400 ml-auto">+23%</span>
//           </div>
//         </div>
//       </div>
//
//       {/* Charts and Activity */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Recent Activity */}
//         <div className="bg-slate-800/40 rounded-xl border border-slate-700">
//           <div className="p-4 border-b border-slate-700">
//             <h3 className="text-white font-semibold">Recent Activity</h3>
//             <p className="text-xs text-slate-400">Latest system events and user actions</p>
//           </div>
//           <div className="divide-y divide-slate-700">
//             {recentActivities.map((activity) => (
//               <div key={activity.id} className="p-3 flex items-center gap-3 hover:bg-slate-800/30 transition">
//                 <div className={`w-2 h-2 rounded-full ${
//                   activity.status === 'success' ? 'bg-green-500' :
//                   activity.status === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
//                 }`}></div>
//                 <div className="flex-1">
//                   <p className="text-white text-sm">{activity.action}</p>
//                   <p className="text-xs text-slate-500">{activity.user} • {activity.module}</p>
//                 </div>
//                 <span className="text-xs text-slate-500">{activity.timestamp}</span>
//               </div>
//             ))}
//           </div>
//           <div className="p-3 border-t border-slate-700">
//             {/* ✅ FIXED: View All Activity Button */}
//             <button
//               onClick={handleViewAllActivity}
//               className="text-sm text-blue-400 hover:text-blue-300 transition"
//             >
//               View All Activity →
//             </button>
//           </div>
//         </div>
//
//         {/* Top Findings */}
//         <div className="bg-slate-800/40 rounded-xl border border-slate-700">
//           <div className="p-4 border-b border-slate-700">
//             <h3 className="text-white font-semibold">Top Findings</h3>
//             <p className="text-xs text-slate-400">Critical issues requiring attention</p>
//           </div>
//           <div className="divide-y divide-slate-700">
//             {topFindings.map((finding) => (
//               <div key={finding.id} className="p-3 hover:bg-slate-800/30 transition">
//                 <div className="flex justify-between items-start mb-1">
//                   <p className="text-white text-sm font-medium">{finding.title}</p>
//                   <span className={`text-xs px-2 py-0.5 rounded-full ${getSeverityColor(finding.severity)}`}>
//                     {finding.severity}
//                   </span>
//                 </div>
//                 <div className="flex justify-between items-center">
//                   <p className="text-xs text-slate-500">{finding.module}</p>
//                   <span className="text-xs text-yellow-400">{finding.status}</span>
//                 </div>
//               </div>
//             ))}
//           </div>
//           <div className="p-3 border-t border-slate-700">
//             {/* ✅ FIXED: View All Findings Button */}
//             <button
//               onClick={handleViewAllFindings}
//               className="text-sm text-blue-400 hover:text-blue-300 transition"
//             >
//               View All Findings →
//             </button>
//           </div>
//         </div>
//       </div>
//
//       {/* System Health */}
//       <div className="bg-slate-800/40 rounded-xl border border-slate-700">
//         <div className="p-4 border-b border-slate-700">
//           <h3 className="text-white font-semibold">System Health Monitor</h3>
//           <p className="text-xs text-slate-400">Real-time service status and performance metrics</p>
//         </div>
//         <div className="p-4 space-y-3">
//           {[
//             { name: 'API Gateway', status: 'operational', latency: '45ms', uptime: '99.99%' },
//             { name: 'Database', status: 'operational', latency: '12ms', uptime: '99.95%' },
//             { name: 'Redis Cache', status: 'operational', latency: '2ms', uptime: '99.98%' },
//             { name: 'AI Service', status: 'degraded', latency: '234ms', uptime: '98.50%' },
//             { name: 'Storage Service', status: 'operational', latency: '67ms', uptime: '99.97%' },
//           ].map((service) => (
//             <div key={service.name} className="flex justify-between items-center py-2 border-b border-slate-700/50">
//               <div className="flex items-center gap-3">
//                 <div className={`w-2 h-2 rounded-full ${
//                   service.status === 'operational' ? 'bg-green-500' : 'bg-yellow-500'
//                 }`}></div>
//                 <span className="text-white text-sm">{service.name}</span>
//               </div>
//               <div className="flex gap-4">
//                 <span className="text-xs text-slate-400">Latency: {service.latency}</span>
//                 <span className="text-xs text-green-400">Uptime: {service.uptime}</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }