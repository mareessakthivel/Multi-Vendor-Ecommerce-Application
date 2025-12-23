BEGIN;

-- Categories
CREATE TABLE IF NOT EXISTS public.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  parent_id uuid NULL REFERENCES public.categories(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS categories_name_unique ON public.categories ((lower(name)));

-- Products (canonical)
CREATE TABLE IF NOT EXISTS public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NULL,
  brand text NULL,
  category_id uuid NULL REFERENCES public.categories(id) ON DELETE SET NULL,
  attributes jsonb NOT NULL DEFAULT '{}'::jsonb,
  is_active boolean NOT NULL DEFAULT true,
  created_by uuid NULL REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS products_category_idx ON public.products (category_id);

-- Product images
CREATE TABLE IF NOT EXISTS public.product_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  url text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS product_images_product_id_idx ON public.product_images (product_id, sort_order);

-- Seller stores
CREATE TABLE IF NOT EXISTS public.seller_stores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name text NOT NULL,
  logo_url text NULL,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (owner_id)
);

CREATE INDEX IF NOT EXISTS seller_stores_owner_id_idx ON public.seller_stores (owner_id);

-- Listings (seller offers)
CREATE TABLE IF NOT EXISTS public.listings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  seller_store_id uuid NOT NULL REFERENCES public.seller_stores(id) ON DELETE CASCADE,
  sku text NULL,
  price numeric(12,2) NOT NULL,
  mrp numeric(12,2) NULL,
  currency text NOT NULL DEFAULT 'INR',
  stock int NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (product_id, seller_store_id)
);

CREATE INDEX IF NOT EXISTS listings_active_idx ON public.listings (is_active, created_at DESC);
CREATE INDEX IF NOT EXISTS listings_seller_store_idx ON public.listings (seller_store_id);

-- updated_at triggers
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'set_products_updated_at') THEN
    CREATE TRIGGER set_products_updated_at
    BEFORE UPDATE ON public.products
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'set_seller_stores_updated_at') THEN
    CREATE TRIGGER set_seller_stores_updated_at
    BEFORE UPDATE ON public.seller_stores
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'set_listings_updated_at') THEN
    CREATE TRIGGER set_listings_updated_at
    BEFORE UPDATE ON public.listings
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
  END IF;
END$$;

-- Role helpers
CREATE OR REPLACE FUNCTION public.current_role()
RETURNS public.app_role
LANGUAGE sql
STABLE
AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid();
$$;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
AS $$
  SELECT COALESCE((SELECT role = 'admin'::public.app_role FROM public.profiles WHERE id = auth.uid()), false);
$$;

CREATE OR REPLACE FUNCTION public.is_seller()
RETURNS boolean
LANGUAGE sql
STABLE
AS $$
  SELECT COALESCE((SELECT role IN ('seller'::public.app_role, 'admin'::public.app_role) FROM public.profiles WHERE id = auth.uid()), false);
$$;

-- RLS
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seller_stores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.listings ENABLE ROW LEVEL SECURITY;

-- Policies: categories
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'categories' AND policyname = 'categories_select_public'
  ) THEN
    CREATE POLICY categories_select_public ON public.categories
      FOR SELECT USING (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'categories' AND policyname = 'categories_insert_admin'
  ) THEN
    CREATE POLICY categories_insert_admin ON public.categories
      FOR INSERT WITH CHECK (public.is_admin());
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'categories' AND policyname = 'categories_update_admin'
  ) THEN
    CREATE POLICY categories_update_admin ON public.categories
      FOR UPDATE USING (public.is_admin()) WITH CHECK (public.is_admin());
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'categories' AND policyname = 'categories_delete_admin'
  ) THEN
    CREATE POLICY categories_delete_admin ON public.categories
      FOR DELETE USING (public.is_admin());
  END IF;
END$$;

-- Policies: products
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'products' AND policyname = 'products_select'
  ) THEN
    CREATE POLICY products_select ON public.products
      FOR SELECT
      USING (is_active OR created_by = auth.uid() OR public.is_admin());
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'products' AND policyname = 'products_insert_seller'
  ) THEN
    CREATE POLICY products_insert_seller ON public.products
      FOR INSERT
      WITH CHECK (public.is_seller() AND created_by = auth.uid());
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'products' AND policyname = 'products_update_owner'
  ) THEN
    CREATE POLICY products_update_owner ON public.products
      FOR UPDATE
      USING (created_by = auth.uid() OR public.is_admin())
      WITH CHECK (created_by = auth.uid() OR public.is_admin());
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'products' AND policyname = 'products_delete_owner'
  ) THEN
    CREATE POLICY products_delete_owner ON public.products
      FOR DELETE
      USING (created_by = auth.uid() OR public.is_admin());
  END IF;
