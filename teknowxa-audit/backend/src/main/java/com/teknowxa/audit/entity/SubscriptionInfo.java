package com.teknowxa.audit.entity;

import jakarta.persistence.Embeddable;
import lombok.Data;
import java.time.LocalDateTime;

@Embeddable
@Data
public class SubscriptionInfo {
    private String plan;  // Basic, Professional, Enterprise
    private String status;  // active, expired, suspended, trial
    private LocalDateTime startDate;
    private LocalDateTime endDate;
}