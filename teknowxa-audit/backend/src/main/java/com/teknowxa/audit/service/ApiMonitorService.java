package com.teknowxa.audit.service;

import com.teknowxa.audit.entity.ApiLog;
import com.teknowxa.audit.entity.AuditFinding;
import com.teknowxa.audit.exception.ResourceNotFoundException;
import com.teknowxa.audit.repository.ApiLogRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import java.time.LocalDateTime;

import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class ApiMonitorService {

    private static final long SLOW_API_THRESHOLD_MS = 3000;
    private static final int ERROR_RATE_THRESHOLD_PERCENT = 20;

    private final ApiLogRepository apiLogRepository;
    private final FindingService findingService;

    @Async
    @Transactional
    public void logApiCall(String endpoint, String method, Integer statusCode,
                           Long responseTimeMs, String requestBody, String responseBody,
                           String ipAddress, UUID userId, String errorMessage) {
        boolean failed = statusCode != null && statusCode >= 400;
        boolean slow = responseTimeMs != null && responseTimeMs > SLOW_API_THRESHOLD_MS;

        ApiLog apiLog = ApiLog.builder()
                .endpoint(endpoint)
                .method(method)
                .statusCode(statusCode)
                .responseTimeMs(responseTimeMs)
                .requestBody(truncate(requestBody, 5000))
                .responseBody(truncate(responseBody, 5000))
                .ipAddress(ipAddress)
                .userId(userId)
                .failed(failed)
                .errorMessage(errorMessage)
                .build();

        apiLogRepository.save(apiLog);

        // Auto-generate findings for critical failures
        if (failed && statusCode >= 500) {
            findingService.autoCreateFinding(
                    "API",
                    "API Server Error: " + method + " " + endpoint,
                    "HTTP " + statusCode + " error on " + endpoint + ". Error: " + errorMessage,
                    AuditFinding.Severity.HIGH,
                    apiLog.getId().toString()
            );
        }

        if (slow) {
            log.warn("Slow API detected: {} {} took {}ms", method, endpoint, responseTimeMs);
        }
    }

    public Page<ApiLog> getLogs(String endpoint, String method, Integer statusCode,
                                Boolean failed, LocalDateTime from, LocalDateTime to,
                                Pageable pageable) {
        return apiLogRepository.findWithFilters(endpoint, method, statusCode, failed, from, to, pageable);
    }

    public ApiLog getLogById(Long id) {  // ✅ Change UUID to Long
        return apiLogRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("ApiLog", "id", id));
    }

    public List<ApiLog> getSlowEndpoints(LocalDateTime since,
                                         long thresholdMs) {

        return apiLogRepository
                .findByCreatedAtAfterAndResponseTimeMsGreaterThan(
                        since,
                        thresholdMs
                );
    }

    public Map<String, Object> getStats(LocalDateTime since) {
        Map<String, Object> stats = new HashMap<>();

        List<Object[]> endpointStats = apiLogRepository.getEndpointStats(since);
        Map<String, Map<String, Object>> endpointMap = new HashMap<>();
        endpointStats.forEach(row -> {
            Map<String, Object> epStats = new HashMap<>();
            epStats.put("count", row[1]);
            epStats.put("avgResponseTime", row[2]);
            endpointMap.put((String) row[0], epStats);
        });

        List<Object[]> statusCodeStats = apiLogRepository.countByStatusCodeSince(since);
        Map<String, Long> statusMap = new HashMap<>();
        statusCodeStats.forEach(row -> statusMap.put(row[0].toString(), (Long) row[1]));

        long totalRequests = apiLogRepository.countByCreatedAtBetween(since, LocalDateTime.now());
        long failedRequests = apiLogRepository.countFailedSince(since);
        Double avgResponseTime = apiLogRepository.avgResponseTimeSince(since);

        stats.put("endpointStats", endpointMap);
        stats.put("statusCodeDistribution", statusMap);
        stats.put("totalRequests", totalRequests);
        stats.put("failedRequests", failedRequests);
        stats.put("errorRate", totalRequests > 0 ? (failedRequests * 100.0 / totalRequests) : 0);
        stats.put("avgResponseTimeMs", avgResponseTime != null ? avgResponseTime : 0);
        return stats;
    }

    public Object getErrorRateByEndpoint(LocalDateTime since) {

        List<ApiLog> logs = apiLogRepository.findByCreatedAtAfter(since);

        Map<String, Map<String, Object>> result = new HashMap<>();

        Map<String, List<ApiLog>> grouped =
                logs.stream().collect(Collectors.groupingBy(ApiLog::getEndpoint));

        for (Map.Entry<String, List<ApiLog>> entry : grouped.entrySet()) {

            String endpoint = entry.getKey();
            List<ApiLog> endpointLogs = entry.getValue();

            long total = endpointLogs.size();

            long errors = endpointLogs.stream()
                    .filter(log -> log.getStatusCode() >= 400)
                    .count();

            double errorRate = total > 0
                    ? ((double) errors / total) * 100
                    : 0;

            Map<String, Object> stats = new HashMap<>();
            stats.put("totalRequests", total);
            stats.put("errors", errors);
            stats.put("errorRate", errorRate);

            result.put(endpoint, stats);
        }

        return result;
    }

    public Map<String, Object> comparePayloads(String endpoint, String expectedSchema,
                                               String actualPayload) {
        Map<String, Object> result = new HashMap<>();
        // Basic field presence check
        List<String> missingFields = new java.util.ArrayList<>();
        List<String> extraFields = new java.util.ArrayList<>();

        try {
            com.fasterxml.jackson.databind.ObjectMapper mapper =
                    new com.fasterxml.jackson.databind.ObjectMapper();
            Map<?, ?> expected = mapper.readValue(expectedSchema, Map.class);
            Map<?, ?> actual = mapper.readValue(actualPayload, Map.class);

            expected.keySet().forEach(k -> {
                if (!actual.containsKey(k)) missingFields.add(k.toString());
            });
            actual.keySet().forEach(k -> {
                if (!expected.containsKey(k)) extraFields.add(k.toString());
            });
        } catch (Exception e) {
            result.put("error", "Failed to parse payloads: " + e.getMessage());
        }

        result.put("missingFields", missingFields);
        result.put("extraFields", extraFields);
        result.put("hasDiscrepancies", !missingFields.isEmpty() || !extraFields.isEmpty());
        return result;
    }


    private String truncate(String value, int maxLength) {
        if (value == null) return null;
        return value.length() > maxLength ? value.substring(0, maxLength) + "..." : value;
    }
}















