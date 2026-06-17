package com.teknowxa.audit.service;

import com.teknowxa.audit.entity.MedicalReportStatus;
import com.teknowxa.audit.entity.MedicalReport;
import com.teknowxa.audit.repository.MedicalReportRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class MedicalReportService {

    private final MedicalReportRepository medicalReportRepository;
    private final AuditService auditService;

    private final String UPLOAD_DIR = "uploads/medical-reports/";

    public MedicalReport uploadReport(MultipartFile file, String patientId) {
        try {
            Path uploadPath = Paths.get(UPLOAD_DIR);
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            String fileName = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
            Path filePath = uploadPath.resolve(fileName);
            Files.copy(file.getInputStream(), filePath);

            MedicalReport report = new MedicalReport();
            report.setPatientId(patientId);
            report.setFileName(file.getOriginalFilename());
            report.setFileUrl(filePath.toString());
            report.setFileSize(file.getSize());
            report.setStatus(MedicalReportStatus.PENDING);
            report.setUploadedBy(getCurrentUser());
            report.setCreatedAt(LocalDateTime.now());

            validateReport(report);

            MedicalReport saved = medicalReportRepository.save(report);

            auditService.log("UPLOAD_MEDICAL_REPORT", "MEDICAL", String.valueOf(saved.getId()),
                    null, saved.getFileName(), "SUCCESS", "Medical report uploaded");

            return saved;

        } catch (IOException e) {
            log.error("Failed to upload medical report", e);
            throw new RuntimeException("Failed to upload file", e);
        }
    }

    private void validateReport(MedicalReport report) {
        report.setStatus(MedicalReportStatus.VALIDATED);
    }

    public List<MedicalReport> getAllReports() {
        return medicalReportRepository.findAll();
    }


    public MedicalReport getReportById(Long id) {
        return medicalReportRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Report not found"));
    }

    public long countWithDiscrepanciesSince(LocalDateTime windowStart) {
        return medicalReportRepository.countByStatusAndCreatedAtAfter(
                MedicalReportStatus.DISCREPANCY_FOUND, windowStart);
    }

    private String getCurrentUser() {
        try {
            return org.springframework.security.core.context.SecurityContextHolder
                    .getContext().getAuthentication().getName();
        } catch (Exception e) {
            return "SYSTEM";
        }
    }
}