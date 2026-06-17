import api from './api';
import {
  ApiResponse, PageResponse, SecurityEvent, ApiLog, MedicalReport,
  PaginationParams, DateRangeParams, Severity, MedicalReportStatus
} from '../types';

// ── Security Events ───────────────────────────────────────────────────────────
export const securityService = {
  getAll: async (params: PaginationParams & DateRangeParams & {
    eventType?: string; severity?: Severity; resolved?: boolean;
  } = {}): Promise<PageResponse<SecurityEvent>> => {
    const res = await api.get<ApiResponse<PageResponse<SecurityEvent>>>('/security-events', { params });
    return res.data.data;
  },

  getById: async (id: string): Promise<SecurityEvent> => {
    const res = await api.get<ApiResponse<SecurityEvent>>(`/security-events/${id}`);
    return res.data.data;
  },

  resolve: async (id: string): Promise<SecurityEvent> => {
    const res = await api.patch<ApiResponse<SecurityEvent>>(`/security-events/${id}/resolve`);
    return res.data.data;
  },

  getStats: async (hours = 24): Promise<Record<string, unknown>> => {
    const res = await api.get<ApiResponse<Record<string, unknown>>>(`/security-events/stats?hours=${hours}`);
    return res.data.data;
  },

  getThreatSummary: async (): Promise<Record<string, unknown>> => {
    const res = await api.get<ApiResponse<Record<string, unknown>>>('/security-events/threat-summary');
    return res.data.data;
  },
};

// ── API Monitor ───────────────────────────────────────────────────────────────
export const apiMonitorService = {
  getLogs: async (params: PaginationParams & DateRangeParams & {
    endpoint?: string; method?: string; statusCode?: number; failed?: boolean;
  } = {}): Promise<PageResponse<ApiLog>> => {
    const res = await api.get<ApiResponse<PageResponse<ApiLog>>>('/api-monitor/logs', { params });
    return res.data.data;
  },

  getStats: async (hours = 24): Promise<Record<string, unknown>> => {
    const res = await api.get<ApiResponse<Record<string, unknown>>>(`/api-monitor/stats?hours=${hours}`);
    return res.data.data;
  },

  getSlowEndpoints: async (hours = 24, thresholdMs = 3000): Promise<unknown[]> => {
    const res = await api.get<ApiResponse<unknown[]>>(
      `/api-monitor/slow-endpoints?hours=${hours}&thresholdMs=${thresholdMs}`
    );
    return res.data.data;
  },

  getErrorRate: async (hours = 24): Promise<unknown[]> => {
    const res = await api.get<ApiResponse<unknown[]>>(`/api-monitor/error-rate?hours=${hours}`);
    return res.data.data;
  },
};

// ── Medical Reports ───────────────────────────────────────────────────────────
export const medicalService = {
  getAll: async (params: PaginationParams & DateRangeParams & {
    status?: MedicalReportStatus; patientId?: string; hasDiscrepancies?: boolean;
  } = {}): Promise<PageResponse<MedicalReport>> => {
    const res = await api.get<ApiResponse<PageResponse<MedicalReport>>>('/medical-reports', { params });
    return res.data.data;
  },

  getById: async (id: string): Promise<MedicalReport> => {
    const res = await api.get<ApiResponse<MedicalReport>>(`/medical-reports/${id}`);
    return res.data.data;
  },

  upload: async (file: File, patientId?: string, reportType?: string): Promise<MedicalReport> => {
    const formData = new FormData();
    formData.append('file', file);
    if (patientId) formData.append('patientId', patientId);
    if (reportType) formData.append('reportType', reportType);
    const res = await api.post<ApiResponse<MedicalReport>>('/medical-reports', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data.data;
  },

  process: async (id: string): Promise<MedicalReport> => {
    const res = await api.post<ApiResponse<MedicalReport>>(`/medical-reports/${id}/process`);
    return res.data.data;
  },

  review: async (id: string, notes: string): Promise<MedicalReport> => {
    const res = await api.patch<ApiResponse<MedicalReport>>(`/medical-reports/${id}/review`, { notes });
    return res.data.data;
  },

  getStats: async (days = 30): Promise<Record<string, unknown>> => {
    const res = await api.get<ApiResponse<Record<string, unknown>>>(`/medical-reports/stats?days=${days}`);
    return res.data.data;
  },
};

// ── Reports ───────────────────────────────────────────────────────────────────
export const reportService = {
  getDashboard: async (hours = 24): Promise<Record<string, unknown>> => {
    const res = await api.get<ApiResponse<Record<string, unknown>>>(`/reports/dashboard?hours=${hours}`);
    return res.data.data;
  },

  getCompliance: async (from?: string, to?: string): Promise<Record<string, unknown>> => {
    const res = await api.get<ApiResponse<Record<string, unknown>>>('/reports/compliance', {
      params: { from, to },
    });
    return res.data.data;
  },

  exportPdf: async (reportType: string, from?: string, to?: string): Promise<Blob> => {
    const res = await api.get('/reports/export/pdf', {
      params: { reportType, from, to },
      responseType: 'blob',
    });
    return res.data;
  },

  exportExcel: async (reportType: string, from?: string, to?: string): Promise<Blob> => {
    const res = await api.get('/reports/export/excel', {
      params: { reportType, from, to },
      responseType: 'blob',
    });
    return res.data;
  },
};