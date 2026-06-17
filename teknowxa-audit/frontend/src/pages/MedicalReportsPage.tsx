import React, { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

interface MedicalReport {
    id: string;
    patientName: string;
    reportType: string;
    reportDate: string;
    findings: string;
    doctorName: string;
    fileUrl?: string;
    createdAt: string;
}

const MedicalReportsPage: React.FC = () => {
    const [reports, setReports] = useState<MedicalReport[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [fileName, setFileName] = useState('');
    const [formData, setFormData] = useState({
        patientName: '',
        reportType: '',
        reportDate: new Date().toISOString().split('T')[0],
        findings: '',
        doctorName: ''
    });

    useEffect(() => {
        fetchReports();
    }, []);

    const fetchReports = async () => {
        try {
            const response = await api.get('/medical-reports');
            // Handle different response structures
            const reportsData = response.data?.data || response.data || [];
            setReports(Array.isArray(reportsData) ? reportsData : []);
        } catch (error: any) {
            console.error('Error fetching reports:', error);
            if (error.response?.status === 404) {
                // Endpoint might not exist yet
                setReports([]);
            } else {
                toast.error('Failed to fetch medical reports');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const formDataToSend = new FormData();
        formDataToSend.append('patientName', formData.patientName);
        formDataToSend.append('reportType', formData.reportType);
        formDataToSend.append('reportDate', formData.reportDate);
        formDataToSend.append('findings', formData.findings || '');
        formDataToSend.append('doctorName', formData.doctorName || '');

        if (selectedFile) {
            formDataToSend.append('file', selectedFile);
        }

        try {
            // Try both possible endpoints
            let response;
            try {
                response = await api.post('/medical-reports/upload', formDataToSend, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } catch (err: any) {
                if (err.response?.status === 404) {
                    // Fallback to alternative endpoint
                    response = await api.post('/medical-reports', formDataToSend, {
                        headers: { 'Content-Type': 'multipart/form-data' }
                    });
                } else {
                    throw err;
                }
            }

            toast.success('Medical report uploaded successfully');
            setShowModal(false);
            fetchReports();
            setFormData({
                patientName: '',
                reportType: '',
                reportDate: new Date().toISOString().split('T')[0],
                findings: '',
                doctorName: ''
            });
            setSelectedFile(null);
            setFileName('');
        } catch (error: any) {
            console.error('Upload error:', error);
            toast.error(error.response?.data?.message || 'Error uploading report');
        }
    };

    const handleDownload = async (reportId: string) => {
        try {
            const response = await api.get(`/medical-reports/${reportId}/download`, {
                responseType: 'blob'
            });

            // Get filename from Content-Disposition header or use default
            const contentDisposition = response.headers['content-disposition'];
            let filename = `report_${reportId}.pdf`;
            if (contentDisposition) {
                const match = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
                if (match && match[1]) {
                    filename = match[1].replace(/['"]/g, '');
                }
            }

            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', filename);
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
            toast.success('Download started');
        } catch (error: any) {
            console.error('Download error:', error);
            toast.error(error.response?.data?.message || 'Error downloading report');
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        setSelectedFile(file);
        setFileName(file?.name || '');
    };

    const handleDelete = async (reportId: string) => {
        if (window.confirm('Are you sure you want to delete this report?')) {
            try {
                await api.delete(`/medical-reports/${reportId}`);
                toast.success('Report deleted successfully');
                fetchReports();
            } catch (error: any) {
                toast.error(error.response?.data?.message || 'Error deleting report');
            }
        }
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-200">Medical Reports</h1>
                <button
                    onClick={() => setShowModal(true)}
                    className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition"
                >
                    + Upload Report
                </button>
            </div>

            {loading ? (
                <div className="text-center py-10 text-gray-400">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
                    <p className="mt-2">Loading reports...</p>
                </div>
            ) : reports.length === 0 ? (
                <div className="text-center py-16 bg-surface-800 rounded-lg border border-surface-700">
                    <div className="text-6xl mb-4">📋</div>
                    <h3 className="text-xl font-semibold text-gray-300 mb-2">No Medical Reports</h3>
                    <p className="text-gray-400 mb-4">Upload your first medical report to get started.</p>
                    <button
                        onClick={() => setShowModal(true)}
                        className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition"
                    >
                        + Upload Report
                    </button>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {reports.map((report) => (
                        <div key={report.id} className="bg-surface-800 rounded-lg shadow p-4 border border-surface-700 hover:border-primary-500 transition group">
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <h3 className="font-bold text-lg text-gray-200">{report.patientName}</h3>
                                    <p className="text-gray-400 text-sm">{report.reportType}</p>
                                </div>
                                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition">
                                    <button
                                        onClick={() => handleDownload(report.id)}
                                        className="text-primary-400 hover:text-primary-300 p-1"
                                        title="Download"
                                    >
                                        📥
                                    </button>
                                    <button
                                        onClick={() => handleDelete(report.id)}
                                        className="text-red-400 hover:text-red-300 p-1"
                                        title="Delete"
                                    >
                                        🗑️
                                    </button>
                                </div>
                            </div>
                            <p className="text-gray-500 text-xs mt-2">📅 Date: {report.reportDate}</p>
                            {report.findings && (
                                <p className="text-gray-400 text-sm mt-2 line-clamp-2">{report.findings}</p>
                            )}
                            <div className="flex justify-between items-center mt-3">
                                {report.doctorName && (
                                    <p className="text-primary-400 text-xs">👨‍⚕️ Dr. {report.doctorName}</p>
                                )}
                                <p className="text-gray-600 text-xs">
                                    🕒 {new Date(report.createdAt).toLocaleDateString()}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Upload Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 overflow-y-auto">
                    <div className="bg-surface-800 rounded-lg p-6 w-full max-w-md border border-surface-700">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-gray-200">Upload Medical Report</h2>
                            <button
                                onClick={() => setShowModal(false)}
                                className="text-gray-400 hover:text-gray-300 text-2xl"
                            >
                                ×
                            </button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="block text-sm text-gray-400 mb-1">Patient Name *</label>
                                <input
                                    type="text"
                                    placeholder="Enter patient name"
                                    className="w-full p-2 border border-surface-700 rounded bg-surface-900 text-gray-200 focus:outline-none focus:border-primary-500"
                                    value={formData.patientName}
                                    onChange={(e) => setFormData({...formData, patientName: e.target.value})}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="block text-sm text-gray-400 mb-1">Report Type *</label>
                                <select
                                    className="w-full p-2 border border-surface-700 rounded bg-surface-900 text-gray-200 focus:outline-none focus:border-primary-500"
                                    value={formData.reportType}
                                    onChange={(e) => setFormData({...formData, reportType: e.target.value})}
                                    required
                                >
                                    <option value="">Select report type</option>
                                    <option value="X-Ray">X-Ray</option>
                                    <option value="MRI">MRI</option>
                                    <option value="CT Scan">CT Scan</option>
                                    <option value="Blood Test">Blood Test</option>
                                    <option value="Urine Test">Urine Test</option>
                                    <option value="Ultrasound">Ultrasound</option>
                                    <option value="ECG">ECG</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div className="mb-3">
                                <label className="block text-sm text-gray-400 mb-1">Report Date</label>
                                <input
                                    type="date"
                                    className="w-full p-2 border border-surface-700 rounded bg-surface-900 text-gray-200 focus:outline-none focus:border-primary-500"
                                    value={formData.reportDate}
                                    onChange={(e) => setFormData({...formData, reportDate: e.target.value})}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="block text-sm text-gray-400 mb-1">Findings</label>
                                <textarea
                                    placeholder="Enter medical findings..."
                                    rows={3}
                                    className="w-full p-2 border border-surface-700 rounded bg-surface-900 text-gray-200 focus:outline-none focus:border-primary-500"
                                    value={formData.findings}
                                    onChange={(e) => setFormData({...formData, findings: e.target.value})}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="block text-sm text-gray-400 mb-1">Doctor Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter doctor name"
                                    className="w-full p-2 border border-surface-700 rounded bg-surface-900 text-gray-200 focus:outline-none focus:border-primary-500"
                                    value={formData.doctorName}
                                    onChange={(e) => setFormData({...formData, doctorName: e.target.value})}
                                />
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm text-gray-400 mb-1">Upload File (PDF, JPG, PNG)</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="file"
                                        accept=".pdf,.jpg,.jpeg,.png"
                                        onChange={handleFileSelect}
                                        className="hidden"
                                        id="fileInput"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => document.getElementById('fileInput')?.click()}
                                        className="flex-1 px-4 py-2 border border-surface-700 rounded bg-surface-900 text-gray-200 hover:bg-surface-700 transition"
                                    >
                                        {fileName || 'Choose File'}
                                    </button>
                                </div>
                                <p className="text-xs text-gray-500 mt-1">Supported formats: PDF, JPG, PNG (Max 10MB)</p>
                            </div>

                            <div className="flex justify-end gap-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowModal(false);
                                        setSelectedFile(null);
                                        setFileName('');
                                    }}
                                    className="px-4 py-2 border border-surface-700 rounded hover:bg-surface-700 text-gray-300"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700 transition"
                                >
                                    Upload Report
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MedicalReportsPage;