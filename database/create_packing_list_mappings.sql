-- ============================================
-- Packing List Supplier Item Mappings Table
-- Remembers how each supplier's Packing List descriptions/SKUs
-- map to internal CRM products, colors, sizes, and stock units.
-- ============================================

CREATE TABLE IF NOT EXISTS public.supplier_packing_mappings (
    mapping_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    supplier_scope TEXT NOT NULL DEFAULT '__GLOBAL__', -- supplier_id::text or '__GLOBAL__'
    supplier_id UUID REFERENCES public.suppliers(supplier_id) ON DELETE CASCADE,
    supplier_name_norm TEXT DEFAULT '',
    source_key TEXT NOT NULL, -- Normalized source description / SKU key
    source_description TEXT,  -- Original description from Packing List
    product_id UUID NOT NULL REFERENCES public.products(product_id) ON DELETE CASCADE,
    color VARCHAR(100) DEFAULT '',
    size VARCHAR(100) DEFAULT '',
    unit_mode VARCHAR(20) DEFAULT 'units' CHECK (unit_mode IN ('units', 'cartons')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE (supplier_scope, source_key)
);

CREATE INDEX IF NOT EXISTS idx_packing_mappings_supplier ON public.supplier_packing_mappings(supplier_id);
CREATE INDEX IF NOT EXISTS idx_packing_mappings_source_key ON public.supplier_packing_mappings(source_key);
CREATE INDEX IF NOT EXISTS idx_packing_mappings_scope_key ON public.supplier_packing_mappings(supplier_scope, source_key);

-- Keep updated_at current
DROP TRIGGER IF EXISTS update_supplier_packing_mappings_updated_at ON public.supplier_packing_mappings;
CREATE TRIGGER update_supplier_packing_mappings_updated_at
    BEFORE UPDATE ON public.supplier_packing_mappings
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

-- Enable RLS and split policies (consistent with fix_security_advisor_v2.sql)
ALTER TABLE public.supplier_packing_mappings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public Read Access" ON public.supplier_packing_mappings;
DROP POLICY IF EXISTS "Public Insert Access" ON public.supplier_packing_mappings;
DROP POLICY IF EXISTS "Public Update Access" ON public.supplier_packing_mappings;
DROP POLICY IF EXISTS "Public Delete Access" ON public.supplier_packing_mappings;

CREATE POLICY "Public Read Access" ON public.supplier_packing_mappings FOR SELECT USING (true);
CREATE POLICY "Public Insert Access" ON public.supplier_packing_mappings FOR INSERT WITH CHECK (true);
CREATE POLICY "Public Update Access" ON public.supplier_packing_mappings FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Public Delete Access" ON public.supplier_packing_mappings FOR DELETE USING (true);
