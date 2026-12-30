-- Add optional display nickname column to products table
-- Original product_name remains untouched for supplier orders, catalog matching, and internal rules
ALTER TABLE products ADD COLUMN IF NOT EXISTS nickname VARCHAR(255);

COMMENT ON COLUMN products.nickname IS 'Optional display nickname for the product while preserving the original product_name';