END$$;

-- Policies: product_images
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'product_images' AND policyname = 'product_images_select_public'
  ) THEN
    CREATE POLICY product_images_select_public ON public.product_images
      FOR SELECT USING (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'product_images' AND policyname = 'product_images_insert_owner'
  ) THEN
    CREATE POLICY product_images_insert_owner ON public.product_images
      FOR INSERT
      WITH CHECK (
        EXISTS (
          SELECT 1 FROM public.products p
          WHERE p.id = product_images.product_id
            AND (p.created_by = auth.uid() OR public.is_admin())
        )
      );
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'product_images' AND policyname = 'product_images_update_owner'
  ) THEN
    CREATE POLICY product_images_update_owner ON public.product_images
      FOR UPDATE
      USING (
        EXISTS (
          SELECT 1 FROM public.products p
          WHERE p.id = product_images.product_id
            AND (p.created_by = auth.uid() OR public.is_admin())
        )
      )
      WITH CHECK (
        EXISTS (
          SELECT 1 FROM public.products p
          WHERE p.id = product_images.product_id
            AND (p.created_by = auth.uid() OR public.is_admin())
        )
      );
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'product_images' AND policyname = 'product_images_delete_owner'
  ) THEN
    CREATE POLICY product_images_delete_owner ON public.product_images
      FOR DELETE
      USING (
        EXISTS (
          SELECT 1 FROM public.products p
          WHERE p.id = product_images.product_id
            AND (p.created_by = auth.uid() OR public.is_admin())
        )
      );
  END IF;
END$$;

-- Policies: seller_stores
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'seller_stores' AND policyname = 'seller_stores_select'
  ) THEN
    CREATE POLICY seller_stores_select ON public.seller_stores
      FOR SELECT
      USING (is_active OR owner_id = auth.uid() OR public.is_admin());
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'seller_stores' AND policyname = 'seller_stores_insert'
  ) THEN
    CREATE POLICY seller_stores_insert ON public.seller_stores
      FOR INSERT
      WITH CHECK (public.is_seller() AND owner_id = auth.uid());
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'seller_stores' AND policyname = 'seller_stores_update'
  ) THEN
    CREATE POLICY seller_stores_update ON public.seller_stores
      FOR UPDATE
      USING (owner_id = auth.uid() OR public.is_admin())
      WITH CHECK (owner_id = auth.uid() OR public.is_admin());
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'seller_stores' AND policyname = 'seller_stores_delete'
  ) THEN
    CREATE POLICY seller_stores_delete ON public.seller_stores
      FOR DELETE
      USING (owner_id = auth.uid() OR public.is_admin());
  END IF;
END$$;

-- Policies: listings
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'listings' AND policyname = 'listings_select'
  ) THEN
    CREATE POLICY listings_select ON public.listings
      FOR SELECT
      USING (
        (
          is_active
          AND EXISTS (SELECT 1 FROM public.products p WHERE p.id = listings.product_id AND p.is_active)
          AND EXISTS (SELECT 1 FROM public.seller_stores s WHERE s.id = listings.seller_store_id AND s.is_active)
        )
        OR EXISTS (SELECT 1 FROM public.seller_stores s WHERE s.id = listings.seller_store_id AND s.owner_id = auth.uid())
        OR public.is_admin()
      );
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'listings' AND policyname = 'listings_insert_owner'
  ) THEN
    CREATE POLICY listings_insert_owner ON public.listings
      FOR INSERT
      WITH CHECK (
        public.is_seller()
        AND EXISTS (SELECT 1 FROM public.seller_stores s WHERE s.id = listings.seller_store_id AND s.owner_id = auth.uid())
      );
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'listings' AND policyname = 'listings_update_owner'
  ) THEN
    CREATE POLICY listings_update_owner ON public.listings
      FOR UPDATE
      USING (
        EXISTS (SELECT 1 FROM public.seller_stores s WHERE s.id = listings.seller_store_id AND s.owner_id = auth.uid())
        OR public.is_admin()
      )
      WITH CHECK (
        EXISTS (SELECT 1 FROM public.seller_stores s WHERE s.id = listings.seller_store_id AND s.owner_id = auth.uid())
        OR public.is_admin()
      );
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'listings' AND policyname = 'listings_delete_owner'
  ) THEN
    CREATE POLICY listings_delete_owner ON public.listings
      FOR DELETE
      USING (
        EXISTS (SELECT 1 FROM public.seller_stores s WHERE s.id = listings.seller_store_id AND s.owner_id = auth.uid())
        OR public.is_admin()
      );
  END IF;
END$$;

COMMIT;