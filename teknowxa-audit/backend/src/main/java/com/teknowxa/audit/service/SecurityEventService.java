package com.teknowxa.audit.service;

import com.teknowxa.audit.entity.SecurityEvent;
import com.teknowxa.audit.repository.SecurityEventRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class SecurityEventService {

    private final SecurityEventRepository securityEventRepository;

    @Transactional(readOnly = true)
    public List<SecurityEvent> getAllEvents() {
        return securityEventRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Map<String, Object> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("criticalUnresolved", securityEventRepository.countByResolvedFalse());
        stats.put("totalEvents", securityEventRepository.count());
        return stats;
    }

    @Transactional
    public SecurityEvent resolveEvent(Long id, String resolvedBy) {
        SecurityEvent event = securityEventRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Security event not found"));
        event.setResolved(true);
        event.setResolvedAt(LocalDateTime.now());
        event.setResolvedBy(resolvedBy);
        log.info("Security event {} resolved by {}", id, resolvedBy);
        return securityEventRepository.save(event);
    }

    @Transactional(readOnly = true)
    public Map<String, Object> detectThreats() {
        Map<String, Object> threats = new HashMap<>();
        threats.put("suspiciousIps", 0);
        threats.put("detectedAt", LocalDateTime.now());
        return threats;
    }
}