//package com.teknowxa.audit.service;
//
//import com.teknowxa.audit.entity.ApiLog;
//import com.teknowxa.audit.entity.AuditFinding;
//import com.teknowxa.audit.exception.ResourceNotFoundException;
//import com.teknowxa.audit.repository.ApiLogRepository;
//import lombok.RequiredArgsConstructor;
//import lombok.extern.slf4j.Slf4j;
//import org.springframework.data.domain.Page;
//import org.springframework.data.domain.Pageable;
//import org.springframework.scheduling.annotation.Async;
//import org.springframework.stereotype.Service;
//import org.springframework.transaction.annotation.Transactional;
//
//import java.util.*;
//import java.util.stream.Collectors;
//import java.time.LocalDateTime;
//
//@Service
//@RequiredArgsConstructor
//@Slf4j
//public class ApiMonitorService {
//
//    private static final long SLOW_API_THRESHOLD_MS = 3000;
//    private static final int ERROR_RATE_THRESHOLD_PERCENT = 20;
//
//    private final ApiLogRepository apiLogRepository;
//    private final FindingService findingService;
//
//    @Async
//    @Transactional
//    public void logApiCall(String endpoint, String method, Integer statusCode,
//                           Long responseTimeMs, String requestBody, String responseBody,
//                           String ipAddress, Long userId, String errorMessage) { // ✅ CHANGED
//
//        boolean failed = statusCode != null && statusCode >= 400;
//        boolean slow   = responseTimeMs != null && responseTimeMs > SLOW_API_THRESHOLD_MS;
//
//        ApiLog apiLog = ApiLog.builder()
//                .endpoint(endpoint)
//                .method(method)
//                .statusCode(statusCode)
//                .responseTimeMs(responseTimeMs)
//                .requestBody(truncate(requestBody, 5000))
//                .responseBody(truncate(responseBody, 5000))
//                .ipAddress(ipAddress)
//                .userId(userId) // ✅ now Long
//                .failed(failed)
//                .errorMessage(errorMessage)
//                .build();
//
//        apiLogRepository.save(apiLog);
//
//        if (failed && statusCode >= 500) {
//            findingService.autoCreateFinding(
//                    "API",
//                    "API Server Error: " + method + " " + endpoint,
//                    "HTTP " + statusCode + " error on " + endpoint + ". Error: " + errorMessage,
//                    AuditFinding.Severity.HIGH,
//                    apiLog.getId().toString()
//            );
//        }
//
//        if (slow) {
//            log.warn("Slow API detected: {} {} took {}ms", method, endpoint, responseTimeMs);
//        }
//    }
//
//    public Page<ApiLog> getLogs(String endpoint, String method, Integer statusCode,
//                                Boolean failed, LocalDateTime from, LocalDateTime to,
//                                Pageable pageable) {
//        return apiLogRepository.findWithFilters(endpoint, method, statusCode, failed, from, to, pageable);
//    }
//
//    public ApiLog getLogById(UUID id) {
//        return apiLogRepository.findById(id)
//                .orElseThrow(() -> new ResourceNotFoundException("ApiLog", "id", id));
//    }
//
//    public List<ApiLog> getSlowEndpoints(LocalDateTime since, long thresholdMs) {
//        return apiLogRepository
//                .findByCreatedAtAfterAndResponseTimeMsGreaterThan(since, thresholdMs);
//    }
//
//    public Map<String, Object> getStats(LocalDateTime since) {
//        Map<String, Object> stats = new HashMap<>();
//
//        List<Object[]> endpointStats = apiLogRepository.getEndpointStats(since);
//        Map<String, Map<String, Object>> endpointMap = new HashMap<>();
//
//        endpointStats.forEach(row -> {
//            Map<String, Object> epStats = new HashMap<>();
//            epStats.put("count", row[1]);
//            epStats.put("avgResponseTime", row[2]);
//            endpointMap.put((String) row[0], epStats);
//        });
//
//        List<Object[]> statusCodeStats = apiLogRepository.countByStatusCodeSince(since);
//        Map<String, Long> statusMap = new HashMap<>();
//
//        statusCodeStats.forEach(row -> statusMap.put(row[0].toString(), (Long) row[1]));
//
//        long totalRequests = apiLogRepository.countByCreatedAtBetween(since, LocalDateTime.now());
//        long failedRequests = apiLogRepository.countFailedSince(since);
//        Double avgResponseTime = apiLogRepository.avgResponseTimeSince(since);
//
//        stats.put("endpointStats", endpointMap);
//        stats.put("statusCodeDistribution", statusMap);
//        stats.put("totalRequests", totalRequests);
//        stats.put("failedRequests", failedRequests);
//        stats.put("errorRate", totalRequests > 0 ? (failedRequests * 100.0 / totalRequests) : 0);
//        stats.put("avgResponseTimeMs", avgResponseTime != null ? avgResponseTime : 0);
//
//        return stats;
//    }
//
//    public Object getErrorRateByEndpoint(LocalDateTime since) {
//
//        List<ApiLog> logs = apiLogRepository.findByCreatedAtAfter(since);
//
//        Map<String, Map<String, Object>> result = new HashMap<>();
//
//        Map<String, List<ApiLog>> grouped =
//                logs.stream().collect(Collectors.groupingBy(ApiLog::getEndpoint));
//
//        for (Map.Entry<String, List<ApiLog>> entry : grouped.entrySet()) {
//
//            String endpoint = entry.getKey();
//            List<ApiLog> endpointLogs = entry.getValue();
//
//            long total = endpointLogs.size();
//
//            long errors = endpointLogs.stream()
//                    .filter(log -> log.getStatusCode() >= 400)
//                    .count();
//
//            double errorRate = total > 0
//                    ? ((double) errors / total) * 100
//                    : 0;
//
//            Map<String, Object> stats = new HashMap<>();
//            stats.put("totalRequests", total);
//            stats.put("errors", errors);
//            stats.put("errorRate", errorRate);
//
//            result.put(endpoint, stats);
//        }
//
//        return result;
//    }
//
//    public Map<String, Object> comparePayloads(String endpoint, String expectedSchema,
//                                               String actualPayload) {
//        Map<String, Object> result = new HashMap<>();
//
//        List<String> missingFields = new ArrayList<>();
//        List<String> extraFields   = new ArrayList<>();
//
//        try {
//            com.fasterxml.jackson.databind.ObjectMapper mapper =
//                    new com.fasterxml.jackson.databind.ObjectMapper();
//
//            Map<?, ?> expected = mapper.readValue(expectedSchema, Map.class);
//            Map<?, ?> actual   = mapper.readValue(actualPayload, Map.class);
//
//            expected.keySet().forEach(k -> {
//                if (!actual.containsKey(k)) missingFields.add(k.toString());
//            });
//
//            actual.keySet().forEach(k -> {
//                if (!expected.containsKey(k)) extraFields.add(k.toString());
//            });
//
//        } catch (Exception e) {
//            result.put("error", "Failed to parse payloads: " + e.getMessage());
//        }
//
//        result.put("missingFields", missingFields);
//        result.put("extraFields", extraFields);
//        result.put("hasDiscrepancies", !missingFields.isEmpty() || !extraFields.isEmpty());
//
//        return result;
//    }
//
//    private String truncate(String value, int maxLength) {
//        if (value == null) return null;
//        return value.length() > maxLength ? value.substring(0, maxLength) + "..." : value;
//    }
//
//
//}

