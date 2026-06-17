package com.teknowxa.audit.entity;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;

@Entity
@Table(name = "security_events", indexes = {
    @Index(name = "idx_event_type", columnList = "event_type"),
    @Index(name = "idx_severity", columnList = "severity"),
    @Index(name = "idx_created_at", columnList = "created_at")
})
@Data
public class SecurityEvent {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "event_type", nullable = false)
    private String eventType;
    
    @Column(name = "user_id")
    private Long userId;
    
    private String username;
    
    @Column(name = "ip_address")
    private String ipAddress;
    
    @Column(name = "user_agent", length = 500)
    private String userAgent;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    private String severity;
    
    private Boolean resolved = false;
    
    @Column(name = "resolved_at")
    private LocalDateTime resolvedAt;
    
    @Column(name = "resolved_by")
    private String resolvedBy;
    
    @Column(name = "geo_location")
    private String geoLocation;
    
    private Integer attemptCount = 1;
    
    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
    
    // ✅ ADD THIS INNER CLASS (if needed for reference)
    public static class SecurityEventType {
        public static final String FAILED_LOGIN = "FAILED_LOGIN";
        public static final String SUCCESS_LOGIN = "SUCCESS_LOGIN";
        public static final String UNAUTHORIZED_ACCESS = "UNAUTHORIZED_ACCESS";
        public static final String PERMISSION_CHANGE = "PERMISSION_CHANGE";
        public static final String DATA_EXPORT = "DATA_EXPORT";
    }
}