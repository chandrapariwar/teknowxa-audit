package com.teknowxa.audit.config;

import com.teknowxa.audit.entity.Permission;
import com.teknowxa.audit.entity.Role;
import com.teknowxa.audit.entity.User;
import com.teknowxa.audit.repository.PermissionRepository;
import com.teknowxa.audit.repository.RoleRepository;
import com.teknowxa.audit.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.*;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final PermissionRepository permissionRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) {
        if (roleRepository.count() > 0) {
            log.info("Data already initialized, skipping.");
            return;
        }

        log.info("Initializing default roles, permissions, and admin user...");

        // Create permissions
        Map<String, Permission> permissions = createPermissions();

        // Create admin role with ALL permissions
        Set<Permission> allPermissions = new HashSet<>(permissions.values());
        Role adminRole = createRole("ROLE_ADMIN", "System Administrator", allPermissions);

        Role auditorRole = createRole("ROLE_AUDITOR", "Audit Specialist",
                Set.of(
                        permissions.get("audit_logs:read"),
                        permissions.get("findings:read"),
                        permissions.get("findings:write"),
                        permissions.get("reports:read"),
                        permissions.get("api_monitor:read"),
                        permissions.get("medical_reports:read")
                ));

        Role securityRole = createRole("ROLE_SECURITY_ANALYST", "Security Analyst",
                Set.of(
                        permissions.get("security_events:read"),
                        permissions.get("security_events:write"),
                        permissions.get("audit_logs:read"),
                        permissions.get("findings:read")
                ));

        Role complianceRole = createRole("ROLE_COMPLIANCE_OFFICER", "Compliance Officer",
                Set.of(
                        permissions.get("audit_logs:read"),
                        permissions.get("findings:read"),
                        permissions.get("reports:read"),
                        permissions.get("reports:export")
                ));

        Role medicalRole = createRole("ROLE_MEDICAL_AUDITOR", "Medical Auditor",
                Set.of(
                        permissions.get("medical_reports:read"),
                        permissions.get("medical_reports:write"),
                        permissions.get("findings:read")
                ));

        createRole("ROLE_VIEWER", "Read-Only Viewer",
                Set.of(
                        permissions.get("audit_logs:read"),
                        permissions.get("findings:read"),
                        permissions.get("reports:read")
                ));

        // Create default admin user
        if (!userRepository.existsByUsername("admin")) {
            User admin = new User();
            admin.setEmail("admin@teknowxa.com");
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("Admin@123!"));
            admin.setFirstName("System");
            admin.setLastName("Administrator");
            admin.setDepartment("IT");
            admin.setJobTitle("System Administrator");
            admin.setRoles(Set.of(adminRole));
            admin.setActive(true);
            admin.setLocked(false);
            admin.setCreatedAt(LocalDateTime.now());
            userRepository.save(admin);
            log.info("Default admin user created: admin / Admin@123!");
        }

        log.info("Data initialization complete.");
    }

    private Map<String, Permission> createPermissions() {
        Map<String, Permission> perms = new LinkedHashMap<>();
        String[][] permDefs = {
                // Audit Logs
                {"audit_logs:read",        "View audit logs",           "AUDIT_LOGS"},
                {"findings:read",          "View findings",             "FINDINGS"},
                {"findings:write",         "Create/update findings",    "FINDINGS"},
                {"findings:delete",        "Delete findings",           "FINDINGS"},
                // Security
                {"security_events:read",   "View security events",      "SECURITY"},
                {"security_events:write",  "Manage security events",    "SECURITY"},
                // API Monitor
                {"api_monitor:read",       "View API logs",             "API_MONITOR"},
                // Medical
                {"medical_reports:read",   "View medical reports",      "MEDICAL"},
                {"medical_reports:write",  "Upload medical reports",    "MEDICAL"},
                // Reports
                {"reports:read",           "View reports",              "REPORTS"},
                {"reports:export",         "Export reports",            "REPORTS"},
                // Users
                {"users:read",             "View users",                "USERS"},
                {"users:write",            "Manage users",              "USERS"},
                // Rules
                {"rules:read",             "View audit rules",          "RULES"},
                {"rules:write",            "Manage audit rules",        "RULES"},
                // ✅ ADDED: Company permissions (for Companies Page)
                {"COMPANY_VIEW",           "View companies",            "COMPANIES"},
                {"COMPANY_CREATE",         "Create companies",          "COMPANIES"},
                {"COMPANY_UPDATE",         "Update companies",          "COMPANIES"},
                {"COMPANY_DELETE",         "Delete companies",          "COMPANIES"},
                // Dashboard
                {"dashboard:read",         "View dashboard",            "DASHBOARD"},
        };
        for (String[] def : permDefs) {
            Permission p = new Permission();
            p.setName(def[0]);
            p.setDescription(def[1]);
            p.setModule(def[2]);
            perms.put(def[0], permissionRepository.save(p));
        }
        return perms;
    }

    private Role createRole(String name, String description, Set<Permission> permissions) {
        Role role = new Role();
        role.setName(name);
        role.setDescription(description);
        role.setPermissions(permissions);
        role.setSystemRole(false);
        role.setCreatedAt(LocalDateTime.now());
        return roleRepository.save(role);
    }
}