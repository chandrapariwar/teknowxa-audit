package com.teknowxa.audit.dto.request;
import lombok.Data;

@Data
public class UpdateProfileRequest {
    private String fullName;

    private String email;

    private String phone;
}
