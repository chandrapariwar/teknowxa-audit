-- Create api_logs table
--V3__create_api_logs_table.sql
CREATE TABLE IF NOT EXISTS api_logs (
    id BIGSERIAL PRIMARY KEY,
    request_id VARCHAR(255),
    endpoint VARCHAR(500),
    method VARCHAR(10),
    request_body TEXT,
    response_body TEXT,
    status_code INTEGER,
    response_time BIGINT,
    ip_address VARCHAR(50),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create other missing tables if any
-- Check your entity classes to see what other tables are needed