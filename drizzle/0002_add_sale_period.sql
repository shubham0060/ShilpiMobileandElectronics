
-- Add sale period columns to products table
ALTER TABLE products ADD COLUMN IF NOT EXISTS sale_start_date TEXT;
ALTER TABLE products ADD COLUMN IF NOT EXISTS sale_end_date TEXT;
