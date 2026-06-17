package com.teknowxa.audit.repository;

import com.teknowxa.audit.entity.UserCompany;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserCompanyRepository extends JpaRepository<UserCompany, UUID> {
    List<UserCompany> findByUserId(UUID userId);
    List<UserCompany> findByCompanyId(UUID companyId);
    Optional<UserCompany> findByUserIdAndCompanyId(UUID userId, UUID companyId);
}
