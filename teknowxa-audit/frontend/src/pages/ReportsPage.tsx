import React, { useState } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

const ReportsPage: React.FC = () => {
    const [reportType, setReportType] = useState('USERS');
    const [format, setFormat] = useState('EXCEL');
    const [dateRange, setDateRange] = useState({
        startDate: '',
        endDate: ''
    });
    const [exporting, setExporting] = useState(false);

    const handleExport = async () => {
        setExporting(true);
        try {
            const response = await api.post('/reports/export', {
                reportType,
                format,
                startDate: dateRange.startDate || null,
                endDate: dateRange.endDate || null,
                columns: getColumnsForReport(reportType)
            }, {
                responseType: 'blob'
            });

            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            const extension = format === 'EXCEL' ? 'xlsx' : format.toLowerCase();
            link.setAttribute('download', `${reportType}_report_${new Date().toISOString().split('T')[0]}.${extension}`);
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);

            toast.success('Report exported successfully');
        } catch (error: any) {
            console.error('Export error:', error);
            toast.error(error.response?.data?.message || 'Failed to export report');
        } finally {
            setExporting(false);
        }
    };

    const getColumnsForReport = (type: string): string[] => {
        switch(type) {
            case 'USERS':
                return ['username', 'email', 'firstName', 'lastName', 'department', 'jobTitle'];
            case 'FINDINGS':
                return ['title', 'description', 'severity', 'status', 'riskScore', 'createdAt'];
            case 'AUDIT_LOGS':
                return ['username', 'action', 'module', 'description', 'ipAddress', 'createdAt'];
            default:
                return ['id', 'name', 'createdAt'];
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-200 mb-6">Reports & Export</h1>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Export Form */}
                <div className="bg-surface-800 rounded-lg p-6 border border-surface-700">
                    <h2 className="text-lg font-semibold text-gray-200 mb-4">Export Data</h2>

                    <div className="mb-4">
                        <label className="block text-sm text-gray-400 mb-1">Report Type</label>
                        <select
                            className="w-full p-2 border border-surface-700 rounded bg-surface-900 text-gray-200"
                            value={reportType}
                            onChange={(e) => setReportType(e.target.value)}
                        >
                            <option value="USERS">Users Report</option>
                            <option value="FINDINGS">Findings Report</option>
                            <option value="AUDIT_LOGS">Audit Logs Report</option>
                        </select>
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm text-gray-400 mb-1">Export Format</label>
                        <select
                            className="w-full p-2 border border-surface-700 rounded bg-surface-900 text-gray-200"
                            value={format}
                            onChange={(e) => setFormat(e.target.value)}
                        >
                            <option value="EXCEL">Excel (.xlsx)</option>
                            <option value="PDF">PDF</option>
                            <option value="CSV">CSV</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-4">
                        <div>
                            <label className="block text-sm text-gray-400 mb-1">Start Date</label>
                            <input
                                type="date"
                                className="w-full p-2 border border-surface-700 rounded bg-surface-900 text-gray-200"
                                value={dateRange.startDate}
                                onChange={(e) => setDateRange({...dateRange, startDate: e.target.value})}
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-gray-400 mb-1">End Date</label>
                            <input
                                type="date"
                                className="w-full p-2 border border-surface-700 rounded bg-surface-900 text-gray-200"
                                value={dateRange.endDate}
                                onChange={(e) => setDateRange({...dateRange, endDate: e.target.value})}
                            />
                        </div>
                    </div>

                    <button
                        onClick={handleExport}
                        disabled={exporting}
                        className="w-full px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700 disabled:opacity-50 transition"
                    >
                        {exporting ? 'Exporting...' : 'Export Report'}
                    </button>
                </div>

                {/* Info Card */}
                <div className="bg-surface-800 rounded-lg p-6 border border-surface-700">
                    <h2 className="text-lg font-semibold text-gray-200 mb-4">Available Reports</h2>
                    <div className="space-y-3">
                        <div className="p-3 bg-surface-900 rounded-lg">
                            <h3 className="font-medium text-gray-200">Users Report</h3>
                            <p className="text-sm text-gray-400">List of all users with their details and roles</p>
                        </div>
                        <div className="p-3 bg-surface-900 rounded-lg">
                            <h3 className="font-medium text-gray-200">Findings Report</h3>
                            <p className="text-sm text-gray-400">Audit findings with severity, status, and risk scores</p>
                        </div>
                        <div className="p-3 bg-surface-900 rounded-lg">
                            <h3 className="font-medium text-gray-200">Audit Logs Report</h3>
                            <p className="text-sm text-gray-400">Complete audit trail of all system activities</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReportsPage;