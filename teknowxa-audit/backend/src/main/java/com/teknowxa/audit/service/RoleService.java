package com.teknowxa.audit.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.teknowxa.audit.dto.request.RoleRequest;
import com.teknowxa.audit.entity.Permission;
import com.teknowxa.audit.entity.Role;
import com.teknowxa.audit.repository.RoleRepository;
import com.teknowxa.audit.repository.PermissionRepository;

import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Slf4j
@Service
@Transactional
public class RoleService {

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private PermissionRepository permissionRepository;

    // ✅ ADDED MISSING METHOD
    public List<Role> getAllRoles() {
        log.info("Fetching all roles");
        return roleRepository.findAll();
    }

    // ✅ ADDED MISSING METHOD
    public Role getRoleById(UUID roleId) {
        log.info("Fetching role by id: {}", roleId);
        return roleRepository.findById(roleId)
                .orElseThrow(() -> new RuntimeException("Role not found with id: " + roleId));
    }

    // ✅ ADDED MISSING METHOD
    public void deleteRole(UUID roleId) {
        log.info("Deleting role: {}", roleId);
        Role role = roleRepository.findById(roleId)
                .orElseThrow(() -> new RuntimeException("Role not found"));
        roleRepository.delete(role);
        log.info("Role deleted successfully: {}", role.getName());
    }

    // ✅ ADDED MISSING METHOD
    public void assignPermission(UUID roleId, UUID permissionId) {
        log.info("Assigning permission {} to role {}", permissionId, roleId);
        Role role = roleRepository.findById(roleId)
                .orElseThrow(() -> new RuntimeException("Role not found"));
        Permission permission = permissionRepository.findById(permissionId)
                .orElseThrow(() -> new RuntimeException("Permission not found"));

        Set<Permission> permissions = role.getPermissions();
        permissions.add(permission);
        role.setPermissions(permissions);
        roleRepository.save(role);
        log.info("Permission assigned successfully");
    }

    // ✅ ADDED MISSING METHOD
    public void removePermission(UUID roleId, UUID permissionId) {
        log.info("Removing permission {} from role {}", permissionId, roleId);
        Role role = roleRepository.findById(roleId)
                .orElseThrow(() -> new RuntimeException("Role not found"));

        Set<Permission> permissions = role.getPermissions();
        permissions.removeIf(p -> p.getId().equals(permissionId));
        role.setPermissions(permissions);
        roleRepository.save(role);
        log.info("Permission removed successfully");
    }

    public Role createRole(RoleRequest request) {
        log.info("Creating role: {}", request.getName());

        Role role = new Role();
        role.setName(request.getName());
        role.setDescription(request.getDescription());
        role.setSystemRole(false);
        role.setPermissions(new HashSet<>());

        return roleRepository.save(role);
    }

    public Role updateRole(UUID roleId, RoleRequest request) {
        log.info("Updating role: {}", roleId);

        Role role = roleRepository.findById(roleId)
                .orElseThrow(() -> new RuntimeException("Role not found"));

        if (request.getName() != null) {
            role.setName(request.getName());
        }
        if (request.getDescription() != null) {
            role.setDescription(request.getDescription());
        }

        return roleRepository.save(role);
    }

    public void assignPermissionsToRole(UUID roleId, Set<UUID> permissionIds) {
        log.info("Assigning permissions to role: {}", roleId);

        Role role = roleRepository.findById(roleId)
                .orElseThrow(() -> new RuntimeException("Role not found"));

        Set<Permission> permissions = new HashSet<>(permissionRepository.findAllById(permissionIds));
        role.setPermissions(permissions);

        roleRepository.save(role);

        for (Permission permission : permissions) {
            log.info("Assigned permission: {} to role: {}", permission.getName(), role.getName());
        }
    }

    public void removePermissionsFromRole(UUID roleId, Set<UUID> permissionIds) {
        log.info("Removing permissions from role: {}", roleId);

        Role role = roleRepository.findById(roleId)
                .orElseThrow(() -> new RuntimeException("Role not found"));

        Set<Permission> currentPermissions = role.getPermissions();
        currentPermissions.removeIf(permission -> permissionIds.contains(permission.getId()));
        role.setPermissions(currentPermissions);

        roleRepository.save(role);

        log.info("Permissions removed from role: {}", role.getName());
    }
}