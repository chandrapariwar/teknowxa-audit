package com.teknowxa.audit.service;

import com.teknowxa.audit.entity.AuditLog;
import com.teknowxa.audit.exception.ResourceNotFoundException;
import com.teknowxa.audit.repository.AuditLogRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuditLogService {

    private final AuditLogRepository auditLogRepository;

    @Async
    @Transactional
    public void log(UUID userId, String username, AuditLog.AuditAction action,
                    String module, String entityType, String entityId,
                    String description, String ipAddress, String userAgent,
                    Object oldValue, Object newValue) {
        try {
            // ✅ Manual creation instead of builder
            AuditLog auditLog = new AuditLog();
            auditLog.setUserId(userId);
            auditLog.setUsername(username);
            auditLog.setAction(action);
            auditLog.setModule(module);
            auditLog.setEntityType(entityType);
            auditLog.setEntityId(entityId);
            auditLog.setDescription(description);
            auditLog.setIpAddress(ipAddress);
            auditLog.setUserAgent(userAgent);
            auditLog.setOldValue(oldValue != null ? oldValue.toString() : null);
            auditLog.setNewValue(newValue != null ? newValue.toString() : null);
            auditLog.setStatus(AuditLog.AuditStatus.SUCCESS);

            auditLogRepository.save(auditLog);
            log.debug("Audit log saved: {} - {}", action, module);
        } catch (Exception e) {
            log.error("Failed to save audit log: {}", e.getMessage());
        }
    }

    @Async
    @Transactional
    public void logLogin(UUID userId, String username, String ipAddress, String userAgent) {
        log(userId, username, AuditLog.AuditAction.LOGIN, "AUTH", "User",
                userId != null ? userId.toString() : null, "User logged in successfully",
                ipAddress, userAgent, null, null);
    }

    @Async
    @Transactional
    public void logLogout(UUID userId, String username, String ipAddress) {
        log(userId, username, AuditLog.AuditAction.LOGOUT, "AUTH", "User",
                userId != null ? userId.toString() : null, "User logged out",
                ipAddress, null, null, null);
    }

    @Async
    @Transactional
    public void logCreate(UUID userId, String username, String module, String entityType,
                          String entityId, String description) {
        log(userId, username, AuditLog.AuditAction.CREATE, module, entityType, entityId,
                description, null, null, null, null);
    }

    @Async
    @Transactional
    public void logUpdate(UUID userId, String username, String module, String entityType,
                          String entityId, String description, Object oldValue, Object newValue) {
        log(userId, username, AuditLog.AuditAction.UPDATE, module, entityType, entityId,
                description, null, null, oldValue, newValue);
    }

    @Async
    @Transactional
    public void logDelete(UUID userId, String username, String module, String entityType,
                          String entityId, String description) {
        log(userId, username, AuditLog.AuditAction.DELETE, module, entityType, entityId,
                description, null, null, null, null);
    }

    public Page<AuditLog> getLogs(String module, String action, String username,
                                  AuditLog.AuditStatus status, LocalDateTime from,
                                  LocalDateTime to, Pageable pageable) {
        // Basic implementation - return all with pagination
        return auditLogRepository.findAll(pageable);
    }

    public AuditLog getLogById(Long id) {  // ✅ Changed to Long
        return auditLogRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("AuditLog", "id", id));
    }

    public Map<String, Object> getStats(LocalDateTime since) {
        Map<String, Object> stats = new HashMap<>();

        // ✅ Simple implementation without complex queries
        long totalLogs = auditLogRepository.count();
        stats.put("total", totalLogs);
        stats.put("since", since);
        stats.put("generatedAt", LocalDateTime.now());

        return stats;
    }

    public Object getTimeline(LocalDateTime from, LocalDateTime to, String granularity) {
        Map<String, Object> response = new HashMap<>();
        response.put("from", from);
        response.put("to", to);
        response.put("granularity", granularity);
        response.put("totalLogs", auditLogRepository.count());
        response.put("generatedAt", LocalDateTime.now().format(DateTimeFormatter.ISO_DATE_TIME));
        return response;
    }
}