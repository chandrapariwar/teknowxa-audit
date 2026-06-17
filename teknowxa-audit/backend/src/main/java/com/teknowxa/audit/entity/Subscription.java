package com.teknowxa.audit.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "subscriptions")
@Data
public class Subscription {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;  // ✅ Changed from String to UUID

    @ManyToOne
    @JoinColumn(name = "company_id", nullable = false)
    private Company company;

    @Column(nullable = false)
    private String plan;  // Basic, Professional, Enterprise

    private Double price;

    private String billingCycle;  // monthly, yearly

    private String status;  // active, past_due, canceled, trialing

    private Integer apiCallsLimit;
    private Integer storageLimit;
    private Integer userLimit;
    private String supportLevel;

    private LocalDateTime startDate;
    private LocalDateTime endDate;

    private Boolean autoRenew = true;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    @PrePersist
    protected void setDefaults() {
        if (plan != null) {
            switch(plan) {
                case "Basic":
                    this.price = 49.0;
                    this.apiCallsLimit = 1000;
                    this.storageLimit = 5;
                    this.userLimit = 5;
                    this.supportLevel = "Email";
                    break;
                case "Professional":
                    this.price = 99.0;
                    this.apiCallsLimit = 10000;
                    this.storageLimit = 50;
                    this.userLimit = 20;
                    this.supportLevel = "Email + Chat";
                    break;
                case "Enterprise":
                    this.price = 299.0;
                    this.apiCallsLimit = 100000;
                    this.storageLimit = 500;
                    this.userLimit = 100;
                    this.supportLevel = "24/7 Priority";
                    break;
            }
        }
    }
}