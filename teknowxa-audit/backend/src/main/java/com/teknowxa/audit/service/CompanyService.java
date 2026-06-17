package com.teknowxa.audit.service;

import com.teknowxa.audit.entity.Company;
import com.teknowxa.audit.dto.CompanyDTO;
import com.teknowxa.audit.repository.CompanyRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class CompanyService {

    private final CompanyRepository companyRepository;

    // ✅ FIXED: Added @Transactional to keep Hibernate session open
    @Transactional(readOnly = true)
    public List<Company> getAllCompanies() {
        try {
            log.info("Fetching all companies");
            List<Company> companies = companyRepository.findAll();

            // ✅ FIXED: Initialize lazy collections to avoid LazyInitializationException
            companies.forEach(company -> {
                if (company.getUserCompanies() != null) {
                    company.getUserCompanies().size(); // Force initialization
                }
            });

            return companies;
        } catch (Exception e) {
            log.error("Error fetching companies: {}", e.getMessage());
            e.printStackTrace();
            return new ArrayList<>();
        }
    }

    @Transactional(readOnly = true)
    public Company getCompanyById(UUID id) {
        log.info("Fetching company by id: {}", id);
        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Company not found with id: " + id));

        // ✅ FIXED: Initialize lazy collection
        if (company.getUserCompanies() != null) {
            company.getUserCompanies().size();
        }

        return company;
    }

    @Transactional
    public Company createCompany(CompanyDTO dto) {
        try {
            log.info("Creating new company: {}", dto.getName());

            Company company = new Company();
            company.setName(dto.getName());
            company.setRegistrationNumber(dto.getRegistrationNumber());
            company.setIndustry(dto.getIndustry());
            company.setAddress(dto.getAddress());
            company.setCity(dto.getCity());
            company.setState(dto.getState());
            company.setCountry(dto.getCountry());
            company.setPostalCode(dto.getPostalCode());
            company.setPhone(dto.getPhone());
            company.setEmail(dto.getEmail());
            company.setWebsite(dto.getWebsite());
            company.setEmployeeCount(dto.getEmployeeCount() != null ? dto.getEmployeeCount() : 0);
            company.setStatus(dto.getStatus() != null && !dto.getStatus().isEmpty() ? dto.getStatus() : "ACTIVE");
            company.setCreatedAt(LocalDateTime.now());
            company.setUpdatedAt(LocalDateTime.now());

            log.info("Company object created, about to save");
            Company saved = companyRepository.save(company);
            log.info("Company saved successfully with ID: {}", saved.getId());
            return saved;
        } catch (Exception e) {
            log.error("Error creating company: {}", e.getMessage());
            e.printStackTrace();
            throw new RuntimeException("Failed to create company: " + e.getMessage());
        }
    }

    @Transactional
    public Company updateCompany(UUID id, CompanyDTO dto) {
        log.info("Updating company: {}", id);

        Company company = getCompanyById(id);

        if (dto.getName() != null) company.setName(dto.getName());
        if (dto.getRegistrationNumber() != null) company.setRegistrationNumber(dto.getRegistrationNumber());
        if (dto.getIndustry() != null) company.setIndustry(dto.getIndustry());
        if (dto.getAddress() != null) company.setAddress(dto.getAddress());
        if (dto.getCity() != null) company.setCity(dto.getCity());
        if (dto.getState() != null) company.setState(dto.getState());
        if (dto.getCountry() != null) company.setCountry(dto.getCountry());
        if (dto.getPostalCode() != null) company.setPostalCode(dto.getPostalCode());
        if (dto.getPhone() != null) company.setPhone(dto.getPhone());
        if (dto.getEmail() != null) company.setEmail(dto.getEmail());
        if (dto.getWebsite() != null) company.setWebsite(dto.getWebsite());
        if (dto.getEmployeeCount() != null) company.setEmployeeCount(dto.getEmployeeCount());
        if (dto.getStatus() != null) company.setStatus(dto.getStatus());

        company.setUpdatedAt(LocalDateTime.now());

        return companyRepository.save(company);
    }

    @Transactional
    public void deleteCompany(UUID id) {
        log.info("Deleting company: {}", id);
        Company company = getCompanyById(id);
        companyRepository.delete(company);
        log.info("Company deleted successfully: {}", company.getName());
    }
}