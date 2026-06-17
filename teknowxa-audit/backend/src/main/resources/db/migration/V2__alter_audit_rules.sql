-- V2__alter_audit_rules.sql (Simplified)
-- Ensure threshold_value column exists
ALTER TABLE audit_rules ADD COLUMN IF NOT EXISTS threshold_value BIGINT;





