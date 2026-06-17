package com.teknowxa.audit.controller;

import com.teknowxa.audit.entity.User;
import com.teknowxa.audit.dto.request.ChangePasswordRequest;
import com.teknowxa.audit.dto.response.ApiResponse;
import com.teknowxa.audit.dto.response.UserResponse;
import com.teknowxa.audit.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
// import org.springframework.security.access.prepost.PreAuthorize;  // ← COMMENT THIS IMPORT
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping
    // @PreAuthorize("hasRole('ADMIN')")  // ← COMMENT THIS LINE
    public ResponseEntity<ApiResponse<Page<UserResponse>>> getAllUsers(
            @PageableDefault(size = 20, sort = "createdAt")
            Pageable pageable) {

        return ResponseEntity.ok(
                ApiResponse.success(
                        userService.getAllUsers(pageable)
                )
        );
    }

    @GetMapping("/{id}")
    // @PreAuthorize("hasRole('ADMIN')")  // ← COMMENT THIS LINE
    public ResponseEntity<ApiResponse<UserResponse>> getUserById(
            @PathVariable UUID id) {

        return ResponseEntity.ok(
                ApiResponse.success(
                        userService.getUserById(id)
                )
        );
    }

    @PostMapping
    // @PreAuthorize("hasRole('ADMIN')")  // ← COMMENT THIS LINE
    public ResponseEntity<ApiResponse<UserResponse>> createUser(@RequestBody User user) {
        UserResponse createdUser = userService.createUser(user);
        return ResponseEntity.status(201).body(
                ApiResponse.success(createdUser, "User created successfully")
        );
    }

    @PutMapping("/{id}")
    // @PreAuthorize("hasRole('ADMIN')")  // Commented for testing
    public ResponseEntity<ApiResponse<UserResponse>> updateUser(
            @PathVariable UUID id,
            @RequestBody User user) {

        UserResponse updatedUser = userService.updateUser(id, user);
        return ResponseEntity.ok(
                ApiResponse.success(updatedUser, "User updated successfully")
        );
    }

    @DeleteMapping("/{id}")
// @PreAuthorize("hasRole('ADMIN')")  // Commented for testing
    public ResponseEntity<ApiResponse<String>> deleteUser(@PathVariable UUID id) {
        userService.deleteUser(id);
        return ResponseEntity.ok(
                ApiResponse.success("SUCCESS", "User deleted successfully")
        );
    }

    @PatchMapping("/{id}/activate")
    // @PreAuthorize("hasRole('ADMIN')")  // ← COMMENT THIS LINE
    public ResponseEntity<ApiResponse<String>> activateUser(
            @PathVariable UUID id) {

        userService.activateUser(id);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "SUCCESS",
                        "User activated successfully"
                )
        );
    }

    @PatchMapping("/{id}/deactivate")
    // @PreAuthorize("hasRole('ADMIN')")  // ← COMMENT THIS LINE
    public ResponseEntity<ApiResponse<String>> deactivateUser(
            @PathVariable UUID id) {

        userService.deactivateUser(id);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "SUCCESS",
                        "User deactivated successfully"
                )
        );
    }

    @PatchMapping("/{id}/password")
    // @PreAuthorize("hasRole('ADMIN')")  // ← COMMENT THIS LINE
    public ResponseEntity<ApiResponse<String>> changePassword(
            @PathVariable UUID id,
            @Valid @RequestBody ChangePasswordRequest request) {

        userService.changePassword(
                id,
                request.getOldPassword(),
                request.getNewPassword()
        );

        return ResponseEntity.ok(
                ApiResponse.success(
                        "SUCCESS",
                        "Password changed successfully"
                )
        );
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<String>> currentUser(
            @AuthenticationPrincipal UserDetails userDetails) {

        return ResponseEntity.ok(
                ApiResponse.success(
                        userDetails.getUsername()
                )
        );
    }
}




