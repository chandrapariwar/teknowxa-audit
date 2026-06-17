package com.teknowxa.audit.repository;

import com.teknowxa.audit.entity.AiRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Repository
public interface AiRequestRepository extends JpaRepository<AiRequest, UUID> {

    @Query("SELECT COUNT(a) FROM AiRequest a WHERE a.createdAt >= :since")
    long countAiRequestsInLast24h(LocalDateTime since);

    @Query("SELECT SUM(a.cost) FROM AiRequest a WHERE a.createdAt >= :since AND a.status = 'SUCCESS'")
    Double getTotalCostInLast24h(LocalDateTime since);

    @Query("SELECT a.model, COUNT(a), SUM(a.tokensUsed), AVG(a.responseTimeMs) " +
            "FROM AiRequest a WHERE a.createdAt >= :since GROUP BY a.model")
    List<Object[]> getAiModelStats(LocalDateTime since);

    List<AiRequest> findTop10ByOrderByCreatedAtDesc();
}