package com.teknowxa.audit.controller;

import com.teknowxa.audit.entity.SecurityEvent;
import com.teknowxa.audit.service.SecurityEventService;
import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/security")
@RequiredArgsConstructor
public class SecurityEventController {
    
    private final SecurityEventService securityEventService;
    
    @GetMapping("/events")
    @Operation(summary = "Get all security events")
    public ResponseEntity<List<SecurityEvent>> getAllEvents() {
        return ResponseEntity.ok(securityEventService.getAllEvents());
    }
    
    @GetMapping("/dashboard/stats")
    @Operation(summary = "Get security dashboard stats")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        return ResponseEntity.ok(securityEventService.getDashboardStats());
    }
    
    @PostMapping("/events/{id}/resolve")
    @Operation(summary = "Resolve a security event")
    public ResponseEntity<SecurityEvent> resolveEvent(@PathVariable Long id, 
                                                        @RequestParam String resolvedBy) {
        return ResponseEntity.ok(securityEventService.resolveEvent(id, resolvedBy));
    }
    
    @GetMapping("/threats/detect")
    @Operation(summary = "Detect active threats")
    public ResponseEntity<Map<String, Object>> detectThreats() {
        return ResponseEntity.ok(securityEventService.detectThreats());
    }
}