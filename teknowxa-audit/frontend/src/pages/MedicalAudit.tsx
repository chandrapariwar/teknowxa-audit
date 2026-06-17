import { useState, useEffect } from 'react';
import { Stethoscope, FileText, CheckCircle, AlertTriangle, Clock, Eye, Upload } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../contexts/ToastContext';
import LoadingSpinner from '../components/LoadingSpinner';

interface MedicalReport {
  id: number;
  patientId: string;
  fileName: string;
  status: 'PENDING' | 'VALIDATED' | 'DISCREPANCY_FOUND';
  uploadedBy: string;
  createdAt: string;
}

export default function MedicalAudit() {
  const [reports, setReports] = useState<MedicalReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [patientId, setPatientId] = useState('');
  const { showToast } = useToast();

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      // ✅ FIXED: Added /api/v1 prefix
      const response = await api.get('/v1/medical/reports');
      setReports(response.data);
    } catch (error) {
      console.error('Error fetching medical reports:', error);
      showToast('Failed to fetch medical reports', 'error');
      // Fallback mock data
      setReports([
        { id: 1, patientId: 'P001', fileName: 'xray_report.pdf', status: 'VALIDATED', uploadedBy: 'Dr. Smith', createdAt: new Date().toISOString() }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile || !patientId) {
      showToast('Please select a file and enter patient ID', 'warning');
      return;
    }

    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('patientId', patientId);

    try {
      // ✅ FIXED: Added /api/v1 prefix
      await api.post('/v1/medical/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      showToast('Report uploaded successfully', 'success');
      setSelectedFile(null);
      setPatientId('');
      fetchReports();
    } catch (error) {
      console.error('Error uploading report:', error);
      showToast('Failed to upload report', 'error');
    }
  };

  const validateReport = async (id: number) => {
    try {
      await api.post(`/v1/medical/reports/${id}/validate`);
      showToast('Report validated successfully', 'success');
      fetchReports();
    } catch (error) {
      showToast('Failed to validate report', 'error');
    }
  };

  const rejectReport = async (id: number) => {
    const reason = prompt('Enter rejection reason:');
    if (reason) {
      try {
        await api.post(`/v1/medical/reports/${id}/reject`, { reason });
        showToast('Report rejected', 'success');
        fetchReports();
      } catch (error) {
        showToast('Failed to reject report', 'error');
      }
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'VALIDATED': return 'bg-green-500/20 text-green-400';
      case 'DISCREPANCY_FOUND': return 'bg-red-500/20 text-red-400';
      default: return 'bg-yellow-500/20 text-yellow-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'VALIDATED': return <CheckCircle className="w-3 h-3" />;
      case 'DISCREPANCY_FOUND': return <AlertTriangle className="w-3 h-3" />;
      default: return <Clock className="w-3 h-3" />;
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Medical Audit</h1>
        <p className="text-sm text-slate-400">Medical report validation and audit</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-slate-400">Total Reports</p>
              <p className="text-xl font-bold text-white">{reports.length}</p>
            </div>
            <FileText className="w-5 h-5 text-blue-400" />
          </div>
        </div>
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-slate-400">Validated</p>
              <p className="text-xl font-bold text-green-400">{reports.filter(r => r.status === 'VALIDATED').length}</p>
            </div>
            <CheckCircle className="w-5 h-5 text-green-400" />
          </div>
        </div>
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-slate-400">Discrepancies</p>
              <p className="text-xl font-bold text-red-400">{reports.filter(r => r.status === 'DISCREPANCY_FOUND').length}</p>
            </div>
            <AlertTriangle className="w-5 h-5 text-red-400" />
          </div>
        </div>
        <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-slate-400">Pending</p>
              <p className="text-xl font-bold text-yellow-400">{reports.filter(r => r.status === 'PENDING').length}</p>
            </div>
            <Clock className="w-5 h-5 text-yellow-400" />
          </div>
        </div>
      </div>

      {/* Upload Section */}
      <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-5">
        <h3 className="text-white font-medium mb-4">Upload Medical Report</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1">Patient ID</label>
            <input
              type="text"
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
              placeholder="Enter patient ID"
              className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Select File</label>
            <input
              type="file"
              onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
              accept=".pdf,.jpg,.png,.dicom"
              className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white file:mr-2 file:px-3 file:py-1 file:bg-slate-700 file:text-white file:rounded file:border-0"
            />
          </div>
          <div className="flex items-end">
            <button
              onClick={handleUpload}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
            >
              <Upload className="w-4 h-4" /> Upload Report
            </button>
          </div>
        </div>
      </div>

      {/* Reports Table */}
      <div className="bg-slate-800/40 rounded-xl border border-slate-700 overflow-hidden">
        <div className="p-5 border-b border-slate-700">
          <h3 className="text-white font-medium">Uploaded Reports</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-800/80 border-b border-slate-700">
              <tr>
                <th className="text-left p-4 text-sm text-slate-400">Patient ID</th>
                <th className="text-left p-4 text-sm text-slate-400">File Name</th>
                <th className="text-left p-4 text-sm text-slate-400">Status</th>
                <th className="text-left p-4 text-sm text-slate-400">Uploaded By</th>
                <th className="text-left p-4 text-sm text-slate-400">Date</th>
                <th className="text-left p-4 text-sm text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr key={report.id} className="border-b border-slate-700/50 hover:bg-slate-800/30">
                  <td className="p-4 text-white font-mono">{report.patientId}</td>
                  <td className="p-4 text-slate-300">{report.fileName}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${getStatusColor(report.status)}`}>
                      {getStatusIcon(report.status)} {report.status}
                    </span>
                  </td>
                  <td className="p-4 text-slate-300">{report.uploadedBy}</td>
                  <td className="p-4 text-slate-300">{new Date(report.createdAt).toLocaleDateString()}</td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button className="p-1 text-slate-400 hover:text-blue-400 transition" title="View Report">
                        <Eye className="w-4 h-4" />
                      </button>
                      {report.status === 'PENDING' && (
                        <>
                          <button
                            onClick={() => validateReport(report.id)}
                            className="p-1 text-slate-400 hover:text-green-400 transition"
                            title="Validate"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => rejectReport(report.id)}
                            className="p-1 text-slate-400 hover:text-red-400 transition"
                            title="Reject"
                          >
                            <AlertTriangle className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {reports.length === 0 && (
        <div className="text-center py-12 bg-slate-800/40 rounded-xl border border-slate-700">
          <Stethoscope className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400">No medical reports found</p>
          <p className="text-sm text-slate-500 mt-1">Upload a report to get started</p>
        </div>
      )}
    </div>
  );
}