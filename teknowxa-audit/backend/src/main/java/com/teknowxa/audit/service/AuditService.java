package com.teknowxa.audit.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuditService {
    
    public void logAction(String action, String module, String details) {
        log.info("Audit - Action: {}, Module: {}, Details: {}", action, module, details);
    }
    
    public void logError(String error, String module, Exception e) {
        log.error("Audit Error - Module: {}, Error: {}", module, error, e);
    }
    
    // ✅ ADD THIS METHOD
    public void log(String action, String module, String entityId, Object oldValue, 
                    String eventType, String status, String description) {
        log.info("Audit - Action: {}, Module: {}, EntityId: {}, EventType: {}, Status: {}, Description: {}", 
            action, module, entityId, eventType, status, description);
    }
}