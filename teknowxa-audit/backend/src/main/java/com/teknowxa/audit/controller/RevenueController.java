package com.teknowxa.audit.controller;

import com.teknowxa.audit.entity.Revenue;
import com.teknowxa.audit.repository.RevenueRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/revenue")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class RevenueController {

    private final RevenueRepository revenueRepository;

    @GetMapping("/summary")
    public ResponseEntity<Map<String, Object>> getSummary() {
        Double total = revenueRepository.sumPaidRevenue();
        List<Revenue> recent = revenueRepository.findTop10ByStatusOrderByCreatedAtDesc("paid");

        Map<String, Object> response = new HashMap<>();
        response.put("totalRevenue", total != null ? total : 0);
        response.put("recentTransactions", recent);

        return ResponseEntity.ok(response);
    }

    @PostMapping
    public ResponseEntity<Revenue> create(@RequestBody Revenue revenue) {
        return ResponseEntity.ok(revenueRepository.save(revenue));
    }
}