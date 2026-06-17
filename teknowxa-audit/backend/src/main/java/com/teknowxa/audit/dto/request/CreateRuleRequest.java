package com.teknowxa.audit.dto.request;

import com.teknowxa.audit.entity.AuditRule;
import lombok.Data;

@Data
public class CreateRuleRequest {

    private String ruleName;
    private String ruleType;
    private String expression;
    private boolean active;
    private String description;
    private String module;
    private String severity;
    private Integer threshold;
    private Integer timeWindowMinutes;

    public AuditRule toEntity() {
        // ✅ FIXED: Create manually instead of builder
        AuditRule rule = new AuditRule();
        rule.setName(this.ruleName);
        rule.setActive(this.active);
        rule.setDescription(this.description);
        rule.setModule(this.module);
        rule.setSeverity(this.severity);
        rule.setThreshold(this.threshold);
        rule.setTimeWindowMinutes(this.timeWindowMinutes);
        return rule;
    }
}