package com.teknowxa.audit.repository;

import com.teknowxa.audit.entity.ApiLog;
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
public interface ApiLogRepository extends JpaRepository<ApiLog, Long> {

    // ========== BASIC COUNT METHODS ==========

    long countByFailedFalse();

    long countByFailedTrue();

    long countByCreatedAtAfter(LocalDateTime dateTime);

    // ========== DATE RANGE METHODS ==========

    @Query("SELECT COUNT(a) FROM ApiLog a WHERE a.createdAt BETWEEN :start AND :end AND a.failed = false")
    long countByCreatedAtBetweenAndFailedFalse(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    @Query("SELECT COUNT(a) FROM ApiLog a WHERE a.createdAt BETWEEN :start AND :end AND a.failed = true")
    long countByCreatedAtBetweenAndFailedTrue(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    @Query("SELECT COUNT(a) FROM ApiLog a WHERE a.createdAt BETWEEN :start AND :end")
    long countByCreatedAtBetween(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    // ========== STATS METHODS ==========

    @Query("SELECT a.endpoint, COUNT(a), AVG(a.responseTimeMs) FROM ApiLog a WHERE a.createdAt > :since GROUP BY a.endpoint")
    List<Object[]> getEndpointStats(@Param("since") LocalDateTime since);

    @Query("SELECT COUNT(DISTINCT a.endpoint) FROM ApiLog a")
    long countDistinctEndpoint();

    @Query("SELECT COALESCE(AVG(a.responseTimeMs), 0) FROM ApiLog a")
    double getAverageResponseTime();

    @Query("SELECT COALESCE(SUM(CASE WHEN a.failed = false THEN 1 ELSE 0 END) * 100.0 / COUNT(a), 100) FROM ApiLog a")
    double getSuccessRate();

    // ========== FILTER METHODS ==========

    @Query("SELECT a FROM ApiLog a WHERE " +
            "(:endpoint IS NULL OR a.endpoint = :endpoint) AND " +
            "(:method IS NULL OR a.method = :method) AND " +
            "(:statusCode IS NULL OR a.statusCode = :statusCode) AND " +
            "(:failed IS NULL OR a.failed = :failed) AND " +
            "(a.createdAt BETWEEN :from AND :to)")
    Page<ApiLog> findWithFilters(@Param("endpoint") String endpoint,
                                 @Param("method") String method,
                                 @Param("statusCode") Integer statusCode,
                                 @Param("failed") Boolean failed,
                                 @Param("from") LocalDateTime from,
                                 @Param("to") LocalDateTime to,
                                 Pageable pageable);

    // ========== SPECIFIC QUERIES ==========

    @Query("SELECT a FROM ApiLog a WHERE a.createdAt > :since AND a.responseTimeMs > :threshold")
    List<ApiLog> findByCreatedAtAfterAndResponseTimeMsGreaterThan(@Param("since") LocalDateTime since,
                                                                  @Param("threshold") long threshold);

    @Query("SELECT a.statusCode, COUNT(a) FROM ApiLog a WHERE a.createdAt > :since GROUP BY a.statusCode")
    List<Object[]> countByStatusCodeSince(@Param("since") LocalDateTime since);

    @Query("SELECT COUNT(a) FROM ApiLog a WHERE a.createdAt > :since AND a.failed = true")
    long countFailedSince(@Param("since") LocalDateTime since);

    @Query("SELECT COALESCE(AVG(a.responseTimeMs), 0) FROM ApiLog a WHERE a.createdAt > :since")
    double avgResponseTimeSince(@Param("since") LocalDateTime since);

    // ========== RECENT LOGS ==========

    List<ApiLog> findTop10ByOrderByCreatedAtDesc();

    List<ApiLog> findByCreatedAtAfter(LocalDateTime since);

    @Query("SELECT a FROM ApiLog a WHERE a.userId = :userId ORDER BY a.createdAt DESC")
    List<ApiLog> findByUserId(@Param("userId") UUID userId);
}