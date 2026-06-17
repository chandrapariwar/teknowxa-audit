package com.teknowxa.audit.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "*")
public class AIController {

    private final Map<String, AIJob> aiJobs = new ConcurrentHashMap<>();

    @GetMapping("/tasks")
    public ResponseEntity<Map<String, Object>> getTasks() {
        Map<String, Object> response = new HashMap<>();
        response.put("activeAI", aiJobs.values().stream().filter(job -> "active".equals(job.status)).count());
        response.put("totalProcessing", aiJobs.size());
        response.put("aiModels", List.of("Log Analyzer", "Anomaly Detector", "Predictive Scanner"));
        return ResponseEntity.ok(response);
    }

    @PostMapping("/analyze")
    public ResponseEntity<Map<String, String>> analyze(@RequestBody Map<String, String> request) {
        String jobId = "ai-" + System.currentTimeMillis();
        AIJob job = new AIJob();
        job.id = jobId;
        job.status = "active";
        aiJobs.put(jobId, job);

        Map<String, String> response = new HashMap<>();
        response.put("message", "AI analysis started");
        response.put("jobId", jobId);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/predict")
    public ResponseEntity<Map<String, Object>> predict() {
        Map<String, Object> response = new HashMap<>();
        response.put("predictedLogs", new Random().nextInt(1000) + 500);
        response.put("riskScore", new Random().nextInt(100));
        response.put("anomalyProbability", (new Random().nextInt(40) + 10) + "%");
        return ResponseEntity.ok(response);
    }

    static class AIJob {
        String id;
        String status;
    }
}
