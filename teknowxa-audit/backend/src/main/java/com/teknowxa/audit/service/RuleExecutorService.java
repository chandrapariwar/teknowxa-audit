package com.teknowxa.audit.service;

import com.teknowxa.audit.entity.AuditFinding;
import com.teknowxa.audit.entity.AuditRule;
import com.teknowxa.audit.repository.AuditRuleRepository;
import com.teknowxa.audit.repository.SecurityEventRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class RuleExecutorService {
    
    private final AuditRuleRepository auditRuleRepository;
    private final SecurityEventRepository securityEventRepository;
    private final FindingService findingService;
    private final NotificationService notificationService;
    
    @Scheduled(fixedDelay = 60000)
    public void executeRules() {
        List<AuditRule> activeRules = auditRuleRepository.findByActiveTrue();
        
        for (AuditRule rule : activeRules) {
            try {
                boolean conditionMet = evaluateCondition(rule);
                
                if (conditionMet) {
                    executeAction(rule);
                    rule.setExecutionCount(rule.getExecutionCount() + 1);
                    rule.setLastExecutedAt(LocalDateTime.now());
                    auditRuleRepository.save(rule);
                }
            } catch (Exception e) {
                log.error("Failed to execute rule: {}", rule.getName(), e);
            }
        }
    }
    
    private boolean evaluateCondition(AuditRule rule) {
        // ✅ FIXED: Use the correct repository method
        if ("FAILED_LOGINS > 5".equals(rule.getCondition())) {
            long failedLogins = securityEventRepository
                .countByEventTypeAndCreatedAtAfter("FAILED_LOGIN", LocalDateTime.now().minusMinutes(15));
            return failedLogins > 5;
        }
        return false;
    }
    
    // FIXED: Updated executeAction method to use CreateFindingRequest
    private void executeAction(AuditRule rule) {
        // ✅ Create using CreateFindingRequest (inner class)
        FindingService.CreateFindingRequest request = new FindingService.CreateFindingRequest();
        request.setTitle("Rule triggered: " + rule.getName());
        request.setDescription(rule.getDescription());
        request.setSeverity(AuditFinding.Severity.valueOf(rule.getSeverity()));
        request.setModule(rule.getModule());
        request.setFindingType("AUTO_RULE");
        request.setSource("RULE_ENGINE");
        
        // Get current user ID (temporary - replace with actual user ID from context)
        UUID currentUserId = UUID.randomUUID();
        
        // Call createFinding with request and userId
        findingService.createFinding(request, currentUserId);
        rule.setFindingsGenerated(rule.getFindingsGenerated() + 1);
        
        // Send notification
        notificationService.sendNotification(1L, "Rule Alert", 
            "Rule triggered: " + rule.getName(), rule.getSeverity());
    }
}