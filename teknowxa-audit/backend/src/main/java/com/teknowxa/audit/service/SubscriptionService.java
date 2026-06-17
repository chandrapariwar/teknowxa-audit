package com.teknowxa.audit.service;

import com.teknowxa.audit.entity.Subscription;
import com.teknowxa.audit.repository.SubscriptionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class SubscriptionService {

    private final SubscriptionRepository subscriptionRepository;

    public List<Subscription> getAllSubscriptions() {
        return subscriptionRepository.findAll();
    }

    public List<Subscription> getByCompanyId(UUID companyId) {  // ✅ String → UUID
        return subscriptionRepository.findByCompanyId(companyId);
    }

    public List<Subscription> getByStatus(String status) {
        return subscriptionRepository.findByStatus(status);
    }

    public Subscription getById(UUID id) {  // ✅ String → UUID
        return subscriptionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Subscription not found"));
    }

    @Transactional
    public Subscription createSubscription(Subscription subscription) {
        subscription.setCreatedAt(LocalDateTime.now());
        return subscriptionRepository.save(subscription);
    }

    @Transactional
    public Subscription updateSubscription(UUID id, Subscription details) {  // ✅ String → UUID
        Subscription sub = getById(id);
        sub.setPlan(details.getPlan());
        sub.setPrice(details.getPrice());
        sub.setStatus(details.getStatus());
        sub.setStartDate(details.getStartDate());
        sub.setEndDate(details.getEndDate());
        sub.setAutoRenew(details.getAutoRenew());
        return subscriptionRepository.save(sub);
    }

    @Transactional
    public void cancelSubscription(UUID id) {  // ✅ String → UUID
        Subscription sub = getById(id);
        sub.setStatus("canceled");
        sub.setAutoRenew(false);
        subscriptionRepository.save(sub);
    }

    @Transactional
    public void deleteSubscription(UUID id) {  // ✅ String → UUID
        subscriptionRepository.deleteById(id);
    }

    public Double getTotalMRR() {
        return subscriptionRepository.getTotalMRR();
    }

    public Long getActiveSubscriptionsCount() {
        return subscriptionRepository.countByStatus("active");
    }
}