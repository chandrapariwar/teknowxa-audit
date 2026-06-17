package com.teknowxa.audit.repository;

import com.teknowxa.audit.entity.AuditLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Repository
public interface AuditLogRepository extends JpaRepository<AuditLog, Long> {  // ✅ Long as ID type

    List<AuditLog> findByModule(String module);

    List<AuditLog> findByAction(AuditLog.AuditAction action);

    List<AuditLog> findByUserId(UUID userId);

    long countByCreatedAtBetween(LocalDateTime from, LocalDateTime to);
}