package com.teknowxa.audit.repository;

import com.teknowxa.audit.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserRepository extends JpaRepository<User, UUID> {

    // ========== BASIC FIND METHODS ==========

    Optional<User> findByUsername(String username);

    Optional<User> findByEmail(String email);

    Optional<User> findByEmailOrUsername(String email, String username);

    Optional<User> findByPasswordResetToken(String token);

    boolean existsByUsername(String username);

    boolean existsByEmail(String email);

    // ========== PAGINATION ==========

    Page<User> findByActiveTrue(Pageable pageable);

    Page<User> findByRoles_Name(String roleName, Pageable pageable);

    Page<User> findByDepartmentContainingIgnoreCase(String department, Pageable pageable);

    // ========== FIND BY ROLE ==========

    List<User> findByRoles_Name(String roleName);

    @Query("SELECT u FROM User u JOIN u.roles r WHERE r.name = :roleName")
    List<User> findUsersByRoleName(@Param("roleName") String roleName);

    // ========== UPDATE METHODS ==========

    @Modifying
    @Transactional
    @Query("UPDATE User u SET u.lastLoginAt = :lastLoginAt, u.lastLoginIp = :lastLoginIp WHERE u.id = :id")
    void updateLastLogin(@Param("id") UUID id,
                         @Param("lastLoginAt") LocalDateTime lastLoginAt,
                         @Param("lastLoginIp") String lastLoginIp);

    @Modifying
    @Transactional
    @Query("UPDATE User u SET u.failedLoginAttempts = :attempts WHERE u.id = :id")
    void updateFailedLoginAttempts(@Param("id") UUID id, @Param("attempts") int attempts);

    @Modifying
    @Transactional
    @Query("UPDATE User u SET u.failedLoginAttempts = 0, u.locked = false, u.lockedUntil = null WHERE u.id = :id")
    void resetFailedLoginAttempts(@Param("id") UUID id);

    @Modifying
    @Transactional
    @Query("UPDATE User u SET u.locked = true, u.lockedUntil = :lockedUntil WHERE u.id = :id")
    void lockUser(@Param("id") UUID id, @Param("lockedUntil") LocalDateTime lockedUntil);

    @Modifying
    @Transactional
    @Query("UPDATE User u SET u.password = :password WHERE u.id = :id")
    void updatePassword(@Param("id") UUID id, @Param("password") String password);

    // FIXED: Changed 'passwordResetExpiry' to 'passwordResetTokenExpiry'
    @Modifying
    @Transactional
    @Query("UPDATE User u SET u.passwordResetToken = :token, u.passwordResetTokenExpiry = :expiry WHERE u.email = :email")
    void setPasswordResetToken(@Param("email") String email,
                               @Param("token") String token,
                               @Param("expiry") LocalDateTime expiry);

    // ========== DASHBOARD STATS METHODS ==========

    @Query("SELECT COUNT(DISTINCT u.id) FROM User u WHERE u.lastLoginAt >= CURRENT_DATE")
    long countActiveUsersToday();

    @Query("SELECT r.name, COUNT(u) FROM User u JOIN u.roles r GROUP BY r.name")
    List<Object[]> countUsersByRole();

    @Query("SELECT u FROM User u WHERE u.createdAt >= :since ORDER BY u.createdAt DESC")
    List<User> findRecentUsers(@Param("since") LocalDateTime since, Pageable pageable);

    long countByActiveTrue();

    long countByLockedTrue();

    @Query("SELECT u FROM User u WHERE u.username LIKE %:keyword% OR u.email LIKE %:keyword%")
    Page<User> searchUsers(@Param("keyword") String keyword, Pageable pageable);

    @Query("SELECT COUNT(u), " +
            "SUM(CASE WHEN u.active = true THEN 1 ELSE 0 END), " +
            "SUM(CASE WHEN u.locked = true THEN 1 ELSE 0 END), " +
            "SUM(CASE WHEN u.lastLoginAt >= CURRENT_DATE THEN 1 ELSE 0 END) " +
            "FROM User u")
    List<Object[]> getUserStats();

    @Query("SELECT COUNT(DISTINCT u.id) FROM User u WHERE u.lastLoginAt >= :since")
    long countActiveUsersSince(@Param("since") LocalDateTime since);

    @Query("SELECT FUNCTION('DATE', u.createdAt), COUNT(u) FROM User u " +
            "WHERE u.createdAt >= :since GROUP BY FUNCTION('DATE', u.createdAt) ORDER BY FUNCTION('DATE', u.createdAt)")
    List<Object[]> getRegistrationTrend(@Param("since") LocalDateTime since);

    // ========== ADDITIONAL METHODS ==========

    @Query("SELECT COUNT(u) FROM User u WHERE u.active = true AND (u.lastLoginAt IS NULL OR u.lastLoginAt < :since)")
    long countInactiveUsersSince(@Param("since") LocalDateTime since);

    @Query("SELECT COUNT(u) FROM User u WHERE u.passwordResetToken IS NOT NULL AND u.passwordResetTokenExpiry > CURRENT_TIMESTAMP")
    long countUsersWithPendingPasswordReset();

    @Query("SELECT DISTINCT u FROM User u LEFT JOIN FETCH u.roles WHERE u.email = :email")
    Optional<User> findByEmailWithRoles(@Param("email") String email);

    @Modifying
    @Transactional
    @Query("UPDATE User u SET u.active = :active WHERE u.id = :id")
    void updateActiveStatus(@Param("id") UUID id, @Param("active") boolean active);

    @Modifying
    @Transactional
    @Query("UPDATE User u SET u.locked = :locked WHERE u.id = :id")
    void updateLockStatus(@Param("id") UUID id, @Param("locked") boolean locked);

    // ========== CLEAR PASSWORD RESET TOKEN ==========

    @Modifying
    @Transactional
    @Query("UPDATE User u SET u.passwordResetToken = null, u.passwordResetTokenExpiry = null WHERE u.id = :id")
    void clearPasswordResetToken(@Param("id") UUID id);

    @Modifying
    @Transactional
    @Query(value = "DELETE FROM user_roles WHERE user_id = :userId", nativeQuery = true)
    void deleteUserRolesByUserId(@Param("userId") UUID userId);

}