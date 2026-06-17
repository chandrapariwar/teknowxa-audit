package com.teknowxa.audit.dto;

import com.teknowxa.audit.entity.Company;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CompanyWithSubscriptionDTO {
    private String id;
    private String name;
    private String email;
    private String phone;
    private String status;

    public CompanyWithSubscriptionDTO(Company company) {
        this.id = company.getId().toString();
        this.name = company.getName();
        this.email = company.getEmail();
        this.phone = company.getPhone();
        this.status = company.getStatus();
    }
}