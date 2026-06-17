package com.teknowxa.audit.entity;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "audit_rules")
@Data
public class AuditRule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private UUID id;

    @Column(nullable = false)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String module;

    @Column(name = "resource_type")
    private String resourceType;  // ✅ ADD THIS FIELD

    @Column(columnDefinition = "TEXT")
    private String condition;

    private String action;

    private Integer threshold;

    @Column(name = "time_window_minutes")
    private Integer timeWindowMinutes;

    private String severity;

    private Boolean active = true;

    @Column(name = "execution_count")
    private Integer executionCount = 0;

    @Column(name = "findings_generated")
    private Integer findingsGenerated = 0;

    @Column(name = "last_executed_at")
    private LocalDateTime lastExecutedAt;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp  // ✅ ADD THIS
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @Column(name = "violation_message", columnDefinition = "TEXT")
    private String violationMessage;

    public boolean isActive() {
        return active != null && active;
    }

    public String getViolationMessage() {
        return violationMessage != null ? violationMessage : description;
    }
}