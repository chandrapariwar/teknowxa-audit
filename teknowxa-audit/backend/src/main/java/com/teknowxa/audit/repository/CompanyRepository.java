package com.teknowxa.audit.repository;

import com.teknowxa.audit.entity.Company;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface CompanyRepository extends JpaRepository<Company, UUID> {
    Optional<Company> findByName(String name);
    Optional<Company> findByRegistrationNumber(String registrationNumber);
    long countByStatus(String status);
}