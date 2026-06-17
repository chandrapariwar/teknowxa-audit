package com.teknowxa.audit.controller;

import com.teknowxa.audit.dto.request.CreateRuleRequest;
import com.teknowxa.audit.dto.response.ApiResponse;
import com.teknowxa.audit.entity.AuditRule;
import com.teknowxa.audit.service.RulesEngineService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/rules")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class RulesController {

    private final RulesEngineService rulesEngineService;

    @GetMapping
    public ResponseEntity<ApiResponse<Page<AuditRule>>> getRules(
            @RequestParam(required = false) String module,
            @PageableDefault(size = 20) Pageable pageable) {

        // ✅ FIX: getRules returns List, convert to Page
        List<AuditRule> rulesList = rulesEngineService.getRules(module, pageable);
        Page<AuditRule> rules = new PageImpl<>(rulesList, pageable, rulesList.size());
        return ResponseEntity.ok(ApiResponse.success(rules));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<AuditRule>> getRuleById(@PathVariable Long id) {
        AuditRule rule = rulesEngineService.findById(id);
        return ResponseEntity.ok(ApiResponse.success(rule));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<AuditRule>> createRule(@Valid @RequestBody CreateRuleRequest request) {
        AuditRule rule = rulesEngineService.createRule(request.toEntity());
        return ResponseEntity.status(201).body(ApiResponse.created(rule, "Audit rule created successfully"));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<AuditRule>> updateRule(@PathVariable Long id, @Valid @RequestBody CreateRuleRequest request) {
        AuditRule rule = rulesEngineService.updateRule(id, request.toEntity());
        return ResponseEntity.ok(ApiResponse.success(rule, "Rule updated successfully"));
    }

    @PatchMapping("/{id}/toggle")
    public ResponseEntity<ApiResponse<AuditRule>> toggleRule(@PathVariable Long id, @RequestParam boolean active) {
        AuditRule rule = rulesEngineService.toggleRule(id, active);
        return ResponseEntity.ok(ApiResponse.success(rule, active ? "Rule activated" : "Rule deactivated"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<String>> deleteRule(@PathVariable Long id) {
        rulesEngineService.removeRule(id);
        return ResponseEntity.ok(ApiResponse.success("SUCCESS", "Rule deleted"));
    }

    @PostMapping("/execute")
    public ResponseEntity<ApiResponse<String>> executeRules() {
        rulesEngineService.executeAllActiveRules();
        return ResponseEntity.ok(ApiResponse.success("SUCCESS", "Rules executed"));
    }

    @PostMapping("/{id}/execute")
    public ResponseEntity<ApiResponse<Map<String, Object>>> executeRule(@PathVariable Long id) {
        AuditRule rule = rulesEngineService.findById(id);
        Map<String, Object> result = rulesEngineService.executeRule(id, null);
        return ResponseEntity.ok(ApiResponse.success(result, "Rule executed"));
    }
}