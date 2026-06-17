package com.teknowxa.audit.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class WebSocketNotificationService {

    private final SimpMessagingTemplate messagingTemplate;

    public void sendNotificationToUser(String userId, String title, String message, String severity) {
        Map<String, Object> notification = Map.of(
                "id", java.util.UUID.randomUUID().toString(),
                "title", title,
                "message", message,
                "severity", severity,
                "timestamp", LocalDateTime.now().toString(),
                "read", false
        );

        messagingTemplate.convertAndSend("/queue/notifications/" + userId, notification);
        log.info("📨 WebSocket notification sent to user: {}", userId);
    }

    public void broadcastSecurityAlert(String alertType, String message, String severity) {
        Map<String, Object> alert = Map.of(
                "id", java.util.UUID.randomUUID().toString(),
                "type", alertType,
                "message", message,
                "severity", severity,
                "timestamp", LocalDateTime.now().toString()
        );

        messagingTemplate.convertAndSend("/topic/security-alerts", alert);
        log.info("📢 Security alert broadcasted: {}", alertType);
    }
}