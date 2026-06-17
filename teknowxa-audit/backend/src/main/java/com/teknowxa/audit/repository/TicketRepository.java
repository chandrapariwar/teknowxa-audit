package com.teknowxa.audit.repository;

import com.teknowxa.audit.entity.Ticket;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface TicketRepository extends JpaRepository<Ticket, UUID> {  // ✅ String → UUID
    List<Ticket> findByCompanyId(UUID companyId);  // ✅ String → UUID
    List<Ticket> findByStatus(String status);
}