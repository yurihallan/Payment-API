
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    external_id VARCHAR(255) UNIQUE,

    amount BIGINT NOT NULL CHECK (amount > 0),

    currency VARCHAR(3) NOT NULL DEFAULT 'BRL',

    status VARCHAR(30) NOT NULL DEFAULT 'PENDING'
        CHECK (status IN (
            'PENDING',
            'PROCESSING',
            'APPROVED',
            'REJECTED',
            'CANCELLED'
        )),

    provider VARCHAR(50) NOT NULL DEFAULT 'JUNTOS_SE_FAZ',

    description VARCHAR(255),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_payments_status
ON payments(status);

CREATE INDEX IF NOT EXISTS idx_payments_created_at
ON payments(created_at DESC);
