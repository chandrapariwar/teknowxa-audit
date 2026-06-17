package com.teknowxa.audit.repository;

import com.teknowxa.audit.entity.Subscription;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Repository
public interface SubscriptionRepository extends JpaRepository<Subscription, UUID> {  // ✅ Changed String to UUID

    List<Subscription> findByCompanyId(UUID companyId);  // ✅ Changed String to UUID
    List<Subscription> findByStatus(String status);

    @Query("SELECT COALESCE(SUM(s.price), 0) FROM Subscription s WHERE s.status = 'active'")
    Double getTotalMRR();

    @Query("SELECT COUNT(s) FROM Subscription s WHERE s.endDate <= :date AND s.status = 'active'")
    Long countRenewalsDue(LocalDateTime date);

    long countByStatus(String status);
}