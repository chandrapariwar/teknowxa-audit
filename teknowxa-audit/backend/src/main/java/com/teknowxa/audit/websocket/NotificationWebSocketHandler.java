package com.teknowxa.audit.websocket;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.teknowxa.audit.entity.Notification;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

import java.util.Map;
import java.util.UUID;

@Controller
@RequiredArgsConstructor
@Slf4j
public class NotificationWebSocketHandler {

    private final SimpMessagingTemplate messagingTemplate;
    private final ObjectMapper objectMapper;

    /**
     * Broadcast a notification to all subscribers of /topic/notifications
     */
    public void broadcastNotification(Notification notification) {
        try {
            messagingTemplate.convertAndSend("/topic/notifications", notification);
            log.debug("Broadcast notification: {}", notification.getId());
        } catch (Exception e) {
            log.error("Failed to broadcast notification", e);
        }
    }

    /**
     * Send a notification to a specific user
     */
    public void sendToUser(UUID userId, Notification notification) {
        try {
            messagingTemplate.convertAndSendToUser(
                userId.toString(), "/queue/notifications", notification);
            log.debug("Sent notification to user {}: {}", userId, notification.getId());
        } catch (Exception e) {
            log.error("Failed to send notification to user {}", userId, e);
        }
    }

    /**
     * Broadcast a security alert to all security subscribers
     */
    public void broadcastSecurityAlert(Map<String, Object> alert) {
        try {
            messagingTemplate.convertAndSend("/topic/security-alerts", alert);
            log.warn("Security alert broadcast: {}", alert.get("type"));
        } catch (Exception e) {
            log.error("Failed to broadcast security alert", e);
        }
    }

    /**
     * Broadcast an audit event to all audit subscribers
     */
    public void broadcastAuditEvent(Map<String, Object> event) {
        try {
            messagingTemplate.convertAndSend("/topic/audit-events", event);
        } catch (Exception e) {
            log.error("Failed to broadcast audit event", e);
        }
    }

    /**
     * Handle ping from client — echo back pong
     */
    @MessageMapping("/ping")
    @SendTo("/topic/pong")
    public Map<String, String> handlePing(Map<String, String> payload) {
        return Map.of("status", "pong", "timestamp", String.valueOf(System.currentTimeMillis()));
    }
}