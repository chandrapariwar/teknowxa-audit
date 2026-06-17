package com.teknowxa.audit.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "tickets")
@Data
public class Ticket {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    private String ticketId;

    @ManyToOne
    @JoinColumn(name = "company_id")
    private Company company;

    private String userId;
    private String subject;
    private String category;  // technical, billing, general
    private String priority;  // low, medium, high, critical
    private String status;  // open, in_progress, resolved, closed

    @OneToMany(cascade = CascadeType.ALL)
    private List<TicketMessage> messages = new ArrayList<>();

    private LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime updatedAt = LocalDateTime.now();

    @PrePersist
    protected void generateTicketId() {
        if (ticketId == null) {
            ticketId = "TKT-" + System.currentTimeMillis();
        }
    }
}