package com.teknowxa.audit.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "revenues")
@Data
public class Revenue {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @ManyToOne
    @JoinColumn(name = "company_id")
    private Company company;

    private Double amount;
    private String currency = "USD";
    private String type;  // subscription, one_time, refund
    private String status;  // pending, paid, failed
    private String paymentMethod;  // card, paypal, bank
    private String transactionId;
    private String invoiceNumber;

    private Integer month;
    private Integer year;

    private LocalDateTime createdAt = LocalDateTime.now();

    @PrePersist
    protected void generateInvoice() {
        if (invoiceNumber == null) {
            invoiceNumber = "INV-" + System.currentTimeMillis();
        }
        LocalDateTime now = LocalDateTime.now();
        month = now.getMonthValue();
        year = now.getYear();
    }
}