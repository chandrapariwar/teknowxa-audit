package com.teknowxa.audit.controller;

import com.teknowxa.audit.service.ReportService;  // ✅ ADD THIS IMPORT
import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.FileSystemResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.File;

@Slf4j
@RestController
@RequestMapping("/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    // ========== CSV ==========
    @GetMapping("/export/{reportType}")
    @Operation(summary = "Export report as CSV")
    public ResponseEntity<FileSystemResource> exportReport(@PathVariable String reportType) {
        try {
            String filePath = reportService.generateCsvReport(reportType);
            File file = new File(filePath);
            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=" + file.getName())
                    .contentType(MediaType.APPLICATION_OCTET_STREAM)
                    .body(new FileSystemResource(file));
        } catch (Exception e) {
            log.error("CSV export failed", e);
            return ResponseEntity.internalServerError().build();
        }
    }

    // ========== PDF ==========
    @GetMapping("/export/pdf/{reportType}")
    @Operation(summary = "Export report as PDF")
    public ResponseEntity<FileSystemResource> exportPdfReport(@PathVariable String reportType) {
        try {
            String filePath = reportService.generatePdfReport(reportType);
            File file = new File(filePath);
            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=" + file.getName())
                    .contentType(MediaType.APPLICATION_PDF)
                    .body(new FileSystemResource(file));
        } catch (Exception e) {
            log.error("PDF export failed", e);
            return ResponseEntity.internalServerError().build();
        }
    }

    // ========== EXCEL ==========
    @GetMapping("/export/excel/{reportType}")
    @Operation(summary = "Export report as Excel")
    public ResponseEntity<FileSystemResource> exportExcelReport(@PathVariable String reportType) {
        try {
            String filePath = reportService.generateExcelReport(reportType);
            File file = new File(filePath);
            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=" + file.getName())
                    .contentType(MediaType.APPLICATION_OCTET_STREAM)
                    .body(new FileSystemResource(file));
        } catch (Exception e) {
            log.error("Excel export failed", e);
            return ResponseEntity.internalServerError().build();
        }
    }

    // ========== SUMMARY ==========
    @GetMapping("/summary")
    @Operation(summary = "Get summary report")
    public ResponseEntity<String> getSummaryReport() {
        return ResponseEntity.ok(reportService.generateSummaryReport());
    }
}