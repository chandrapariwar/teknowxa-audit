import api from './api';
import {
ApiResponse,
PageResponse,
AuditLog,
AuditFinding,
AuditRule,
DashboardStats,
PaginationParams,
DateRangeParams,
Severity,
FindingStatus
} from '../types';

// ─────────────────────────────────────────────────────────────
// DASHBOARD SERVICE
// ─────────────────────────────────────────────────────────────
export const dashboardService = {
getStats: async (hours = 24): Promise<DashboardStats> => {
    const res = await api.get<ApiResponse<DashboardStats>>(
      `/dashboard/stats?hours=${hours}`
    );
    return res.data.data;
  },
};

// ─────────────────────────────────────────────────────────────
// AUDIT LOG SERVICE
// ─────────────────────────────────────────────────────────────
export const auditLogService = {
  getAll: async (
    params: PaginationParams &
      DateRangeParams & {
        module?: string;
        action?: string;
        status?: string;
        userId?: string;
      } = {}
  ): Promise<PageResponse<AuditLog>> => {
    const res = await api.get<ApiResponse<PageResponse<AuditLog>>>(
      '/audit-logs',
      { params }
    );
    return res.data.data;
  },

  getById: async (id: string): Promise<AuditLog> => {
    const res = await api.get<ApiResponse<AuditLog>>(
      `/audit-logs/${id}`
    );
    return res.data.data;
  },

  exportCsv: async (
    params: DateRangeParams & { module?: string }
  ): Promise<Blob> => {
    const res = await api.get('/audit-logs/export', {
      params,
      responseType: 'blob',
    });
    return res.data;
  },
};

// ─────────────────────────────────────────────────────────────
// FINDING SERVICE
// ─────────────────────────────────────────────────────────────
export const findingService = {
  getAll: async (
    params: PaginationParams & {
      severity?: Severity;
      status?: FindingStatus;
      module?: string;
      assignedToMe?: boolean;
    } = {}
  ): Promise<PageResponse<AuditFinding>> => {
    const res = await api.get<ApiResponse<PageResponse<AuditFinding>>>(
      '/findings',
      { params }
    );
    return res.data.data;
  },

  getById: async (id: string): Promise<AuditFinding> => {
    const res = await api.get<ApiResponse<AuditFinding>>(
      `/findings/${id}`
    );
    return res.data.data;
  },

  create: async (data: Partial<AuditFinding>): Promise<AuditFinding> => {
    const res = await api.post<ApiResponse<AuditFinding>>(
      '/findings',
      data
    );
    return res.data.data;
  },

  update: async (
    id: string,
    data: Partial<AuditFinding>
  ): Promise<AuditFinding> => {
    const res = await api.put<ApiResponse<AuditFinding>>(
      `/findings/${id}`,
      data
    );
    return res.data.data;
  },

  updateStatus: async (
    id: string,
    status: FindingStatus,
    notes?: string
  ): Promise<AuditFinding> => {
    const res = await api.patch<ApiResponse<AuditFinding>>(
      `/findings/${id}/status`,
      {
        status,
        resolutionNotes: notes,
      }
    );
    return res.data.data;
  },

  assign: async (
    id: string,
    userId: string
  ): Promise<AuditFinding> => {
    const res = await api.patch<ApiResponse<AuditFinding>>(
      `/findings/${id}/assign`,
      { userId }
    );
    return res.data.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/findings/${id}`);
  },
};

// ─────────────────────────────────────────────────────────────
// RULES SERVICE
// ─────────────────────────────────────────────────────────────
export const rulesService = {
  getAll: async (
    params: PaginationParams & {
      module?: string;
      active?: boolean;
    } = {}
  ): Promise<PageResponse<AuditRule>> => {
    const res = await api.get<ApiResponse<PageResponse<AuditRule>>>(
      '/rules',
      { params }
    );
    return res.data.data;
  },

  create: async (data: Partial<AuditRule>): Promise<AuditRule> => {
    const res = await api.post<ApiResponse<AuditRule>>(
      '/rules',
      data
    );
    return res.data.data;
  },

  update: async (
    id: string,
    data: Partial<AuditRule>
  ): Promise<AuditRule> => {
    const res = await api.put<ApiResponse<AuditRule>>(
      `/rules/${id}`,
      data
    );
    return res.data.data;
  },

  toggle: async (id: string): Promise<AuditRule> => {
    const res = await api.patch<ApiResponse<AuditRule>>(
      `/rules/${id}/toggle`
    );
    return res.data.data;
  },

  execute: async (
    id: string
  ): Promise<{ findingsGenerated: number }> => {
    const res = await api.post<
      ApiResponse<{ findingsGenerated: number }>
    >(`/rules/${id}/execute`);
    return res.data.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/rules/${id}`);
  },
};