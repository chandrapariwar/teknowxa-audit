package com.teknowxa.audit.service;

import com.teknowxa.audit.entity.AuditLog;
import com.teknowxa.audit.entity.AuditRule;
import com.teknowxa.audit.repository.AuditRuleRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;
import java.util.regex.Pattern;

@Service
@RequiredArgsConstructor
@Slf4j
public class RulesEngineService {

    private final AuditRuleRepository ruleRepository;

    private final Map<String, Pattern> patternCache = new HashMap<>();

    // =====================================================
    // CORE RULE EVALUATION METHODS
    // =====================================================

    public List<String> evaluateRules(AuditLog auditLog) {
        List<String> violations = new ArrayList<>();
        List<AuditRule> activeRules = ruleRepository.findByActiveTrue();

        for (AuditRule rule : activeRules) {
            if (evaluateCondition(auditLog, rule.getCondition())) {
                violations.add(rule.getViolationMessage());
                triggerAlert(rule, auditLog);
            }
        }
        return violations;
    }

    private boolean evaluateCondition(AuditLog auditLog, String condition) {
        if (condition == null || condition.isEmpty()) {
            return false;
        }
        try {
            String[] parts = condition.split("\\s+");
            if (parts.length < 3) {
                return false;
            }
            String fieldName = parts[0];
            String operator = parts[1];
            String expectedValue = parts[2].replace("'", "");
            Object actualValue = getFieldValue(auditLog, fieldName);
            if (actualValue == null) {
                return false;
            }
            return evaluateOperator(actualValue.toString(), operator, expectedValue);
        } catch (Exception e) {
            log.error("Error evaluating condition: {}", condition, e);
            return false;
        }
    }

    private Object getFieldValue(AuditLog auditLog, String fieldName) {
        switch (fieldName) {
            case "action": return auditLog.getAction();
            case "resourceType": return auditLog.getResourceType();
            case "resourceId": return auditLog.getResourceId();
            case "userId": return auditLog.getUserId();
            case "status": return auditLog.getStatus();
            case "severity": return auditLog.getSeverity();
            default: return null;
        }
    }

    private boolean evaluateOperator(String actual, String operator, String expected) {
        switch (operator) {
            case "==": case "=": return actual.equals(expected);
            case "!=": case "<>": return !actual.equals(expected);
            case "contains": return actual.toLowerCase().contains(expected.toLowerCase());
            case "startsWith": return actual.toLowerCase().startsWith(expected.toLowerCase());
            case "endsWith": return actual.toLowerCase().endsWith(expected.toLowerCase());
            case "matches":
                Pattern pattern = patternCache.computeIfAbsent(expected, Pattern::compile);
                return pattern.matcher(actual).matches();
            default: return false;
        }
    }

    private void triggerAlert(AuditRule rule, AuditLog auditLog) {
        log.warn("RULE VIOLATION: Rule '{}' violated by audit log ID: {}, User: {}, Message: {}",
                rule.getName(), auditLog.getId(), auditLog.getUserId(), rule.getViolationMessage());
    }

    public List<String> evaluateRulesAsync(AuditLog auditLog) {
        return evaluateRules(auditLog);
    }

    public boolean validateCondition(String condition) {
        if (condition == null || condition.isEmpty()) {
            return false;
        }
        try {
            String[] parts = condition.split("\\s+");
            if (parts.length < 3) {
                return false;
            }
            String fieldName = parts[0];
            if (!isValidFieldName(fieldName)) {
                return false;
            }
            String operator = parts[1];
            return isValidOperator(operator);
        } catch (Exception e) {
            return false;
        }
    }

    private boolean isValidFieldName(String fieldName) {
        return fieldName != null && (
                fieldName.equals("action") ||
                        fieldName.equals("resourceType") ||
                        fieldName.equals("resourceId") ||
                        fieldName.equals("userId") ||
                        fieldName.equals("status") ||
                        fieldName.equals("severity")
        );
    }

