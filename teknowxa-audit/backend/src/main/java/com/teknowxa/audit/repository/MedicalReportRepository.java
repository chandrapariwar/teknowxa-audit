package com.teknowxa.audit.repository;

import com.teknowxa.audit.entity.MedicalReport;
import com.teknowxa.audit.entity.MedicalReportStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface MedicalReportRepository extends JpaRepository<MedicalReport, Long> {

    List<MedicalReport> findByPatientId(String patientId);

    List<MedicalReport> findByStatus(MedicalReportStatus status);

    // ✅ FIXED: Make sure this returns long (not Long)
    @Query("SELECT COUNT(m) FROM MedicalReport m WHERE m.status = :status AND m.createdAt >= :since")
    long countByStatusAndCreatedAtAfter(@Param("status") MedicalReportStatus status, @Param("since") LocalDateTime since);
}