//package com.teknowxa.audit.controller;
//
//import com.teknowxa.audit.dto.request.ChangePasswordRequest;
//import com.teknowxa.audit.dto.request.CreateUserRequest;
//import com.teknowxa.audit.dto.response.ApiResponse;
//import com.teknowxa.audit.dto.response.UserResponse;
//import com.teknowxa.audit.service.UserService;
//import jakarta.validation.Valid;
//import lombok.RequiredArgsConstructor;
//import org.springframework.data.domain.Page;
//import org.springframework.data.domain.Pageable;
//import org.springframework.data.web.PageableDefault;
//import org.springframework.http.ResponseEntity;
//import org.springframework.security.access.prepost.PreAuthorize;
//import org.springframework.security.core.annotation.AuthenticationPrincipal;
//import org.springframework.security.core.userdetails.UserDetails;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.UUID;
//
//@RestController
//@RequestMapping("/api/v1/users")
//@RequiredArgsConstructor
//public class UserController {
//
//    private final UserService userService;
//
//    // =====================================================
//    // GET ALL USERS
//    // =====================================================
//
//    @GetMapping
//    @PreAuthorize("hasRole('ADMIN')")
//    public ResponseEntity<ApiResponse<Page<UserResponse>>> getAllUsers(
//            @PageableDefault(size = 20, sort = "createdAt")
//            Pageable pageable) {
//
//        return ResponseEntity.ok(
//                ApiResponse.success(
//                        userService.getAllUsers(pageable)
//                )
//        );
//    }
//
//    // =====================================================
//// CREATE USER (ADD THIS)
//// =====================================================
//
//    @PostMapping
//// @PreAuthorize("hasRole('ADMIN')")  // Temporarily comment for testing
//    public ResponseEntity<ApiResponse<UserResponse>> createUser(@Valid @RequestBody CreateUserRequest request) {
//        UserResponse createdUser = userService.createUser(request);
//        return ResponseEntity.status(201).body(
//                ApiResponse.success(createdUser, "User created successfully")
//        );
//    }
//
//
//    // =====================================================
//    // GET USER BY ID
//    // =====================================================
//
//    @GetMapping("/{id}")
//    @PreAuthorize("hasRole('ADMIN')")
//    public ResponseEntity<ApiResponse<UserResponse>> getUserById(
//            @PathVariable UUID id) {
//
//        return ResponseEntity.ok(
//                ApiResponse.success(
//                        userService.getUserById(id)
//                )
//        );
//    }
//
//    // =====================================================
//    // ACTIVATE USER
//    // =====================================================
//
//    @PatchMapping("/{id}/activate")
//    @PreAuthorize("hasRole('ADMIN')")
//    public ResponseEntity<ApiResponse<String>> activateUser(
//            @PathVariable UUID id) {
//
//        userService.activateUser(id);
//
//        return ResponseEntity.ok(
//                ApiResponse.success(
//                        "SUCCESS",
//                        "User activated successfully"
//                )
//        );
//    }
//
//    // =====================================================
//    // DEACTIVATE USER
//    // =====================================================
//
//    @PatchMapping("/{id}/deactivate")
//    @PreAuthorize("hasRole('ADMIN')")
//    public ResponseEntity<ApiResponse<String>> deactivateUser(
//            @PathVariable UUID id) {
//
//        userService.deactivateUser(id);
//
//        return ResponseEntity.ok(
//                ApiResponse.success(
//                        "SUCCESS",
//                        "User deactivated successfully"
//                )
//        );
//    }
//
//    // =====================================================
//    // CHANGE PASSWORD
//    // =====================================================
//
//    @PatchMapping("/{id}/password")
//    @PreAuthorize("hasRole('ADMIN')")
//    public ResponseEntity<ApiResponse<String>> changePassword(
//            @PathVariable UUID id,
//            @Valid @RequestBody ChangePasswordRequest request) {
//
//        userService.changePassword(
//                id,
//                request.getOldPassword(),
//                request.getNewPassword()
//        );
//
//        return ResponseEntity.ok(
//                ApiResponse.success(
//                        "SUCCESS",
//                        "Password changed successfully"
//                )
//        );
//    }
//
//    // =====================================================
//    // CURRENT USER PROFILE
//    // =====================================================
//
//    @GetMapping("/me")
//    public ResponseEntity<ApiResponse<String>> currentUser(
//            @AuthenticationPrincipal UserDetails userDetails) {
//
//        return ResponseEntity.ok(
//                ApiResponse.success(
//                        userDetails.getUsername()
//                )
//        );
//    }
//}