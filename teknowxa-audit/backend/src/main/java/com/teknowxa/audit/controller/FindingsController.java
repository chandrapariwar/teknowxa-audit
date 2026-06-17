package com.teknowxa.audit.controller;

import com.teknowxa.audit.dto.response.ApiResponse;
import com.teknowxa.audit.entity.Finding;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/findings")
public class FindingsController {

    @GetMapping
    public ResponseEntity<ApiResponse<List<Finding>>> getAllFindings() {
        return ResponseEntity.ok(ApiResponse.success(List.of()));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Finding>> createFinding(@RequestBody Finding finding) {
        return ResponseEntity.ok(ApiResponse.success(finding));
    }
}