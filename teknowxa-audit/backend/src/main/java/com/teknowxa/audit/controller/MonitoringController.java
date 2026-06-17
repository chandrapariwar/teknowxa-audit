package com.teknowxa.audit.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.lang.management.*;
import java.util.*;

@RestController
@RequestMapping("/api/monitoring")
@CrossOrigin(origins = "*")
public class MonitoringController {

    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> getHealth() {
        Runtime runtime = Runtime.getRuntime();
        long totalMemory = runtime.totalMemory();
        long freeMemory = runtime.freeMemory();
        long usedMemory = totalMemory - freeMemory;

        Map<String, Object> response = new HashMap<>();
        response.put("status", "operational");
        response.put("uptime", ManagementFactory.getRuntimeMXBean().getUptime() / 1000);

        Map<String, Object> memory = new HashMap<>();
        memory.put("total", totalMemory / 1024 / 1024);
        memory.put("used", usedMemory / 1024 / 1024);
        memory.put("free", freeMemory / 1024 / 1024);
        response.put("memory", memory);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/metrics")
    public ResponseEntity<Map<String, Object>> getMetrics() {
        Map<String, Object> response = new HashMap<>();
        response.put("requestsPerMinute", new Random().nextInt(500));
        response.put("errorRate", String.format("%.2f", new Random().nextDouble() * 5));
        response.put("activeSessions", new Random().nextInt(100));
        return ResponseEntity.ok(response);
    }
}