package com.teknowxa.audit.dto.request;

import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
public class ExportRequest {
    private String reportType; // USERS, FINDINGS, AUDIT_LOGS, MEDICAL_REPORTS
    private LocalDateTime startDate;
    private LocalDateTime endDate;
    private List<String> columns;
    private String format; // EXCEL, PDF, CSV
}
