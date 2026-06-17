package com.teknowxa.audit.controller;

import com.teknowxa.audit.dto.request.ExportRequest;
import com.teknowxa.audit.dto.response.ApiResponse;
import com.teknowxa.audit.service.ReportExportService;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;

@RestController
@RequestMapping("/api/v1/reports/export")
@RequiredArgsConstructor
public class ReportExportController {

    private final ReportExportService reportExportService;

    @PostMapping("/excel")
    @PreAuthorize("hasAuthority('reports:export')")
    public void exportToExcel(@RequestBody ExportRequest request, HttpServletResponse response) throws IOException {
        byte[] excelData = reportExportService.exportToExcel(request);

        response.setContentType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename=report_" + System.currentTimeMillis() + ".xlsx");
        response.getOutputStream().write(excelData);
    }

    @PostMapping("/pdf")
    @PreAuthorize("hasAuthority('reports:export')")
    public void exportToPdf(@RequestBody ExportRequest request, HttpServletResponse response) throws IOException {
        byte[] pdfData = reportExportService.exportToPdf(request);

        response.setContentType("application/pdf");
        response.setHeader("Content-Disposition", "attachment; filename=report_" + System.currentTimeMillis() + ".pdf");
        response.getOutputStream().write(pdfData);
    }

    @PostMapping("/csv")
    @PreAuthorize("hasAuthority('reports:export')")
    public void exportToCsv(@RequestBody ExportRequest request, HttpServletResponse response) throws IOException {
        byte[] csvData = reportExportService.exportToCsv(request);

        response.setContentType("text/csv");
        response.setHeader("Content-Disposition", "attachment; filename=report_" + System.currentTimeMillis() + ".csv");
        response.getOutputStream().write(csvData);
    }
}
