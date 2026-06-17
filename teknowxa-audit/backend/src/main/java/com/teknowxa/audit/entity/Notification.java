package com.teknowxa.audit.entity;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;

@Entity
@Table(name = "notifications")
@Data
public class Notification {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private Long userId;
    private String title;
    
    @Column(columnDefinition = "TEXT")
    private String message;
    
    private String type;
    private Boolean isRead = false;
    private String referenceId;
    private String referenceType;
    
    @CreationTimestamp
    private LocalDateTime createdAt;
}