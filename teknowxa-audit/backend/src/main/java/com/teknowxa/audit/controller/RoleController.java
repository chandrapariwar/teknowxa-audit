package com.teknowxa.audit.controller;

import com.teknowxa.audit.dto.request.RoleRequest;
import com.teknowxa.audit.dto.response.ApiResponse;
import com.teknowxa.audit.entity.Role;
import com.teknowxa.audit.service.RoleService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/roles")
@RequiredArgsConstructor
public class RoleController {

    private final RoleService roleService;

    @GetMapping
    @PreAuthorize("hasAuthority('roles:read')")
    public ResponseEntity<ApiResponse<List<Role>>> getAllRoles() {
        return ResponseEntity.ok(ApiResponse.success(roleService.getAllRoles()));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAuthority('roles:read')")
    public ResponseEntity<ApiResponse<Role>> getRoleById(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.success(roleService.getRoleById(id)));
    }

    @PostMapping
    @PreAuthorize("hasAuthority('roles:write')")
    public ResponseEntity<ApiResponse<Role>> createRole(@Valid @RequestBody RoleRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(roleService.createRole(request)));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('roles:write')")
    public ResponseEntity<ApiResponse<Role>> updateRole(@PathVariable UUID id, @Valid @RequestBody RoleRequest request) {
        return ResponseEntity.ok(ApiResponse.success(roleService.updateRole(id, request)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('roles:delete')")
    public ResponseEntity<ApiResponse<Void>> deleteRole(@PathVariable UUID id) {
        roleService.deleteRole(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Role deleted successfully"));
    }

    // ✅ FIXED: Return ApiResponse<Void> instead of ApiResponse<Role>
    @PostMapping("/{roleId}/permissions/{permissionId}")
    @PreAuthorize("hasAuthority('roles:write')")
    public ResponseEntity<ApiResponse<Void>> assignPermission(@PathVariable UUID roleId, @PathVariable UUID permissionId) {
        roleService.assignPermission(roleId, permissionId);
        return ResponseEntity.ok(ApiResponse.success(null, "Permission assigned successfully"));
    }

    // ✅ FIXED: Return ApiResponse<Void> instead of ApiResponse<Role>
    @DeleteMapping("/{roleId}/permissions/{permissionId}")
    @PreAuthorize("hasAuthority('roles:write')")
    public ResponseEntity<ApiResponse<Void>> removePermission(@PathVariable UUID roleId, @PathVariable UUID permissionId) {
        roleService.removePermission(roleId, permissionId);
        return ResponseEntity.ok(ApiResponse.success(null, "Permission removed successfully"));
    }
}