package com.teknowxa.audit.repository;

import com.teknowxa.audit.entity.Revenue;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface RevenueRepository extends JpaRepository<Revenue, String> {

    @Query("SELECT SUM(r.amount) FROM Revenue r WHERE r.status = 'paid'")
    Double sumPaidRevenue();

    List<Revenue> findTop10ByStatusOrderByCreatedAtDesc(String status);
}
