package com.teknowxa.audit.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Data
public class TicketMessage {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    private String userId;
    private String message;
    private Boolean isInternal = false;
    private LocalDateTime createdAt = LocalDateTime.now();
}
