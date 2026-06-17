--V4__enable_pgcrypto_and_convert_uuid.sql
ALTER TABLE api_logs
    ALTER COLUMN id DROP DEFAULT;

ALTER TABLE api_logs
    ALTER COLUMN id TYPE UUID
    USING gen_random_uuid();

ALTER TABLE api_logs
    ALTER COLUMN id SET DEFAULT gen_random_uuid();