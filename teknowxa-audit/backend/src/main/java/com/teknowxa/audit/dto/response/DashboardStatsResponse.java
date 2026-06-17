package com.teknowxa.audit.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStatsResponse {
    private long totalLogs;
    private long successLogs;
    private long failedLogs;
    private long totalFindings;
    private long openFindings;
    private long criticalFindings;
    private long totalUsers;
    private long activeUsers;      // ← ADD THIS FIELD
    private long activeRules;
    private long last24HoursLogs;
    private long todayLogs;        // ← ADD THIS FIELD
}