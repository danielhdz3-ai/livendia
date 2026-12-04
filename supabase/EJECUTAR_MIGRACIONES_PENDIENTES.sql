-- ============================================
-- ⚡ EJECUTAR TODAS LAS MIGRACIONES PENDIENTES ⚡
-- ============================================
-- Este script ejecuta las migraciones que pueden no haberse aplicado
-- 1. Storage policies para documentos
-- 2. Columnas zone y postal_code en properties
-- ============================================

DO $$
BEGIN
  RAISE NOTICE '';
  RAISE NOTICE '╔══════════════════════════════════════════════════════╗';
  RAISE NOTICE '║        🔧 EJECUTANDO MIGRACIONES PENDIENTES          ║';
  RAISE NOTICE '╚══════════════════════════════════════════════════════╝';
  RAISE NOTICE '';

  -- ============================================
  -- PASO 1: Crear bucket de Storage si no existe
  -- ============================================
  RAISE NOTICE '📋 Paso 1/3: Verificando bucket de Storage...';
  
  -- Crear bucket 'documents' si no existe
  -- allowed_mime_types = NULL: el control de formatos se hace en la app
  -- (src/lib/order-document-upload.ts). Una lista blanca aquí bloquea .docx/.docx/.heic/.xls
  -- y otros formatos que la interfaz sí acepta.
  INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
  VALUES (
    'documents', 
    'documents', 
    false,
    52428800, -- 50MB limit
    NULL
  )
  ON CONFLICT (id) DO UPDATE 
  SET public = EXCLUDED.public,
      file_size_limit = EXCLUDED.file_size_limit,
      allowed_mime_types = EXCLUDED.allowed_mime_types;
  
  RAISE NOTICE '   ✓ Bucket "documents" configurado';
  RAISE NOTICE '';

  -- ============================================
  -- PASO 2: Crear políticas de Storage
  -- ============================================
  RAISE NOTICE '📋 Paso 2/3: Configurando políticas de Storage...';
  
  -- Eliminar políticas antiguas si existen
  DROP POLICY IF EXISTS "storage_documents_select" ON storage.objects;
  DROP POLICY IF EXISTS "storage_documents_insert" ON storage.objects;
  DROP POLICY IF EXISTS "storage_documents_delete" ON storage.objects;
  
  -- Política de SELECT (ver archivos)
  CREATE POLICY "storage_documents_select"
    ON storage.objects FOR SELECT TO authenticated
    USING (
      bucket_id = 'documents'
      AND (
        split_part(name, '/', 1) = auth.uid()::text
        OR public.is_admin()
      )
    );
  
  -- Política de INSERT (subir archivos)
  CREATE POLICY "storage_documents_insert"
    ON storage.objects FOR INSERT TO authenticated
    WITH CHECK (
      bucket_id = 'documents'
      AND split_part(name, '/', 1) = auth.uid()::text
    );
  
  -- Política de DELETE (eliminar archivos)
  CREATE POLICY "storage_documents_delete"
    ON storage.objects FOR DELETE TO authenticated
    USING (
      bucket_id = 'documents'
      AND (
        split_part(name, '/', 1) = auth.uid()::text
        OR public.is_admin()
      )
    );
  
  RAISE NOTICE '   ✓ Políticas de Storage creadas';
  RAISE NOTICE '';

  -- ============================================
  -- PASO 3: Añadir columnas zone y postal_code
  -- ============================================
  RAISE NOTICE '📋 Paso 3/3: Añadiendo columnas a properties...';
  
  -- Verificar si las columnas ya existen antes de crearlas
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema = 'public' 
    AND table_name = 'properties' 
    AND column_name = 'zone'
  ) THEN
    ALTER TABLE public.properties ADD COLUMN zone text;
    RAISE NOTICE '   ✓ Columna "zone" añadida';
  ELSE
    RAISE NOTICE '   ✓ Columna "zone" ya existe';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema = 'public' 
    AND table_name = 'properties' 
    AND column_name = 'postal_code'
  ) THEN
    ALTER TABLE public.properties ADD COLUMN postal_code text;
    RAISE NOTICE '   ✓ Columna "postal_code" añadida';
  ELSE
    RAISE NOTICE '   ✓ Columna "postal_code" ya existe';
  END IF;
  
  RAISE NOTICE '';

  -- ============================================
  -- VERIFICACIONES FINALES
  -- ============================================
  RAISE NOTICE '📋 Verificaciones finales...';
  
  -- Verificar bucket
  IF EXISTS (SELECT 1 FROM storage.buckets WHERE id = 'documents') THEN
    RAISE NOTICE '   ✓ Bucket "documents" confirmado';
  ELSE
    RAISE WARNING '   ⚠ Bucket "documents" no encontrado';
  END IF;
  
  -- Verificar políticas
  IF EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'storage' 
    AND tablename = 'objects' 
    AND policyname = 'storage_documents_select'
  ) THEN
    RAISE NOTICE '   ✓ Políticas de Storage confirmadas';
  ELSE
    RAISE WARNING '   ⚠ Políticas de Storage no encontradas';
  END IF;
  
  -- Verificar columnas
  IF EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema = 'public' 
    AND table_name = 'properties' 
    AND column_name IN ('zone', 'postal_code')
  ) THEN
    RAISE NOTICE '   ✓ Columnas zone/postal_code confirmadas';
  ELSE
    RAISE WARNING '   ⚠ Columnas zone/postal_code no encontradas';
  END IF;
  
  RAISE NOTICE '';
  RAISE NOTICE '╔══════════════════════════════════════════════════════╗';
  RAISE NOTICE '║              ✅ ¡MIGRACIONES COMPLETADAS!             ║';
  RAISE NOTICE '╚══════════════════════════════════════════════════════╝';
  RAISE NOTICE '';
  RAISE NOTICE '🎯 QUÉ HACER AHORA:';
  RAISE NOTICE '   1. Verifica que no hay warnings arriba';
  RAISE NOTICE '   2. Prueba subir un documento desde el panel de alquiler';
  RAISE NOTICE '   3. Verifica que el archivo se guarda correctamente';
  RAISE NOTICE '';
  
