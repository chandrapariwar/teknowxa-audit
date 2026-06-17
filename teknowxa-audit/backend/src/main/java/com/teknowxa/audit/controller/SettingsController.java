package com.teknowxa.audit.controller;

import com.teknowxa.audit.dto.response.ApiResponse;
import com.teknowxa.audit.entity.SystemSetting;
import com.teknowxa.audit.service.SettingsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/settings")
@RequiredArgsConstructor
public class SettingsController {

    private final SettingsService settingsService;

    @GetMapping
    @PreAuthorize("hasAuthority('settings:read')")
    public ResponseEntity<ApiResponse<List<SystemSetting>>> getAllSettings() {
        return ResponseEntity.ok(ApiResponse.success(settingsService.getAllSettings()));
    }

    @GetMapping("/{key}")
    @PreAuthorize("hasAuthority('settings:read')")
    public ResponseEntity<ApiResponse<String>> getSetting(@PathVariable String key) {
        return ResponseEntity.ok(ApiResponse.success(settingsService.getSetting(key)));
    }

    @PostMapping
    @PreAuthorize("hasAuthority('settings:write')")
    public ResponseEntity<ApiResponse<SystemSetting>> updateSetting(@RequestBody Map<String, String> request) {
        return ResponseEntity.ok(ApiResponse.success(settingsService.updateSetting(
                request.get("key"), request.get("value"))));
    }

    @PostMapping("/batch")
    @PreAuthorize("hasAuthority('settings:write')")
    public ResponseEntity<ApiResponse<List<SystemSetting>>> updateSettings(@RequestBody Map<String, String> settings) {
        return ResponseEntity.ok(ApiResponse.success(settingsService.updateSettings(settings)));
    }
}
