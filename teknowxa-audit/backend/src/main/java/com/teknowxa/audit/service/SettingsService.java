package com.teknowxa.audit.service;

import com.teknowxa.audit.entity.SystemSetting;
import com.teknowxa.audit.exception.ResourceNotFoundException;
import com.teknowxa.audit.repository.SystemSettingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SettingsService {

    private final SystemSettingRepository settingsRepository;

    public List<SystemSetting> getAllSettings() {
        return settingsRepository.findAll();
    }

    public String getSetting(String key) {
        return settingsRepository.findBySettingKey(key)
                .map(SystemSetting::getSettingValue)
                .orElse(null);
    }

    @Transactional
    public SystemSetting updateSetting(String key, String value) {
        SystemSetting setting = settingsRepository.findBySettingKey(key)
                .orElse(SystemSetting.builder()
                        .settingKey(key)
                        .build());

        setting.setSettingValue(value);
        setting.setCategory(getCategoryForKey(key));

        return settingsRepository.save(setting);
    }

    @Transactional
    public List<SystemSetting> updateSettings(Map<String, String> settings) {
        return settings.entrySet().stream()
                .map(entry -> updateSetting(entry.getKey(), entry.getValue()))
                .collect(Collectors.toList());
    }

    private String getCategoryForKey(String key) {
        if (key.startsWith("email")) return "EMAIL";
        if (key.startsWith("auth")) return "AUTHENTICATION";
        if (key.startsWith("audit")) return "AUDIT";
        if (key.startsWith("report")) return "REPORT";
        return "GENERAL";
    }
}
