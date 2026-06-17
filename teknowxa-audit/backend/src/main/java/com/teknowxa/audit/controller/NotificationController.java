package com.teknowxa.audit.controller;

import com.teknowxa.audit.entity.Notification;
import com.teknowxa.audit.service.NotificationService;
import com.teknowxa.audit.service.EmailService;
import com.teknowxa.audit.service.WebSocketNotificationService;
import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService notificationService;
    private final EmailService emailService;                    // ✅ ADD THIS
    private final WebSocketNotificationService webSocketService; // ✅ ADD THIS

    // ========== EXISTING METHODS (Database Notifications) ==========

    @GetMapping
    @Operation(summary = "Get user notifications")
    public ResponseEntity<List<Object>> getUserNotifications() {
        Long userId = getCurrentUserId();
        return ResponseEntity.ok(notificationService.getUserNotifications(userId));
    }

    @GetMapping("/unread/count")
    @Operation(summary = "Get unread notification count")
    public ResponseEntity<Long> getUnreadCount() {
        Long userId = getCurrentUserId();
        return ResponseEntity.ok(notificationService.getUnreadCount(userId));
    }

    @PatchMapping("/{id}/read")
    @Operation(summary = "Mark notification as read")
    public ResponseEntity<Void> markAsRead(@PathVariable Long id) {
        notificationService.markAsRead(id);
        return ResponseEntity.ok().build();
    }

    // ========== NEW METHODS (Email + WebSocket Real-time) ==========

    @PostMapping("/email/alert")
    @Operation(summary = "Send email alert")
    public ResponseEntity<?> sendEmailAlert(@RequestBody Map<String, String> request) {
        emailService.sendAlert(request.get("to"), request.get("alertType"), request.get("message"));
        return ResponseEntity.ok(Map.of("success", true, "message", "Email alert sent"));
    }

    @PostMapping("/email/password-reset")
    @Operation(summary = "Send password reset email")
    public ResponseEntity<?> sendPasswordReset(@RequestBody Map<String, String> request) {
        emailService.sendPasswordResetEmail(request.get("email"), request.get("token"), request.get("name"));
        return ResponseEntity.ok(Map.of("success", true, "message", "Password reset email sent"));
    }

    @PostMapping("/websocket/user")
    @Operation(summary = "Send WebSocket notification to user")
    public ResponseEntity<?> sendWebSocketNotification(@RequestBody Map<String, Object> request) {
        webSocketService.sendNotificationToUser(
                (String) request.get("userId"),
                (String) request.get("title"),
                (String) request.get("message"),
                (String) request.get("severity")
        );
        return ResponseEntity.ok(Map.of("success", true, "message", "WebSocket notification sent"));
    }

    @PostMapping("/websocket/broadcast")
    @Operation(summary = "Broadcast security alert to all users")
    public ResponseEntity<?> broadcastAlert(@RequestBody Map<String, String> request) {
        webSocketService.broadcastSecurityAlert(
                request.get("alertType"),
                request.get("message"),
                request.get("severity")
        );
        return ResponseEntity.ok(Map.of("success", true, "message", "Alert broadcasted"));
    }

    private Long getCurrentUserId() {
        return 1L; // TODO: Get from SecurityContext
    }
}