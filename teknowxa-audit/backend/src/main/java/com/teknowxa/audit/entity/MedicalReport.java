package com.teknowxa.audit.entity;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;
import java.util.UUID;

import com.teknowxa.audit.entity.MedicalReportStatus;


@Entity
@Table(name = "medical_reports")
@Data
public class MedicalReport {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private UUID id;
    
    @Column(nullable = false)
    private String patientId;
    
    private String reportType;
    private LocalDateTime reportDate;
    private String fileName;
    private String fileUrl;
    private Long fileSize;
    
    @Enumerated(EnumType.STRING)
    private MedicalReportStatus status;  // ✅ Import from separate file
    
    @Column(columnDefinition = "TEXT")
    private String extractedText;
    
    @Column(columnDefinition = "TEXT")
    private String extractedData;
    
    @Column(columnDefinition = "TEXT")
    private String discrepancies;
    
    private String uploadedBy;
    private String reviewedBy;
    private String reviewNotes;
    
    @CreationTimestamp
    private LocalDateTime createdAt;
}