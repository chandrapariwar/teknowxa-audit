package com.teknowxa.audit.controller;

import com.teknowxa.audit.entity.Subscription;
import com.teknowxa.audit.repository.SubscriptionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/subscriptions")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class SubscriptionController {

    private final SubscriptionRepository subscriptionRepository;

    @GetMapping("/company/{companyId}")
    public ResponseEntity<List<Subscription>> getByCompany(@PathVariable UUID companyId) {  // ✅ String → UUID
        return ResponseEntity.ok(subscriptionRepository.findByCompanyId(companyId));
    }

    @PostMapping
    public ResponseEntity<Subscription> create(@RequestBody Subscription subscription) {
        return ResponseEntity.ok(subscriptionRepository.save(subscription));
    }

    @PutMapping("/{id}/cancel")
    public ResponseEntity<Subscription> cancel(@PathVariable UUID id) {  // ✅ String → UUID
        Subscription sub = subscriptionRepository.findById(id).orElseThrow();
        sub.setStatus("canceled");
        sub.setAutoRenew(false);
        return ResponseEntity.ok(subscriptionRepository.save(sub));
    }
}