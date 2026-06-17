package com.teknowxa.audit.controller;

import com.teknowxa.audit.entity.Company;
import com.teknowxa.audit.dto.CompanyDTO;
import com.teknowxa.audit.service.CompanyService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;  // ← Remove PreAuthorize import

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/companies")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class CompanyController {

    private final CompanyService companyService;

    @GetMapping
    // @PreAuthorize("hasAnyAuthority('COMPANY_VIEW', 'ROLE_ADMIN')")  // ← COMMENT THIS LINE
    public ResponseEntity<List<Company>> getAll() {
        return ResponseEntity.ok(companyService.getAllCompanies());
    }

    @GetMapping("/{id}")
    // @PreAuthorize("hasAnyAuthority('COMPANY_VIEW', 'ROLE_ADMIN')")  // ← COMMENT THIS LINE
    public ResponseEntity<Company> getById(@PathVariable UUID id) {
        return ResponseEntity.ok(companyService.getCompanyById(id));
    }

    @PostMapping
    // @PreAuthorize("hasAnyAuthority('COMPANY_CREATE', 'ROLE_ADMIN')")  // ← COMMENT THIS LINE
    public ResponseEntity<Company> create(@RequestBody CompanyDTO dto) {
        return ResponseEntity.ok(companyService.createCompany(dto));
    }

    @PutMapping("/{id}")
    // @PreAuthorize("hasAnyAuthority('COMPANY_UPDATE', 'ROLE_ADMIN')")  // ← COMMENT THIS LINE
    public ResponseEntity<Company> update(@PathVariable UUID id, @RequestBody CompanyDTO dto) {
        return ResponseEntity.ok(companyService.updateCompany(id, dto));
    }

    @DeleteMapping("/{id}")
    // @PreAuthorize("hasAnyAuthority('COMPANY_DELETE', 'ROLE_ADMIN')")  // ← COMMENT THIS LINE
    public ResponseEntity<Map<String, String>> delete(@PathVariable UUID id) {
        companyService.deleteCompany(id);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Company deleted successfully");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        List<Company> companies = companyService.getAllCompanies();
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalCompanies", companies.size());
        stats.put("activeCompanies", companies.stream().filter(c -> "ACTIVE".equals(c.getStatus())).count());
        stats.put("totalEmployees", companies.stream().mapToInt(c -> c.getEmployeeCount() != null ? c.getEmployeeCount() : 0).sum());
        stats.put("industries", companies.stream().map(Company::getIndustry).distinct().count());
        return ResponseEntity.ok(stats);
    }
}