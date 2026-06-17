package com.teknowxa.audit.repository;

import com.teknowxa.audit.entity.AuditRule;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AuditRuleRepository extends JpaRepository<AuditRule, Long> {

    List<AuditRule> findByActiveTrue();

    Page<AuditRule> findByModule(String module, Pageable pageable);

    List<AuditRule> findBySeverity(String severity);

    List<AuditRule> findByActiveTrueAndSeverity(String severity);

    boolean existsByName(String name);

    // ✅ ADD THESE METHODS
    long countByActiveTrue();

    long countByActiveFalse();

    @Query("SELECT COALESCE(SUM(r.executionCount), 0) FROM AuditRule r")
    long getTotalExecutionCount();

    @Query("SELECT COALESCE(SUM(r.findingsGenerated), 0) FROM AuditRule r")
    long getTotalFindingsGenerated();
}