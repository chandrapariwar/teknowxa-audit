package com.teknowxa.audit.controller;

import com.teknowxa.audit.entity.User;
import com.teknowxa.audit.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/fix")
public class PasswordFixController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/admin-password")
    public String fixAdminPassword() {
        try {
            User admin = userRepository.findByEmail("admin@teknowxa.com").orElse(null);

            if (admin == null) {
                return "Admin user not found!";
            }

            BCryptPasswordEncoder encoder = new BCryptPasswordEncoder(12);
            String newEncodedPassword = encoder.encode("Admin@123");

            admin.setPassword(newEncodedPassword);
            userRepository.save(admin);

            return "✅ Password fixed successfully!\n\n" +
                    "Email: admin@teknowxa.com\n" +
                    "Password: Admin@123\n" +
                    "New Hash: " + newEncodedPassword;

        } catch (Exception e) {
            return "❌ Error: " + e.getMessage();
        }
    }

    @GetMapping("/check")
    public String checkAdmin() {
        User admin = userRepository.findByEmail("admin@teknowxa.com").orElse(null);
        if (admin == null) {
            return "Admin not found";
        }
        return "Admin found:\n" +
                "Email: " + admin.getEmail() + "\n" +
                "Password hash: " + admin.getPassword() + "\n" +
                "Hash length: " + admin.getPassword().length();
    }
}