package com.teknowxa.audit.entity;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "finding_history")
@EntityListeners(AuditingEntityListener.class)
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class FindingHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "finding_id", nullable = false)
    private AuditFinding finding;

    @Column(name = "changed_by", length = 100)
    private String changedBy;

    @Column(name = "old_status", length = 30)
    @Enumerated(EnumType.STRING)
    private AuditFinding.FindingStatus oldStatus;

    @Column(name = "new_status", length = 30)
    @Enumerated(EnumType.STRING)
    private AuditFinding.FindingStatus newStatus;

    @Column(name = "comment", columnDefinition = "TEXT")
    private String comment;

    @Column(name = "action", length = 100)
    private String action;  // STATUS_CHANGE, ASSIGNED, EVIDENCE_ADDED, COMMENT_ADDED

    @CreatedDate
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
}