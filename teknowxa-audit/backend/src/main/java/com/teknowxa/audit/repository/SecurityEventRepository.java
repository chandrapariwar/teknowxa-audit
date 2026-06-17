package com.teknowxa.audit.repository;

import com.teknowxa.audit.entity.SecurityEvent;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface SecurityEventRepository extends JpaRepository<SecurityEvent, Long> {
    
    Page<SecurityEvent> findBySeverity(String severity, Pageable pageable);
    
    Page<SecurityEvent> findByResolvedFalse(Pageable pageable);
    
    @Query("SELECT s FROM SecurityEvent s WHERE s.createdAt BETWEEN :startDate AND :endDate")
    Page<SecurityEvent> findByDateRange(@Param("startDate") LocalDateTime startDate,
                                         @Param("endDate") LocalDateTime endDate,
                                         Pageable pageable);
    
    @Query("SELECT s.eventType, COUNT(s) FROM SecurityEvent s WHERE s.createdAt > :since GROUP BY s.eventType")
    List<Object[]> countByEventTypeSince(@Param("since") LocalDateTime since);
    
    // ✅ ADDED: Count by event type and date
    @Query("SELECT COUNT(s) FROM SecurityEvent s WHERE s.eventType = :eventType AND s.createdAt > :since")
    long countByEventTypeAndCreatedAtAfter(@Param("eventType") String eventType, @Param("since") LocalDateTime since);
    
    // ✅ ADDED: Count critical unresolved events
    @Query("SELECT COUNT(s) FROM SecurityEvent s WHERE s.severity = 'CRITICAL' AND s.resolved = false")
    Long countCriticalUnresolved();
    
    // ✅ ADDED: Method to count all unresolved events (simpler alternative)
    long countByResolvedFalse();
    
    @Query("SELECT s FROM SecurityEvent s WHERE s.ipAddress = :ipAddress AND s.createdAt > :since")
    List<SecurityEvent> findRecentByIp(@Param("ipAddress") String ipAddress, 
                                        @Param("since") LocalDateTime since);
}