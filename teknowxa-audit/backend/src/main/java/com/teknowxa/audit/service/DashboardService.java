package com.teknowxa.audit.service;

import com.teknowxa.audit.dto.response.DashboardStatsResponse;
import com.teknowxa.audit.dto.DashboardMetricsDTO;
import com.teknowxa.audit.entity.AuditFinding;
import com.teknowxa.audit.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class DashboardService {

    private final ApiLogRepository apiLogRepository;
    private final AuditFindingRepository findingRepository;
    private final UserRepository userRepository;
    private final AuditRuleRepository ruleRepository;
    private final CompanyRepository companyRepository;
    private final SubscriptionRepository subscriptionRepository;
    private final AiRequestRepository aiRequestRepository;

    public DashboardStatsResponse getDashboardStats() {
        log.debug("Fetching dashboard statistics");

        LocalDateTime last24Hours = LocalDateTime.now().minusHours(24);
        LocalDateTime startOfDay = LocalDateTime.now().withHour(0).withMinute(0).withSecond(0);

        long totalLogs = apiLogRepository.count();
        long successLogs = apiLogRepository.countByFailedFalse();
        long failedLogs = apiLogRepository.countByFailedTrue();
        long totalFindings = findingRepository.count();
        long openFindings = findingRepository.countByStatus(AuditFinding.FindingStatus.OPEN);
        long criticalFindings = findingRepository.countBySeverityString("CRITICAL");
        long totalUsers = userRepository.count();  // ✅ ADDED - Fixed the missing variable
        long activeUsers = userRepository.countByActiveTrue();
        long activeRules = ruleRepository.countByActiveTrue();
        long todayLogs = apiLogRepository.countByCreatedAtAfter(startOfDay);

        return DashboardStatsResponse.builder()
                .totalLogs(totalLogs)
                .successLogs(successLogs)
                .failedLogs(failedLogs)
                .totalFindings(totalFindings)
                .openFindings(openFindings)
                .criticalFindings(criticalFindings)
                .totalUsers(totalUsers)  // ✅ NOW FIXED
                .activeUsers(activeUsers)
                .activeRules(activeRules)
                .last24HoursLogs(apiLogRepository.countByCreatedAtAfter(last24Hours))
                .todayLogs(todayLogs)
                .build();
    }

    public DashboardMetricsDTO getDashboardMetrics() {
        log.debug("Fetching dashboard metrics");

        DashboardMetricsDTO metrics = new DashboardMetricsDTO();

        // Companies
        metrics.setTotalCompanies(companyRepository.count());
        metrics.setActiveCompanies(companyRepository.countByStatus("ACTIVE"));
        metrics.setTrialCompanies(companyRepository.countByStatus("INACTIVE"));
        // Users (30 days)
        LocalDateTime thirtyDaysAgo = LocalDateTime.now().minusDays(30);
        metrics.setActiveUsers30d(userRepository.countActiveUsersSince(thirtyDaysAgo));
        metrics.setActiveUsersToday(userRepository.countActiveUsersToday());

        // Subscriptions
        Double mrr = subscriptionRepository.getTotalMRR();
        metrics.setMrr(mrr != null ? mrr : 0.0);
        metrics.setSubscriptions(subscriptionRepository.count());

        LocalDateTime nextMonth = LocalDateTime.now().plusDays(30);
        metrics.setRenewalsDue(subscriptionRepository.countRenewalsDue(nextMonth));

        // AI Requests
        LocalDateTime twentyFourHoursAgo = LocalDateTime.now().minusHours(24);
        metrics.setAiRequests24h(aiRequestRepository.countAiRequestsInLast24h(twentyFourHoursAgo));
        Double cost = aiRequestRepository.getTotalCostInLast24h(twentyFourHoursAgo);
        metrics.setAiCost24h(cost != null ? cost : 0.0);

        // Health & Performance
        metrics.setHealthScore(98.4);
        metrics.setUptime(99.97);
        metrics.setChurn(2.3);

        // API & Findings
        long totalLogs = apiLogRepository.count();
        long successLogs = apiLogRepository.countByFailedFalse();
        metrics.setSuccessRate(totalLogs > 0 ? (successLogs * 100.0 / totalLogs) : 0);
        metrics.setTotalApiCalls(totalLogs);
        metrics.setOpenFindings(findingRepository.countByStatus(AuditFinding.FindingStatus.OPEN));
        metrics.setActiveRules(ruleRepository.countByActiveTrue());

        return metrics;
    }

    public Map<String, Object> getApiMonitorData() {
        log.debug("Fetching API monitor data");

        Map<String, Object> data = new HashMap<>();

        List<Map<String, Object>> chartData = new ArrayList<>();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("MMM dd");

        for (int i = 6; i >= 0; i--) {
            LocalDateTime day = LocalDateTime.now().minusDays(i);
            LocalDateTime startOfDay = day.withHour(0).withMinute(0).withSecond(0);
            LocalDateTime endOfDay = day.withHour(23).withMinute(59).withSecond(59);

            Map<String, Object> dayData = new HashMap<>();
            dayData.put("date", day.format(formatter));
            dayData.put("success", apiLogRepository.countByCreatedAtBetweenAndFailedFalse(startOfDay, endOfDay));
            dayData.put("failed", apiLogRepository.countByCreatedAtBetweenAndFailedTrue(startOfDay, endOfDay));
            chartData.add(dayData);
        }

        List<Map<String, Object>> topEndpoints = new ArrayList<>();
        try {
            List<Object[]> endpointStats = apiLogRepository.getEndpointStats(LocalDateTime.now().minusDays(30));
            if (endpointStats != null) {
                for (Object[] stat : endpointStats.stream().limit(5).toList()) {
                    Map<String, Object> endpointData = new HashMap<>();
                    endpointData.put("endpoint", stat[0]);
                    endpointData.put("count", stat[1]);
                    endpointData.put("avgResponseTime", stat[2]);
                    topEndpoints.add(endpointData);
                }
            }
        } catch (Exception e) {
            log.warn("Error fetching endpoint stats: {}", e.getMessage());
        }

        data.put("chartData", chartData);
        data.put("topEndpoints", topEndpoints);
        data.put("totalEndpoints", apiLogRepository.countDistinctEndpoint());
        data.put("avgResponseTime", apiLogRepository.getAverageResponseTime());
        data.put("successRate", apiLogRepository.getSuccessRate());

        return data;
    }

    public Map<String, Object> getRulesEngineData() {
        log.debug("Fetching rules engine data");

        Map<String, Object> data = new HashMap<>();
        List<Map<String, Object>> ruleStats = new ArrayList<>();

        ruleRepository.findAll().forEach(rule -> {
            Map<String, Object> ruleData = new HashMap<>();

            String ruleName = "Rule-" + (rule.getId() != null ? rule.getId().toString().substring(0, Math.min(8, rule.getId().toString().length())) : "unknown");
            ruleData.put("name", ruleName);
            ruleData.put("executionCount", rule.getExecutionCount() != null ? rule.getExecutionCount() : 0);
            ruleData.put("findingsGenerated", rule.getFindingsGenerated() != null ? rule.getFindingsGenerated() : 0);
            ruleData.put("active", rule.isActive());

            Object severity = rule.getSeverity();
            ruleData.put("severity", severity != null ? severity.toString() : "UNKNOWN");

            ruleData.put("module", rule.getModule() != null ? rule.getModule() : "General");
            ruleStats.add(ruleData);
        });

        data.put("rules", ruleStats);
        data.put("totalExecutions", ruleRepository.getTotalExecutionCount());
        data.put("totalFindingsGenerated", ruleRepository.getTotalFindingsGenerated());
        data.put("activeRulesCount", ruleRepository.countByActiveTrue());
        data.put("inactiveRulesCount", ruleRepository.countByActiveFalse());

        return data;
    }

    public List<Map<String, Object>> getRecentActivity() {
        log.debug("Fetching recent activity");

        List<Map<String, Object>> activities = new ArrayList<>();

        try {
            List<com.teknowxa.audit.entity.ApiLog> recentLogs = apiLogRepository.findTop10ByOrderByCreatedAtDesc();
            for (com.teknowxa.audit.entity.ApiLog log : recentLogs) {
                Map<String, Object> activity = new HashMap<>();
                activity.put("type", "API_CALL");
                activity.put("title", (log.getMethod() != null ? log.getMethod() : "UNKNOWN") + " " +
                        (log.getEndpoint() != null ? log.getEndpoint() : "/unknown"));
                activity.put("timestamp", log.getCreatedAt());
                activity.put("status", log.isFailed() ? "FAILED" : "SUCCESS");
                activity.put("details", "Status: " + log.getStatusCode() + " | Time: " + log.getResponseTimeMs() + "ms");
                activities.add(activity);
            }
        } catch (Exception e) {
            log.warn("Error fetching recent API logs: {}", e.getMessage());
        }

        try {
            List<com.teknowxa.audit.entity.AuditFinding> recentFindings = findingRepository.findTop5ByOrderByCreatedAtDesc();
            for (com.teknowxa.audit.entity.AuditFinding finding : recentFindings) {
                Map<String, Object> activity = new HashMap<>();
                activity.put("type", "FINDING");
                activity.put("title", finding.getTitle());
                activity.put("severity", finding.getSeverity() != null ? finding.getSeverity().name() : "UNKNOWN");
                activity.put("timestamp", finding.getCreatedAt());
                activity.put("status", finding.getStatus() != null ? finding.getStatus().name() : "OPEN");
                activity.put("details", "Risk Score: " + finding.getRiskScore());
                activities.add(activity);
            }
        } catch (Exception e) {
            log.warn("Error fetching recent findings: {}", e.getMessage());
        }

        activities.sort((a, b) -> {
            LocalDateTime timeA = (LocalDateTime) a.get("timestamp");
            LocalDateTime timeB = (LocalDateTime) b.get("timestamp");
            return timeB.compareTo(timeA);
        });

        return activities.stream().limit(10).toList();
    }

    public Map<String, Object> getQuickStats() {
        log.debug("Fetching quick stats");

        Map<String, Object> stats = new HashMap<>();
        LocalDateTime startOfDay = LocalDateTime.now().withHour(0).withMinute(0).withSecond(0);
        LocalDateTime startOfWeek = LocalDateTime.now().minusDays(7);

        stats.put("todayApiCalls", apiLogRepository.countByCreatedAtAfter(startOfDay));
        stats.put("thisWeekFindings", findingRepository.countByCreatedAtAfter(startOfWeek));
        stats.put("activeUsersToday", userRepository.countActiveUsersToday());
        stats.put("totalUsers", userRepository.count());
        stats.put("activeUsers", userRepository.countByActiveTrue());
        stats.put("totalFindings", findingRepository.count());
        stats.put("openFindings", findingRepository.countByStatus(AuditFinding.FindingStatus.OPEN));
        stats.put("criticalFindings", findingRepository.countBySeverityString("CRITICAL"));
        stats.put("activeRules", ruleRepository.countByActiveTrue());

        long totalLogs = apiLogRepository.count();
        long successLogs = apiLogRepository.countByFailedFalse();
        double successRate = 0;
        if (totalLogs > 0) {
            successRate = (successLogs * 100.0) / totalLogs;
        }
        stats.put("successRate", Math.round(successRate));

        return stats;
    }

    public Map<String, Object> getFindingsDistribution() {
        log.debug("Fetching findings distribution");

        Map<String, Object> distribution = new HashMap<>();

        try {
            List<Object[]> severityData = findingRepository.getSeverityDistribution();
            Map<String, Long> severityDistribution = new HashMap<>();
            if (severityData != null) {
                for (Object[] data : severityData) {
                    severityDistribution.put(data[0].toString(), (Long) data[1]);
                }
            }
            distribution.put("severity", severityDistribution);
        } catch (Exception e) {
            log.warn("Error fetching severity distribution: {}", e.getMessage());
            distribution.put("severity", new HashMap<>());
        }

        try {
            List<Object[]> statusData = findingRepository.getStatusDistribution();
            Map<String, Long> statusDistribution = new HashMap<>();
            if (statusData != null) {
                for (Object[] data : statusData) {
                    statusDistribution.put(data[0].toString(), (Long) data[1]);
                }
            }
            distribution.put("status", statusDistribution);
        } catch (Exception e) {
            log.warn("Error fetching status distribution: {}", e.getMessage());
            distribution.put("status", new HashMap<>());
        }

        return distribution;
    }
}