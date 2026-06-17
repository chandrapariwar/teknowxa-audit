package com.teknowxa.audit.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {
    
    private final JavaMailSender mailSender;
    
    public void sendEmail(String to, String subject, String body) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(to);
            message.setSubject(subject);
            message.setText(body);
            mailSender.send(message);
            log.info("Email sent to: {}", to);
        } catch (Exception e) {
            log.error("Failed to send email to: {}", to, e);
        }
    }
    
    // ✅ ADD THIS METHOD
    public void sendPasswordResetEmail(String email, String token, String name) {
        String resetLink = "http://localhost:3000/reset-password?token=" + token;
        String subject = "Password Reset Request - Teknowxa Audit";
        String body = String.format("Hello %s,\n\nClick the link below to reset your password:\n\n%s\n\nThis link expires in 1 hour.\n\nIf you didn't request this, please ignore this email.\n\nRegards,\nTeknowxa Audit Team", name, resetLink);
        sendEmail(email, subject, body);
    }
    
    public void sendAlert(String to, String alertType, String message) {
        String subject = "Security Alert: " + alertType;
        String body = String.format("Alert Type: %s\n\nMessage: %s\n\nTimestamp: %s\n\nTeknowxa Audit Platform",
            alertType, message, java.time.LocalDateTime.now());
        sendEmail(to, subject, body);
    }
    
    public void sendPasswordReset(String to, String resetToken) {
        String resetLink = "http://localhost:3000/reset-password?token=" + resetToken;
        String subject = "Password Reset Request";
        String body = String.format("Click the link below to reset your password:\n\n%s\n\nThis link expires in 1 hour.",
            resetLink);
        sendEmail(to, subject, body);
    }
}