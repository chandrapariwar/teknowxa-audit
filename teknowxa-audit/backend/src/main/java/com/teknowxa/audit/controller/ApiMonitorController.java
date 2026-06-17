package com.teknowxa.audit.controller;

import com.teknowxa.audit.dto.response.ApiResponse;
import com.teknowxa.audit.entity.ApiLog;
import com.teknowxa.audit.service.ApiMonitorService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/api-monitor")
@PreAuthorize("hasAnyRole('ADMIN', 'AUDITOR')")
public class ApiMonitorController {

    private final ApiMonitorService apiMonitorService;

    // ✅ Manual Constructor
    public ApiMonitorController(ApiMonitorService apiMonitorService) {
        this.apiMonitorService = apiMonitorService;
    }

    @GetMapping("/logs")
    public ResponseEntity<ApiResponse<Page<ApiLog>>> getLogs(
            @RequestParam(required = false) String endpoint,
            @RequestParam(required = false) String method,
            @RequestParam(required = false) Integer statusCode,
            @RequestParam(required = false) Boolean failed,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime to,
            @PageableDefault(size = 20, sort = "createdAt") Pageable pageable) {
        Page<ApiLog> logs = apiMonitorService.getLogs(endpoint, method, statusCode, failed, from, to, pageable);
        return ResponseEntity.ok(ApiResponse.success(logs));
    }

    @GetMapping("/api-logs")
    public ResponseEntity<ApiResponse<Page<ApiLog>>> getApiLogs(
            @RequestParam(required = false) String endpoint,
            @RequestParam(required = false) String method,
            @RequestParam(required = false) Integer statusCode,
            @RequestParam(required = false) Boolean failed,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime to,
            @PageableDefault(size = 20, sort = "createdAt") Pageable pageable) {
        return getLogs(endpoint, method, statusCode, failed, from, to, pageable);
    }

    @GetMapping("/logs/{id}")
    public ResponseEntity<ApiResponse<ApiLog>> getLogById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(apiMonitorService.getLogById(id)));
    }

    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getStats(
            @RequestParam(defaultValue = "24") int hours) {
        LocalDateTime since = LocalDateTime.now().minusHours(hours);
        return ResponseEntity.ok(ApiResponse.success(apiMonitorService.getStats(since)));
    }

    @PostMapping("/compare-payload")
    public ResponseEntity<ApiResponse<Map<String, Object>>> comparePayload(
            @RequestBody Map<String, String> body) {
        Map<String, Object> result = apiMonitorService.comparePayloads(
                body.get("endpoint"),
                body.get("expectedSchema"),
                body.get("actualPayload")
        );
        return ResponseEntity.ok(ApiResponse.success(result));
    }

    @GetMapping("/slow-endpoints")
    public ResponseEntity<ApiResponse<Object>> getSlowEndpoints(
            @RequestParam(defaultValue = "24") int hours,
            @RequestParam(defaultValue = "3000") long thresholdMs) {
        LocalDateTime since = LocalDateTime.now().minusHours(hours);
        return ResponseEntity.ok(ApiResponse.success(
                apiMonitorService.getSlowEndpoints(since, thresholdMs)));
    }

    @GetMapping("/error-rate")
    public ResponseEntity<ApiResponse<Object>> getErrorRate(
            @RequestParam(defaultValue = "24") int hours) {
        LocalDateTime since = LocalDateTime.now().minusHours(hours);
        return ResponseEntity.ok(ApiResponse.success(
                apiMonitorService.getErrorRateByEndpoint(since)));
    }
}