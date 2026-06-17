package com.teknowxa.audit.entity;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "audit_findings", indexes = {
    @Index(name = "idx_findings_severity",   columnList = "severity"),
    @Index(name = "idx_findings_status",     columnList = "status"),
    @Index(name = "idx_findings_module",     columnList = "module"),
    @Index(name = "idx_findings_assigned_to",columnList = "assigned_to")
})
@EntityListeners(AuditingEntityListener.class)
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class AuditFinding {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "title", nullable = false, length = 255)
    private String title;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "severity", nullable = false, length = 20)
    @Enumerated(EnumType.STRING)
    private Severity severity;  // CRITICAL, HIGH, MEDIUM, LOW, INFO

    @Column(name = "status", nullable = false, length = 30)
    @Enumerated(EnumType.STRING)
    private FindingStatus status;  // OPEN, IN_PROGRESS, RESOLVED, CLOSED, REOPENED

    @Column(name = "module", nullable = false, length = 50)
    private String module;  // IT_AUDIT, MEDICAL, SECURITY, API, HR, FINANCE

    @Column(name = "finding_type", length = 100)
    private String findingType;

    @Column(name = "source", length = 100)
    private String source;  // MANUAL, AUTO_RULE, API_MONITOR, SECURITY_SCAN

    @Column(name = "reference_id", length = 100)
    private String referenceId;  // ID of related entity (api_log_id, security_event_id, etc.)

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "assigned_to")
    private User assignedTo;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "created_by_user")
    private User createdByUser;

    @Column(name = "due_date")
    private LocalDateTime dueDate;

    @Column(name = "resolved_at")
    private LocalDateTime resolvedAt;

    @Column(name = "resolution_notes", columnDefinition = "TEXT")
    private String resolutionNotes;

    @Column(name = "risk_score")
    private Integer riskScore;  // 0-100

    @Column(name = "recommendation", columnDefinition = "TEXT")
    private String recommendation;

    @Column(name = "evidence_urls", columnDefinition = "TEXT")
    private String evidenceUrls;  // JSON array of file URLs

    @Builder.Default
    @OneToMany(mappedBy = "finding", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<FindingHistory> history = new ArrayList<>();

    @CreatedDate
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public enum Severity {
        CRITICAL, HIGH, MEDIUM, LOW, INFO
    }

    public enum FindingStatus {
        OPEN, IN_PROGRESS, RESOLVED, CLOSED, REOPENED
    }
}