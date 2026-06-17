package com.teknowxa.audit.repository;

import com.teknowxa.audit.entity.AuditFinding;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Repository
public interface AuditFindingRepository extends JpaRepository<AuditFinding, UUID> {

    long countByStatus(AuditFinding.FindingStatus status);

    @Query("SELECT f.severity, COUNT(f) FROM AuditFinding f GROUP BY f.severity")
    List<Object[]> countOpenBySeverity();

    @Query("SELECT f.module, COUNT(f) FROM AuditFinding f GROUP BY f.module")
    List<Object[]> countOpenByModule();

    @Query("SELECT f.status, COUNT(f) FROM AuditFinding f GROUP BY f.status")
    List<Object[]> countByStatus();

    @Query("SELECT COUNT(f) FROM AuditFinding f WHERE f.severity = :severity AND f.status != :status")
    long countBySeverityAndStatusNot(@Param("severity") AuditFinding.Severity severity,
                                     @Param("status") AuditFinding.FindingStatus status);

    @Query("SELECT f FROM AuditFinding f WHERE f.dueDate < :date AND f.status != :status")
    List<AuditFinding> findByDueDateBeforeAndStatusNot(@Param("date") LocalDateTime date,
                                                       @Param("status") AuditFinding.FindingStatus status);

    @Query("SELECT f FROM AuditFinding f WHERE f.createdAt > :since ORDER BY f.createdAt DESC")
    List<AuditFinding> findTop5ByOrderByCreatedAtDesc();

    @Query("SELECT COUNT(f) FROM AuditFinding f WHERE f.createdAt > :since")
    long countByCreatedAtAfter(@Param("since") LocalDateTime since);

    // ✅ FIXED: Added @Query annotation with proper JPQL
    @Query("SELECT f FROM AuditFinding f WHERE " +
            "(:severity IS NULL OR f.severity = :severity) AND " +
            "(:status IS NULL OR f.status = :status) AND " +
            "(:module IS NULL OR f.module = :module) AND " +
            "(:assignedTo IS NULL OR f.assignedTo = :assignedTo) AND " +
            "(:from IS NULL OR f.createdAt >= :from) AND " +
            "(:to IS NULL OR f.createdAt <= :to)")
    Page<AuditFinding> findWithFilters(
            @Param("severity") AuditFinding.Severity severity,
            @Param("status") AuditFinding.FindingStatus status,
            @Param("module") String module,
            @Param("assignedTo") UUID assignedTo,
            @Param("from") LocalDateTime from,
            @Param("to") LocalDateTime to,
            Pageable pageable);

    @Query("SELECT f.severity AS severity, COUNT(f) AS count FROM AuditFinding f GROUP BY f.severity")
    List<Object[]> getSeverityDistribution();

    // Add this method
    long countBySeverity(AuditFinding.Severity severity);

    @Query("SELECT f.status AS status, COUNT(f) AS count FROM AuditFinding f GROUP BY f.status")
    List<Object[]> getStatusDistribution();

    @Query("SELECT COUNT(f) FROM AuditFinding f WHERE f.severity = 'CRITICAL'")
    long countBySeverityString(@Param("severity") String severity);
}