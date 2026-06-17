package com.teknowxa.audit.service;

import com.teknowxa.audit.dto.request.ExportRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
@Slf4j
public class ReportExportService {

    public byte[] exportToExcel(ExportRequest request) throws IOException {
        // Simplified for now
        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
        outputStream.write(("Report: " + request.getReportType() + " generated at " + LocalDateTime.now()).getBytes());
        return outputStream.toByteArray();
    }

    public byte[] exportToPdf(ExportRequest request) throws IOException {
        // Simplified for now
        return ("PDF Report: " + request.getReportType()).getBytes();
    }

    public byte[] exportToCsv(ExportRequest request) {
        // Simplified for now
        return ("CSV Report: " + request.getReportType()).getBytes();
    }
}