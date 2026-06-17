package com.teknowxa.audit.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardMetricsDTO {
    private Long totalCompanies;
    private Long activeCompanies;
    private Long trialCompanies;
    private Long activeUsers30d;
    private Long activeUsersToday;
    private Double mrr;
    private Long subscriptions;
    private Long renewalsDue;
    private Long aiRequests24h;
    private Double aiCost24h;
    private Double healthScore;
    private Double uptime;
    private Double churn;
    private Double successRate;
    private Long totalApiCalls;
    private Long openFindings;
    private Long activeRules;
}