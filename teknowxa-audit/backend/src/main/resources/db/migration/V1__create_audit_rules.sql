-- V1__create_audit_rules.sql (Corrected version)
CREATE TABLE IF NOT EXISTS audit_rules (
    id BIGSERIAL PRIMARY KEY,
    rule_name VARCHAR(255) NOT NULL,
    rule_type VARCHAR(100),
    threshold_value BIGINT,
    time_window_minutes INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);