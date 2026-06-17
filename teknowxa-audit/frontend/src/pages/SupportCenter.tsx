// src/pages/SupportCenter.tsx
import React, { useState, useEffect } from 'react';
import { supportService } from '../services/supportService';
import { companyService } from '../services/companyService';
import { Ticket } from '../types/ticket';
import { Company } from '../types/company';

const SupportCenter: React.FC = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [selectedCompany, setSelectedCompany] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    subject: '',
    category: 'general',
    priority: 'medium',
    message: ''
  });

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const data = await companyService.getAll();
      setCompanies(data);
    } catch (error) {
      console.error('Error fetching companies:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTickets = async (companyId: string) => {
    try {
      const data = await supportService.getTickets(companyId);
      setTickets(data);
    } catch (error) {
      console.error('Error fetching tickets:', error);
    }
  };

  const handleCompanyChange = (companyId: string) => {
    setSelectedCompany(companyId);
    if (companyId) {
      fetchTickets(companyId);
    } else {
      setTickets([]);
    }
  };

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCompany) {
      alert('Please select a company first');
      return;
    }

    try {
      await supportService.createTicket({
        ...formData,
        companyId: selectedCompany,
        userId: 'current-user-id' // Replace with actual user ID from auth
      });
      setShowModal(false);
      setFormData({ subject: '', category: 'general', priority: 'medium', message: '' });
      fetchTickets(selectedCompany);
    } catch (error) {
      console.error('Error creating ticket:', error);
      alert('Failed to create ticket');
    }
  };

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'critical': return 'bg-red-900 text-red-300';
      case 'high': return 'bg-orange-900 text-orange-300';
      case 'medium': return 'bg-yellow-900 text-yellow-300';
      default: return 'bg-blue-900 text-blue-300';
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'open': return 'bg-red-900 text-red-300';
      case 'in_progress': return 'bg-yellow-900 text-yellow-300';
      case 'resolved': return 'bg-green-900 text-green-300';
      default: return 'bg-gray-700 text-gray-300';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch(category) {
      case 'technical': return '🔧';
      case 'billing': return '💰';
      default: return '💬';
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64 text-white">Loading...</div>;
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Support Center</h1>
          <p className="text-gray-400 text-sm mt-1">Manage support tickets and customer inquiries</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <span>+</span> New Ticket
        </button>
      </div>

      {/* Company Selector */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6 border border-gray-700">
        <label className="block text-gray-300 text-sm mb-2">Select Company</label>
        <select
          value={selectedCompany}
          onChange={(e) => handleCompanyChange(e.target.value)}
          className="bg-gray-700 text-white px-4 py-2 rounded-lg w-full md:w-64 border border-gray-600"
        >
          <option value="">-- Select a company --</option>
          {companies.map((company) => (
            <option key={company.id} value={company.id}>
              {company.name}
            </option>
          ))}
        </select>
      </div>

      {/* Tickets List */}
      {selectedCompany && (
        <div className="space-y-4">
          {tickets.length === 0 ? (
            <div className="bg-gray-800 rounded-lg p-8 text-center text-gray-400 border border-gray-700">
              No tickets found. Create your first support ticket!
            </div>
          ) : (
            tickets.map((ticket) => (
              <div key={ticket.id} className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-gray-600 transition-all">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{getCategoryIcon(ticket.category)}</span>
                    <div>
                      <span className="text-xs text-gray-400">{ticket.ticketId}</span>
                      <h3 className="text-lg font-semibold text-white">{ticket.subject}</h3>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(ticket.priority)}`}>
                      {ticket.priority}
                    </span>
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(ticket.status)}`}>
                      {ticket.status}
                    </span>
                  </div>
                </div>
                <p className="text-gray-300 text-sm mb-3">
                  {ticket.messages[0]?.message || 'No description'}
                </p>
                <div className="flex justify-between items-center text-xs text-gray-400">
                  <span className="capitalize">{ticket.category}</span>
                  <span>{new Date(ticket.createdAt).toLocaleString()}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Create Ticket Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-96 border border-gray-700">
            <h2 className="text-xl font-bold text-white mb-4">Create Support Ticket</h2>
            <form onSubmit={handleCreateTicket}>
              <input
                type="text"
                placeholder="Subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full mb-3 px-3 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:outline-none focus:border-blue-500"
                required
              />
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full mb-3 px-3 py-2 bg-gray-700 text-white rounded border border-gray-600"
              >
                <option value="general">General</option>
                <option value="technical">Technical</option>
                <option value="billing">Billing</option>
              </select>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                className="w-full mb-3 px-3 py-2 bg-gray-700 text-white rounded border border-gray-600"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
              <textarea
                placeholder="Describe your issue..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full mb-4 px-3 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:outline-none focus:border-blue-500"
                rows={4}
                required
              />
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Create Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SupportCenter;