package com.teknowxa.audit.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.teknowxa.audit.dto.request.CreateUserRequest;
import com.teknowxa.audit.dto.response.UserResponse;
import com.teknowxa.audit.entity.Role;
import com.teknowxa.audit.entity.User;
import com.teknowxa.audit.repository.UserRepository;

import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;

@Slf4j
@Service
@Transactional
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // Inner class for update request (keep if needed elsewhere)
    public static class UpdateUserRequest {
        private String firstName;
        private String lastName;
        private String phoneNumber;
        private String department;
        private String jobTitle;

        public String getFirstName() { return firstName; }
        public void setFirstName(String firstName) { this.firstName = firstName; }
        public String getLastName() { return lastName; }
        public void setLastName(String lastName) { this.lastName = lastName; }
        public String getPhoneNumber() { return phoneNumber; }
        public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }
        public String getDepartment() { return department; }
        public void setDepartment(String department) { this.department = department; }
        public String getJobTitle() { return jobTitle; }
        public void setJobTitle(String jobTitle) { this.jobTitle = jobTitle; }
    }

    // ✅ GET ALL USERS
    public Page<UserResponse> getAllUsers(Pageable pageable) {
        log.info("Fetching all users with pagination");
        return userRepository.findAll(pageable).map(this::convertToUserResponse);
    }

    // ✅ CREATE USER
    public UserResponse createUser(User user) {
        log.info("Creating new user: {}", user.getUsername());

        // Check if user already exists
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new RuntimeException("Email already registered");
        }
        if (userRepository.findByUsername(user.getUsername()).isPresent()) {
            throw new RuntimeException("Username already taken");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setActive(true);
        user.setLocked(false);

        User savedUser = userRepository.save(user);
        log.info("User created successfully: {}", savedUser.getUsername());

        return convertToUserResponse(savedUser);
    }

    // ✅ GET USER BY ID
    public UserResponse getUserById(UUID userId) {
        log.info("Fetching user by id: {}", userId);
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));
        return convertToUserResponse(user);
    }

    // ✅ UPDATE USER (NEW METHOD - accepts User object)
    public UserResponse updateUser(UUID id, User userDetails) {
        log.info("Updating user with id: {}", id);

        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));

        // Update fields only if provided (not null)
        if (userDetails.getUsername() != null) {
            // Check if username is already taken by another user
            userRepository.findByUsername(userDetails.getUsername())
                    .ifPresent(existingUser -> {
                        if (!existingUser.getId().equals(id)) {
                            throw new RuntimeException("Username already taken");
                        }
                    });
            user.setUsername(userDetails.getUsername());
        }

        if (userDetails.getEmail() != null) {
            // Check if email is already taken by another user
            userRepository.findByEmail(userDetails.getEmail())
                    .ifPresent(existingUser -> {
                        if (!existingUser.getId().equals(id)) {
                            throw new RuntimeException("Email already registered");
                        }
                    });
            user.setEmail(userDetails.getEmail());
        }

        if (userDetails.getFirstName() != null) user.setFirstName(userDetails.getFirstName());
        if (userDetails.getLastName() != null) user.setLastName(userDetails.getLastName());
        if (userDetails.getPhoneNumber() != null) user.setPhoneNumber(userDetails.getPhoneNumber());
        if (userDetails.getDepartment() != null) user.setDepartment(userDetails.getDepartment());
        if (userDetails.getJobTitle() != null) user.setJobTitle(userDetails.getJobTitle());
        if (userDetails.getAvatarUrl() != null) user.setAvatarUrl(userDetails.getAvatarUrl());

        // Don't update password here - use separate endpoint for password
        // Don't update roles here - use separate endpoint for role assignment

        User updatedUser = userRepository.save(user);
        log.info("User updated successfully: {}", updatedUser.getUsername());

        return convertToUserResponse(updatedUser);
    }

    // ✅ ACTIVATE USER
    public void activateUser(UUID userId) {
        log.info("Activating user: {}", userId);
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setActive(true);
        userRepository.save(user);
        log.info("User activated successfully: {}", user.getUsername());
    }

    // ✅ DEACTIVATE USER
    public void deactivateUser(UUID userId) {
        log.info("Deactivating user: {}", userId);
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setActive(false);
        userRepository.save(user);
        log.info("User deactivated successfully: {}", user.getUsername());
    }

    // ✅ CHANGE PASSWORD
    public void changePassword(UUID userId, String oldPassword, String newPassword) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(oldPassword, user.getPassword())) {
            throw new RuntimeException("Old password is incorrect");
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
        log.info("Password changed for user: {}", user.getUsername());
    }

    // ✅ ASSIGN ROLES
    public void assignRoles(UUID userId, Set<UUID> roleIds) {
        log.info("Assigning roles to user: {}", userId);
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        // Note: You need to implement role fetching logic here
        userRepository.save(user);
        log.info("Roles assigned to user: {}", user.getUsername());
    }

    // ✅ TOGGLE ACTIVE STATUS
    public void toggleUserActive(UUID userId, boolean active) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setActive(active);
        userRepository.save(user);
        log.info("User {} status changed to active: {}", user.getUsername(), active);
    }

    // ✅ TOGGLE LOCKED STATUS
    public void toggleUserLocked(UUID userId, boolean locked) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setLocked(locked);
        userRepository.save(user);
        log.info("User {} locked status changed to: {}", user.getUsername(), locked);
    }

    // ✅ CONVERT USER TO RESPONSE DTO
    private UserResponse convertToUserResponse(User user) {
        UserResponse response = new UserResponse();
        response.setId(user.getId());
        response.setEmail(user.getEmail());
        response.setUsername(user.getUsername());
        response.setFirstName(user.getFirstName());
        response.setLastName(user.getLastName());
        response.setFullName(user.getFullName());
        response.setPhoneNumber(user.getPhoneNumber());
        response.setDepartment(user.getDepartment());
        response.setJobTitle(user.getJobTitle());
        response.setAvatarUrl(user.getAvatarUrl());
        response.setActive(user.isActive());
        response.setLocked(user.isLocked());
        response.setLastLoginAt(user.getLastLoginAt());
        response.setRoles(getRoleNames(user.getRoles()));
        response.setPermissions(getPermissionsFromRoles(user.getRoles()));
        response.setCreatedAt(user.getCreatedAt());
        response.setUpdatedAt(user.getUpdatedAt());
        return response;
    }

    // ✅ GET ROLE NAMES
    private Set<String> getRoleNames(Set<Role> roles) {
        return roles.stream().map(Role::getName).collect(Collectors.toSet());
    }

    // ✅ GET PERMISSIONS FROM ROLES
    private Set<String> getPermissionsFromRoles(Set<Role> roles) {
        return roles.stream()
                .flatMap(role -> role.getPermissions().stream())
                .map(permission -> permission.getName())
                .collect(Collectors.toSet());
    }

    @Transactional
    public void deleteUser(UUID id) {
        log.info("Deleting user with id: {}", id);

        // Check if user exists
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));

        // Delete from user_roles table first (foreign key constraint)
        userRepository.deleteUserRolesByUserId(id);

        // Then delete the user
        userRepository.delete(user);

        log.info("User deleted successfully: {}", user.getUsername());
    }
}