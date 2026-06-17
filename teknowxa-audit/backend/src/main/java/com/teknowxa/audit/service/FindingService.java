package com.teknowxa.audit.service;

import com.teknowxa.audit.entity.AuditFinding;
import com.teknowxa.audit.entity.FindingHistory;
import com.teknowxa.audit.entity.User;
import com.teknowxa.audit.exception.ResourceNotFoundException;
import com.teknowxa.audit.repository.AuditFindingRepository;
import com.teknowxa.audit.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class FindingService {

    private final AuditFindingRepository findingRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    // ─────────────────────────────────────────────────────────
    // CREATE FINDING
    // ─────────────────────────────────────────────────────────

    @Transactional
    public AuditFinding createFinding(
            CreateFindingRequest request,
            UUID createdByUserId) {

        User createdBy =
                userRepository.findById(createdByUserId)
                        .orElse(null);

        AuditFinding finding = AuditFinding.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .severity(request.getSeverity())
                .status(AuditFinding.FindingStatus.OPEN)
                .module(request.getModule())
                .findingType(request.getFindingType())
                .source(
                        request.getSource() != null
                                ? request.getSource()
                                : "MANUAL"
                )
                .recommendation(request.getRecommendation())
                .dueDate(request.getDueDate())
                .createdByUser(createdBy)
                .build();

        if (request.getAssignedToId() != null) {

            User assignee =
                    userRepository.findById(request.getAssignedToId())
                            .orElseThrow(() ->
                                    new ResourceNotFoundException(
                                            "User",
                                            "id",
                                            request.getAssignedToId()
                                    ));

            finding.setAssignedTo(assignee);
        }

        AuditFinding saved =
                findingRepository.save(finding);

        // Notify for HIGH / CRITICAL
        if (saved.getSeverity() == AuditFinding.Severity.CRITICAL
                || saved.getSeverity() == AuditFinding.Severity.HIGH) {

            notificationService.notifyFindingCreated(saved);
        }

        log.info(
                "Finding created: {} [{}]",
                saved.getTitle(),
                saved.getSeverity()
        );

        return saved;
    }

    // ─────────────────────────────────────────────────────────
    // AUTO CREATE
    // ─────────────────────────────────────────────────────────

    @Transactional
    public void autoCreateFinding(
            String module,
            String title,
            String description,
            AuditFinding.Severity severity,
            String referenceId) {

        AuditFinding finding = AuditFinding.builder()
                .title(title)
                .description(description)
                .severity(severity)
                .status(AuditFinding.FindingStatus.OPEN)
                .module(module)
                .source("AUTO_RULE")
                .referenceId(referenceId)
                .build();

        AuditFinding saved =
                findingRepository.save(finding);

        if (severity == AuditFinding.Severity.CRITICAL
                || severity == AuditFinding.Severity.HIGH) {

            notificationService.notifyFindingCreated(saved);
        }
    }

    // ─────────────────────────────────────────────────────────
    // GET FINDINGS
    // ─────────────────────────────────────────────────────────

    public Page<AuditFinding> getFindings(
            AuditFinding.Severity severity,
            AuditFinding.FindingStatus status,
            String module,
            UUID assignedTo,
            LocalDateTime from,
            LocalDateTime to,
            Pageable pageable) {

        return findingRepository.findWithFilters(
                severity,
                status,
                module,
                assignedTo,
                from,
                to,
                pageable
        );
    }

    // ─────────────────────────────────────────────────────────
    // GET BY ID
    // ─────────────────────────────────────────────────────────

    public AuditFinding getFindingById(UUID id) {

        return findingRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Finding",
                                "id",
                                id
                        ));
    }

    // ─────────────────────────────────────────────────────────
    // UPDATE STATUS
    // ─────────────────────────────────────────────────────────

    @Transactional
    public AuditFinding updateStatus(
            UUID id,
            AuditFinding.FindingStatus newStatus,
            String notes,
            String updatedByUsername) {

        AuditFinding finding = getFindingById(id);

        AuditFinding.FindingStatus oldStatus =
                finding.getStatus();

        FindingHistory history = FindingHistory.builder()
                .finding(finding)
                .oldStatus(oldStatus)
                .newStatus(newStatus)
                .comment(notes)
                .changedBy(updatedByUsername)
                .action("STATUS_CHANGE")
                .build();

        finding.getHistory().add(history);

        finding.setStatus(newStatus);

        if (newStatus == AuditFinding.FindingStatus.RESOLVED) {

            finding.setResolvedAt(LocalDateTime.now());
            finding.setResolutionNotes(notes);
        }

        return findingRepository.save(finding);
    }

    // ─────────────────────────────────────────────────────────
    // ASSIGN FINDING
    // ─────────────────────────────────────────────────────────

    @Transactional
    public AuditFinding assignFinding(
            UUID findingId,
            UUID userId) {

        AuditFinding finding =
                getFindingById(findingId);

        User user =
                userRepository.findById(userId)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "User",
                                        "id",
                                        userId
                                ));

        finding.setAssignedTo(user);

        AuditFinding saved =
                findingRepository.save(finding);

        notificationService.notifyFindingAssigned(
                saved,
                user
        );

        return saved;
    }

    // ─────────────────────────────────────────────────────────
    // DASHBOARD STATS
    // ─────────────────────────────────────────────────────────

    public Map<String, Object> getDashboardStats() {

        Map<String, Object> stats =
                new HashMap<>();

        List<Object[]> bySeverity =
                findingRepository.countOpenBySeverity();

        Map<String, Long> severityMap =
                new HashMap<>();

        bySeverity.forEach(row ->
                severityMap.put(
                        row[0].toString(),
                        (Long) row[1]
                )
        );

        List<Object[]> byModule =
                findingRepository.countOpenByModule();

        Map<String, Long> moduleMap =
                new HashMap<>();

        byModule.forEach(row ->
                moduleMap.put(
                        (String) row[0],
                        (Long) row[1]
                )
        );

        List<Object[]> byStatus =
                findingRepository.countByStatus();

        Map<String, Long> statusMap =
                new HashMap<>();

        byStatus.forEach(row ->
                statusMap.put(
                        row[0].toString(),
                        (Long) row[1]
                )
        );

        stats.put("bySeverity", severityMap);
        stats.put("byModule", moduleMap);
        stats.put("byStatus", statusMap);

        stats.put(
                "totalOpen",
                findingRepository.countByStatus(
                        AuditFinding.FindingStatus.OPEN
                )
        );

        stats.put(
                "criticalOpen",
                findingRepository.countBySeverityAndStatusNot(
                        AuditFinding.Severity.CRITICAL,
                        AuditFinding.FindingStatus.CLOSED
                )
        );

        stats.put(
                "overdueCount",
                findingRepository
                        .findByDueDateBeforeAndStatusNot(
                                LocalDateTime.now(),
                                AuditFinding.FindingStatus.RESOLVED
                        ).size()
        );

        return stats;
    }

    // ─────────────────────────────────────────────────────────
    // GET USER ID BY USERNAME
    // ─────────────────────────────────────────────────────────

    public UUID getUserIdByUsername(String username) {

        User user =
                userRepository.findByUsername(username)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "User",
                                        "username",
                                        username
                                ));

        return user.getId();
    }

    // ─────────────────────────────────────────────────────────
    // GET OVERDUE FINDINGS
    // ─────────────────────────────────────────────────────────

    public Page<AuditFinding> getOverdueFindings(
            Pageable pageable) {

        return findingRepository.findAll(pageable);
    }

    // ─────────────────────────────────────────────────────────
    // INNER DTO
    // ─────────────────────────────────────────────────────────

    @lombok.Data
    public static class CreateFindingRequest {

        private String title;

        private String description;

        private AuditFinding.Severity severity;

        private String module;

        private String findingType;

        private String source;

        private String recommendation;

        private LocalDateTime dueDate;

        private UUID assignedToId;

        private String evidenceUrls;
    }
}