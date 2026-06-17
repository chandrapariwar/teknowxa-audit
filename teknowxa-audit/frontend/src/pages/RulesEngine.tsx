import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, Power } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../contexts/ToastContext';
import LoadingSpinner from '../components/LoadingSpinner';

interface Rule {
  id: number;
  name: string;
  description: string;
  module: string;
  condition: string;
  action: string;
  threshold: number;
  severity: string;
  active: boolean;
  executionCount: number;
  findingsGenerated: number;
}

export default function RulesEngine() {
  const [rules, setRules] = useState<Rule[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingRule, setEditingRule] = useState<Rule | null>(null);
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    module: 'SECURITY',
    condition: 'FAILED_LOGINS > 5',
    action: 'CREATE_FINDING',
    threshold: 5,
    severity: 'HIGH',
    active: true
  });

  useEffect(() => {
    fetchRules();
  }, []);

  const fetchRules = async () => {
    try {
      // ✅ FIXED: Added /api/v1 prefix
      const response = await api.get('/api/v1/rules');
      const rulesData = response.data?.data?.content || response.data || [];
      setRules(rulesData);
    } catch (error) {
      console.error('Error fetching rules:', error);
      showToast('Failed to fetch rules', 'error');
      // Fallback mock data
      setRules([
        { id: 1, name: 'Brute Force Detection', description: 'Detects multiple failed login attempts', module: 'SECURITY', condition: 'FAILED_LOGINS > 5', action: 'CREATE_FINDING', threshold: 5, severity: 'HIGH', active: true, executionCount: 23, findingsGenerated: 8 }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      if (editingRule) {
        // ✅ FIXED: Added /api/v1 prefix
        await api.put(`/api/v1/rules/${editingRule.id}`, formData);
        showToast('Rule updated successfully', 'success');
      } else {
        // ✅ FIXED: Added /api/v1 prefix
        await api.post('/api/v1/rules', formData);
        showToast('Rule created successfully', 'success');
      }
      setShowModal(false);
      setEditingRule(null);
      setFormData({ name: '', description: '', module: 'SECURITY', condition: 'FAILED_LOGINS > 5', action: 'CREATE_FINDING', threshold: 5, severity: 'HIGH', active: true });
      fetchRules();
    } catch (error) {
      console.error('Error saving rule:', error);
      showToast('Failed to save rule', 'error');
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Delete this rule?')) {
      try {
        // ✅ FIXED: Added /api/v1 prefix
        await api.delete(`/api/v1/rules/${id}`);
        showToast('Rule deleted successfully', 'success');
        fetchRules();
      } catch (error) {
        showToast('Failed to delete rule', 'error');
      }
    }
  };

  const handleToggle = async (rule: Rule) => {
    try {
      // ✅ FIXED: Added /api/v1 prefix
      await api.patch(`/api/v1/rules/${rule.id}/toggle?active=${!rule.active}`);
      showToast(`Rule ${!rule.active ? 'activated' : 'deactivated'}`, 'success');
      fetchRules();
    } catch (error) {
      showToast('Failed to toggle rule', 'error');
    }
  };

  const conditions = ['FAILED_LOGINS > 5', 'FAILED_LOGINS > 10', 'API_ERRORS > 100', 'RESPONSE_TIME > 1000', 'CRITICAL_FINDINGS > 0'];
  const modules = ['SECURITY', 'API', 'AUDIT', 'MEDICAL', 'COMPLIANCE'];
  const severities = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">Rules Engine</h1>
          <p className="text-sm text-slate-400">Create and manage automation rules</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition">
          <Plus className="w-4 h-4" /> Create Rule
        </button>
      </div>

      <div className="bg-slate-800/40 rounded-xl border border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-800/80 border-b border-slate-700">
              <tr>
                <th className="text-left p-4 text-sm text-slate-400">Name</th>
                <th className="text-left p-4 text-sm text-slate-400">Condition</th>
                <th className="text-left p-4 text-sm text-slate-400">Severity</th>
                <th className="text-left p-4 text-sm text-slate-400">Executions</th>
                <th className="text-left p-4 text-sm text-slate-400">Findings</th>
                <th className="text-left p-4 text-sm text-slate-400">Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {rules.map((rule) => (
                <tr key={rule.id} className="border-b border-slate-700/50 hover:bg-slate-800/30">
                  <td className="p-4">
                    <div>
                      <p className="text-white font-medium">{rule.name}</p>
                      <p className="text-xs text-slate-500">{rule.description}</p>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-1 bg-slate-700 rounded text-xs font-mono text-slate-300">{rule.condition}</span>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${rule.severity === 'CRITICAL' ? 'bg-red-500/20 text-red-400' : rule.severity === 'HIGH' ? 'bg-orange-500/20 text-orange-400' : rule.severity === 'MEDIUM' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-blue-500/20 text-blue-400'}`}>
                      {rule.severity}
                    </span>
                  </td>
                  <td className="p-4 text-white">{rule.executionCount} times</td>
                  <td className="p-4 text-white">{rule.findingsGenerated}</td>
                  <td className="p-4">
                    <button
                      onClick={() => handleToggle(rule)}
                      className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs ${rule.active ? 'bg-green-500/20 text-green-400' : 'bg-slate-700 text-slate-400'}`}
                    >
                      <Power className="w-3 h-3" /> {rule.active ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setEditingRule(rule);
                          setFormData({
                            name: rule.name,
                            description: rule.description,
                            module: rule.module,
                            condition: rule.condition,
                            action: rule.action,
                            threshold: rule.threshold,
                            severity: rule.severity,
                            active: rule.active
                          });
                          setShowModal(true);
                        }}
                        className="p-1 text-slate-400 hover:text-blue-400"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(rule.id)} className="p-1 text-slate-400 hover:text-red-400">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowModal(false)}>
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 max-w-2xl w-full mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-white">{editingRule ? 'Edit Rule' : 'Create New Rule'}</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-400 mb-1">Rule Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white"
                  placeholder="e.g., Brute Force Detection"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white"
                  rows={2}
                  placeholder="What does this rule do?"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Module</label>
                  <select
                    value={formData.module}
                    onChange={(e) => setFormData({...formData, module: e.target.value})}
                    className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white"
                  >
                    {modules.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Severity</label>
                  <select
                    value={formData.severity}
                    onChange={(e) => setFormData({...formData, severity: e.target.value})}
                    className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white"
                  >
                    {severities.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Condition</label>
                <select
                  value={formData.condition}
                  onChange={(e) => setFormData({...formData, condition: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white"
                >
                  {conditions.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition">
                Cancel
              </button>
              <button onClick={handleSave} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition">
                {editingRule ? 'Update' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}