END $$;

-- ============================================
-- Cuotas administración alquiler (calendario día 1)
-- (mismo contenido que migrations/20260913194500_rental_admin_billing.sql)
-- ============================================

create table if not exists public.rental_admin_billing (
  client_id uuid primary key references public.profiles (id) on delete cascade,
  service_id uuid not null references public.services (id) on delete restrict,
  status text not null default 'active' check (status in ('active', 'suspended')),
  billing_method text not null default 'transfer' check (billing_method in ('transfer', 'stripe')),
  monthly_cents integer not null default 5900,
  started_on date not null default (current_date),
  first_period_amount_cents integer,
  suspended_at timestamptz,
  suspend_reason text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists rental_admin_billing_service_id_idx
  on public.rental_admin_billing (service_id);

create table if not exists public.rental_admin_fee_dues (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles (id) on delete cascade,
  service_id uuid not null references public.services (id) on delete restrict,
  due_date date not null,
  amount_cents integer not null,
  status text not null default 'pending' check (status in ('pending', 'paid', 'skipped')),
  order_id uuid references public.orders (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (client_id, service_id, due_date)
);

create index if not exists rental_admin_fee_dues_due_date_idx
  on public.rental_admin_fee_dues (due_date);
create index if not exists rental_admin_fee_dues_client_id_idx
  on public.rental_admin_fee_dues (client_id);

drop trigger if exists rental_admin_billing_updated_at on public.rental_admin_billing;
create trigger rental_admin_billing_updated_at
  before update on public.rental_admin_billing
  for each row execute procedure public.set_updated_at();

drop trigger if exists rental_admin_fee_dues_updated_at on public.rental_admin_fee_dues;
create trigger rental_admin_fee_dues_updated_at
  before update on public.rental_admin_fee_dues
  for each row execute procedure public.set_updated_at();

alter table public.rental_admin_billing enable row level security;
alter table public.rental_admin_fee_dues enable row level security;

drop policy if exists "rental_admin_billing_select_own_or_admin" on public.rental_admin_billing;
create policy "rental_admin_billing_select_own_or_admin"
  on public.rental_admin_billing for select
  using (client_id = auth.uid() or public.is_admin());

drop policy if exists "rental_admin_billing_admin_write" on public.rental_admin_billing;
create policy "rental_admin_billing_admin_write"
  on public.rental_admin_billing for all
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "rental_admin_fee_dues_select_own_or_admin" on public.rental_admin_fee_dues;
create policy "rental_admin_fee_dues_select_own_or_admin"
  on public.rental_admin_fee_dues for select
  using (client_id = auth.uid() or public.is_admin());

drop policy if exists "rental_admin_fee_dues_admin_write" on public.rental_admin_fee_dues;
create policy "rental_admin_fee_dues_admin_write"
  on public.rental_admin_fee_dues for all
  using (public.is_admin())
  with check (public.is_admin());

notify pgrst, 'reload schema';