    private boolean isValidOperator(String operator) {
        return operator != null && (
                operator.equals("==") || operator.equals("=") ||
                        operator.equals("!=") || operator.equals("<>") ||
                        operator.equals("contains") || operator.equals("startsWith") ||
                        operator.equals("endsWith") || operator.equals("matches")
        );
    }

    public Map<String, Object> executeRule(Long ruleId, AuditLog auditLog) {
        Map<String, Object> result = new HashMap<>();
        AuditRule rule = ruleRepository.findById(ruleId).orElse(null);
        if (rule == null) {
            result.put("success", false);
            result.put("message", "Rule not found");
            return result;
        }
        boolean violated = evaluateCondition(auditLog, rule.getCondition());
        result.put("success", true);
        result.put("violated", violated);
        result.put("message", violated ? rule.getViolationMessage() : "No violation");
        if (violated) {
            triggerAlert(rule, auditLog);
        }
        return result;
    }

    // =====================================================
    // CRUD OPERATIONS FOR RULES
    // =====================================================

    public List<AuditRule> getRules(String module, Pageable pageable) {
        if (module != null && !module.isEmpty()) {
            return ruleRepository.findByModule(module, pageable).getContent();
        }
        return ruleRepository.findAll(pageable).getContent();
    }

    public AuditRule findById(Long id) {
        return ruleRepository.findById(id).orElse(null);
    }

    public AuditRule createRule(AuditRule rule) {
        rule.setCreatedAt(LocalDateTime.now());
        rule.setUpdatedAt(LocalDateTime.now());
        rule.setActive(rule.getActive() != null ? rule.getActive() : true);
        if (rule.getExecutionCount() == null) {
            rule.setExecutionCount(0);
        }
        return ruleRepository.save(rule);
    }

    public AuditRule updateRule(Long id, AuditRule ruleDetails) {
        AuditRule rule = ruleRepository.findById(id).orElse(null);
        if (rule != null) {
            rule.setName(ruleDetails.getName());
            rule.setDescription(ruleDetails.getDescription());
            rule.setCondition(ruleDetails.getCondition());
            rule.setViolationMessage(ruleDetails.getViolationMessage());
            rule.setSeverity(ruleDetails.getSeverity());
            rule.setResourceType(ruleDetails.getResourceType());
            rule.setActive(ruleDetails.getActive());
            rule.setUpdatedAt(LocalDateTime.now());
            return ruleRepository.save(rule);
        }
        return null;
    }

    public AuditRule toggleRule(Long id, boolean active) {
        AuditRule rule = ruleRepository.findById(id).orElse(null);
        if (rule != null) {
            rule.setActive(active);
            rule.setUpdatedAt(LocalDateTime.now());
            return ruleRepository.save(rule);
        }
        return null;
    }

    public void removeRule(Long id) {
        ruleRepository.deleteById(id);
        log.info("Rule deleted with ID: {}", id);
    }

    public void executeAllActiveRules() {
        List<AuditRule> activeRules = ruleRepository.findByActiveTrue();
        log.info("Executing {} active rules", activeRules.size());

        for (AuditRule rule : activeRules) {
            try {
                log.info("Executing rule: {}", rule.getName());
                int currentCount = rule.getExecutionCount() != null ? rule.getExecutionCount() : 0;
                rule.setExecutionCount(currentCount + 1);
                rule.setLastExecutedAt(LocalDateTime.now());
                ruleRepository.save(rule);
            } catch (Exception e) {
                log.error("Error executing rule: {}", rule.getName(), e);
            }
        }
    }

    public Map<String, Object> getRuleStats(Long ruleId) {
        Map<String, Object> stats = new HashMap<>();
        AuditRule rule = ruleRepository.findById(ruleId).orElse(null);

        if (rule != null) {
            stats.put("id", rule.getId());
            stats.put("name", rule.getName());
            stats.put("executionCount", rule.getExecutionCount() != null ? rule.getExecutionCount() : 0);
            stats.put("lastExecutedAt", rule.getLastExecutedAt());
            stats.put("active", rule.getActive());
            stats.put("severity", rule.getSeverity());
        }
        return stats;
    }
}