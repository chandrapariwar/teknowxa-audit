import { useState, useEffect } from 'react';
import { Building2, Plus, Pencil, Trash2, Users, Eye, RefreshCw } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../contexts/ToastContext';

interface Company {
  id: string;
  name: string;
  registrationNumber: string;
  industry: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  status: string;
  employeeCount: number;
  postalCode?: string;
  website?: string;
}

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCompany, setEditingCompany] = useState<Company | null>(null);
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    registrationNumber: '',
    industry: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    country: 'India',
    postalCode: '',
    website: '',
    employeeCount: 0
  });

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:8080/api/v1/companies');
      const data = await response.json();
      console.log('Companies fetched:', data);
      setCompanies(data || []);
    } catch (error) {
      console.error('Error fetching companies:', error);
      showToast('Failed to fetch companies', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!formData.name) {
      showToast('Company name is required', 'error');
      return;
    }

    try {
      let response;
      if (editingCompany) {
        // ✅ FIXED: Use fetch instead of api for update
        response = await fetch(`http://localhost:8080/api/v1/companies/${editingCompany.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });

        if (response.ok) {
          showToast('Company updated successfully', 'success');
        } else {
          const error = await response.json();
          throw new Error(error.message || 'Update failed');
        }
      } else {
        response = await fetch('http://localhost:8080/api/v1/companies', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });

        if (response.ok) {
          showToast('Company created successfully', 'success');
        } else {
          const error = await response.json();
          throw new Error(error.message || 'Create failed');
        }
      }

      setShowModal(false);
      setEditingCompany(null);
      resetForm();
      fetchCompanies();
    } catch (error: any) {
      console.error('Error saving company:', error);
      showToast(error.message || 'Failed to save company', 'error');
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this company?')) {
      try {
        const response = await fetch(`http://localhost:8080/api/v1/companies/${id}`, {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' }
        });

        if (response.ok) {
          showToast('Company deleted successfully', 'success');
          fetchCompanies();
        } else {
          throw new Error('Delete failed');
        }
      } catch (error) {
        showToast('Failed to delete company', 'error');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      registrationNumber: '',
      industry: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      country: 'India',
      postalCode: '',
      website: '',
      employeeCount: 0
    });
  };

  const handleEdit = (company: Company) => {
    setEditingCompany(company);
    setFormData({
      name: company.name || '',
      registrationNumber: company.registrationNumber || '',
      industry: company.industry || '',
      email: company.email || '',
      phone: company.phone || '',
      address: company.address || '',
      city: company.city || '',
      state: company.state || '',
      country: company.country || 'India',
      postalCode: company.postalCode || '',
      website: company.website || '',
      employeeCount: company.employeeCount || 0
    });
    setShowModal(true);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">Companies</h1>
          <p className="text-sm text-slate-400 mt-1">Manage client companies and their configurations</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={fetchCompanies}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition"
          >
            <RefreshCw className="w-4 h-4" /> Refresh
          </button>
          <button
            onClick={() => {
              setEditingCompany(null);
              resetForm();
              setShowModal(true);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
          >
            <Plus className="w-4 h-4" /> Add Company
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <p className="text-sm text-slate-400">Total Companies</p>
          <p className="text-2xl font-bold text-white">{companies.length}</p>
        </div>
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <p className="text-sm text-slate-400">Active Companies</p>
          <p className="text-2xl font-bold text-green-400">{companies.filter(c => c.status === 'ACTIVE').length}</p>
        </div>
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <p className="text-sm text-slate-400">Total Employees</p>
          <p className="text-2xl font-bold text-white">{companies.reduce((sum, c) => sum + (c.employeeCount || 0), 0)}</p>
        </div>
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <p className="text-sm text-slate-400">Industries</p>
          <p className="text-2xl font-bold text-purple-400">{new Set(companies.map(c => c.industry)).size}</p>
        </div>
      </div>

      {/* Companies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {companies.length === 0 ? (
          <div className="col-span-3 text-center py-12 bg-slate-800/40 rounded-xl border border-slate-700">
            <Building2 className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-400">No companies found</p>
            <button
              onClick={() => setShowModal(true)}
              className="mt-3 text-sm text-blue-400 hover:text-blue-300"
            >
              + Add your first company
            </button>
          </div>
        ) : (
          companies.map((company) => (
            <div key={company.id} className="bg-slate-800/40 rounded-xl border border-slate-700 p-5 hover:border-slate-600 transition group">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">{company.name}</h3>
                    <p className="text-xs text-slate-500">{company.industry || 'Not specified'}</p>
                  </div>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition">
                  <button
                    onClick={() => handleEdit(company)}
                    className="p-1.5 text-slate-400 hover:text-blue-400 rounded-lg hover:bg-slate-700 transition"
                    title="Edit"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(company.id)}
                    className="p-1.5 text-slate-400 hover:text-red-400 rounded-lg hover:bg-slate-700 transition"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 w-24">Reg No:</span>
                  <span className="text-slate-300">{company.registrationNumber || 'N/A'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 w-24">Email:</span>
                  <span className="text-slate-300 truncate">{company.email || 'N/A'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 w-24">Phone:</span>
                  <span className="text-slate-300">{company.phone || 'N/A'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 w-24">Location:</span>
                  <span className="text-slate-300">{company.city ? `${company.city}, ${company.country}` : 'N/A'}</span>
                </div>
              </div>

              <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-700">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-slate-500" />
                  <span className="text-sm text-slate-300">{company.employeeCount || 0} employees</span>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  company.status === 'ACTIVE'
                    ? 'bg-green-500/20 text-green-400'
                    : 'bg-red-500/20 text-red-400'
                }`}>
                  {company.status || 'ACTIVE'}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50" onClick={() => setShowModal(false)}>
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-white">
                {editingCompany ? 'Edit Company' : 'Add New Company'}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white text-2xl">✕</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-400 mb-1">Company Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  placeholder="Enter company name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Registration Number</label>
                <input
                  type="text"
                  value={formData.registrationNumber}
                  onChange={(e) => setFormData({...formData, registrationNumber: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white"
                  placeholder="GST/PAN/Company Reg No"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Industry</label>
                <select
                  value={formData.industry}
                  onChange={(e) => setFormData({...formData, industry: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white"
                >
                  <option value="">Select Industry</option>
                  <option value="Technology">Technology</option>
                  <option value="Manufacturing">Manufacturing</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Finance">Finance</option>
                  <option value="Education">Education</option>
                  <option value="Retail">Retail</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Employee Count</label>
                <input
                  type="number"
                  value={formData.employeeCount}
                  onChange={(e) => setFormData({...formData, employeeCount: parseInt(e.target.value) || 0})}
                  className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white"
                  placeholder="Number of employees"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white"
                  placeholder="company@example.com"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white"
                  placeholder="Contact number"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm text-slate-400 mb-1">Address</label>
                <textarea
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  rows={2}
                  className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white"
                  placeholder="Street address"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">City</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">State</label>
                <input
                  type="text"
                  value={formData.state}
                  onChange={(e) => setFormData({...formData, state: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Country</label>
                <input
                  type="text"
                  value={formData.country}
                  onChange={(e) => setFormData({...formData, country: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Postal Code</label>
                <input
                  type="text"
                  value={formData.postalCode}
                  onChange={(e) => setFormData({...formData, postalCode: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm text-slate-400 mb-1">Website</label>
                <input
                  type="url"
                  value={formData.website}
                  onChange={(e) => setFormData({...formData, website: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white"
                  placeholder="https://example.com"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-700">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
              >
                {editingCompany ? 'Update Company' : 'Create Company'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}