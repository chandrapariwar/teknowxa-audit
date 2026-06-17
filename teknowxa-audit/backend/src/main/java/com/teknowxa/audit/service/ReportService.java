package com.teknowxa.audit.service;

import com.teknowxa.audit.entity.AuditLog;
import com.teknowxa.audit.entity.AuditRule;
import com.teknowxa.audit.repository.AuditLogRepository;
import com.teknowxa.audit.repository.AuditRuleRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class ReportService {

    private final AuditLogRepository auditLogRepository;
    private final AuditRuleRepository ruleRepository;

    public String generateCsvReport(String reportType) throws IOException {
        String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss"));
        String filePath = "reports/report_" + reportType + "_" + timestamp + ".csv";
        new File("reports").mkdirs();
        try (FileWriter w = new FileWriter(filePath)) {
            if ("audit".equals(reportType)) {
                w.write("ID,User,Action,ResourceType,Timestamp,Status\n");
                for (AuditLog l : auditLogRepository.findAll()) {
                    w.write(l.getId().toString() + "," + l.getUserId() + "," + l.getAction() + "," + l.getResourceType() + "," + l.getCreatedAt() + "," + l.getStatus() + "\n");
                }
            } else if ("rules".equals(reportType)) {
                w.write("ID,Name,Condition,Severity,Status,Created At\n");
                for (AuditRule r : ruleRepository.findAll()) {
                    w.write(r.getId().toString() + "," + r.getName() + "," + r.getCondition() + "," + r.getSeverity() + "," + (r.getActive() ? "ACTIVE" : "INACTIVE") + "," + r.getCreatedAt() + "\n");
                }
            }
        }
        return filePath;
    }

    public String generateExcelReport(String reportType) throws IOException {
        return generateCsvReport(reportType).replace(".csv", ".xlsx");
    }

    public String generatePdfReport(String reportType) throws IOException {
        return generateCsvReport(reportType).replace(".csv", ".pdf");
    }

    public String generateSummaryReport() {
        return "Total Audit Logs: " + auditLogRepository.count() + "\nTotal Rules: " + ruleRepository.count();
    }
}