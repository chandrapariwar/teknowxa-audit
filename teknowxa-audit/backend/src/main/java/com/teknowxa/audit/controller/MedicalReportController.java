package com.teknowxa.audit.controller;

import com.teknowxa.audit.entity.MedicalReport;
import com.teknowxa.audit.service.MedicalReportService;
import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;

@RestController
@RequestMapping("/api/v1/medical")  // ✅ FIXED - added /api/v1
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class MedicalReportController {

    private final MedicalReportService medicalReportService;

    @PostMapping("/upload")
    @Operation(summary = "Upload medical report")
    public ResponseEntity<MedicalReport> uploadReport(
            @RequestParam("file") MultipartFile file,
            @RequestParam("patientId") String patientId) {
        return ResponseEntity.ok(medicalReportService.uploadReport(file, patientId));
    }

    @GetMapping("/reports")
    @Operation(summary = "Get all medical reports")
    public ResponseEntity<List<MedicalReport>> getAllReports() {
        return ResponseEntity.ok(medicalReportService.getAllReports());
    }

    @GetMapping("/reports/{id}")
    @Operation(summary = "Get medical report by ID")
    public ResponseEntity<MedicalReport> getReportById(@PathVariable Long id) {
        return ResponseEntity.ok(medicalReportService.getReportById(id));
    }
}