-- =============================================
-- ACTUALIZAR POLÍTICAS RLS PARA ACCESO PÚBLICO
-- =============================================
-- Este script permite que usuarios no autenticados puedan ver
-- destinos, hospedajes, transportes, actividades y paquetes

-- Eliminar políticas antiguas que requieren autenticación
DROP POLICY IF EXISTS "Anyone can view active destinations" ON public.destinations;
DROP POLICY IF EXISTS "Anyone can view active providers" ON public.providers;
DROP POLICY IF EXISTS "Anyone can view available accommodations" ON public.accommodations;
DROP POLICY IF EXISTS "Anyone can view available transports" ON public.transports;
DROP POLICY IF EXISTS "Anyone can view available activities" ON public.activities;
DROP POLICY IF EXISTS "Anyone can view active packages" ON public.packages;

-- Crear nuevas políticas que permiten acceso público (anon)
-- DESTINATIONS - Acceso público para lectura
CREATE POLICY "Public can view active destinations"
  ON public.destinations FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

-- PROVIDERS - Acceso público para lectura
CREATE POLICY "Public can view active providers"
  ON public.providers FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

-- ACCOMMODATIONS - Acceso público para lectura
CREATE POLICY "Public can view available accommodations"
  ON public.accommodations FOR SELECT
  TO anon, authenticated
  USING (is_available = true);

-- TRANSPORTS - Acceso público para lectura
CREATE POLICY "Public can view available transports"
  ON public.transports FOR SELECT
  TO anon, authenticated
  USING (is_available = true);

-- ACTIVITIES - Acceso público para lectura
CREATE POLICY "Public can view available activities"
  ON public.activities FOR SELECT
  TO anon, authenticated
  USING (is_available = true);

-- PACKAGES - Acceso público para lectura
CREATE POLICY "Public can view active packages"
  ON public.packages FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

-- REVIEWS - Acceso público para lectura (solo ver, no crear)
CREATE POLICY "Public can view reviews"
  ON public.reviews FOR SELECT
  TO anon, authenticated
  USING (true);

-- Nota: Las políticas de escritura (INSERT, UPDATE, DELETE) siguen
-- requiriendo autenticación, lo cual es correcto para seguridad.



