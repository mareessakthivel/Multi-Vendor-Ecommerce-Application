BEGIN;

-- Categories
INSERT INTO public.categories (name, slug)
VALUES
  ('Electronics', 'electronics'),
  ('Fashion', 'fashion'),
  ('Home', 'home'),
  ('Beauty', 'beauty')
ON CONFLICT (slug) DO NOTHING;

COMMIT;