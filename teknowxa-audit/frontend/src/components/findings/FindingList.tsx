import React, { useState, useEffect } from 'react';
import api from '../../services/api';

interface Finding {
    id: string;
    title: string;
    description: string;
    severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
    findingType: string;
    module: string;
    recommendation: string;
    riskScore: number;
    status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
    createdAt: string;
}

export const FindingList: React.FC = () => {
    const [findings, setFindings] = useState<Finding[]>([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        severity: 'MEDIUM',
        findingType: 'SECURITY',
        module: '',
        recommendation: '',
        riskScore: 5,
        status: 'OPEN'
    });

    useEffect(() => {
        fetchFindings();
    }, []);

    const fetchFindings = async () => {
        try {
            const response = await api.get('/findings');
            setFindings(response.data.data || []);
        } catch (error) {
            console.error('Error fetching findings:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/findings', formData);
            setShowModal(false);
            fetchFindings();
            setFormData({
                title: '', description: '', severity: 'MEDIUM', findingType: 'SECURITY',
                module: '', recommendation: '', riskScore: 5, status: 'OPEN'
            });
        } catch (error) {
            alert('Error creating finding');
        }
    };

    const getSeverityColor = (severity: string) => {
        const colors = {
            CRITICAL: 'bg-red-600 text-white',
            HIGH: 'bg-orange-500 text-white',
            MEDIUM: 'bg-yellow-500 text-white',
            LOW: 'bg-green-500 text-white'
        };
        return colors[severity as keyof typeof colors] || 'bg-gray-500 text-white';
    };

    const getStatusColor = (status: string) => {
        const colors = {
            OPEN: 'bg-red-100 text-red-800',
            IN_PROGRESS: 'bg-yellow-100 text-yellow-800',
            RESOLVED: 'bg-green-100 text-green-800',
            CLOSED: 'bg-gray-100 text-gray-800'
        };
        return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Audit Findings</h1>
                <button onClick={() => setShowModal(true)} className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
                    + Add Finding
                </button>
            </div>

            <div className="space-y-4">
                {findings.map((finding) => (
                    <div key={finding.id} className="bg-white rounded-lg shadow p-4 border-l-4 border-indigo-500">
                        <div className="flex justify-between items-start">
                            <div className="flex-1">
                                <h3 className="font-bold text-lg">{finding.title}</h3>
                                <p className="text-gray-600 mt-1">{finding.description}</p>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    <span className={`px-2 py-1 text-xs rounded-full ${getSeverityColor(finding.severity)}`}>
                                        {finding.severity}
                                    </span>
                                    <span className="px-2 py-1 text-xs rounded-full bg-gray-200">{finding.findingType}</span>
                                    <span className="px-2 py-1 text-xs rounded-full bg-purple-100 text-purple-800">
                                        Risk: {finding.riskScore}/10
                                    </span>
                                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(finding.status)}`}>
                                        {finding.status}
                                    </span>
                                </div>
                                {finding.recommendation && (
                                    <p className="text-sm text-green-600 mt-2">💡 {finding.recommendation}</p>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
                    <div className="bg-white rounded-lg p-6 w-full max-w-lg">
                        <h2 className="text-xl font-bold mb-4">Add Audit Finding</h2>
                        <form onSubmit={handleSubmit}>
                            <input type="text" placeholder="Title" className="w-full p-2 border rounded mb-3"
                                value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
                            <textarea placeholder="Description" rows={3} className="w-full p-2 border rounded mb-3"
                                value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
                            <select className="w-full p-2 border rounded mb-3" value={formData.severity}
                                onChange={(e) => setFormData({...formData, severity: e.target.value})}>
                                <option value="CRITICAL">CRITICAL</option><option value="HIGH">HIGH</option>
                                <option value="MEDIUM">MEDIUM</option><option value="LOW">LOW</option>
                            </select>
                            <input type="text" placeholder="Module" className="w-full p-2 border rounded mb-3"
                                value={formData.module} onChange={(e) => setFormData({...formData, module: e.target.value})} />
                            <textarea placeholder="Recommendation" rows={2} className="w-full p-2 border rounded mb-3"
                                value={formData.recommendation} onChange={(e) => setFormData({...formData, recommendation: e.target.value})} />
                            <input type="number" placeholder="Risk Score (0-10)" className="w-full p-2 border rounded mb-3"
                                value={formData.riskScore} onChange={(e) => setFormData({...formData, riskScore: parseInt(e.target.value)})} />
                            <div className="flex justify-end gap-2">
                                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border rounded">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Create</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};