-- =====================================================
-- CORREGIR POLÍTICAS RLS PARA NEWSLETTER
-- =====================================================
-- Ejecutar este script para solucionar problemas de permisos

-- 1. Eliminar políticas existentes que pueden estar causando problemas
DROP POLICY IF EXISTS "Anyone can subscribe to newsletter" ON newsletter_subscriptions;
DROP POLICY IF EXISTS "Anyone can unsubscribe with token" ON newsletter_subscriptions;
DROP POLICY IF EXISTS "Only admins can view subscriptions" ON newsletter_subscriptions;

-- 2. Crear políticas más permisivas para que funcione correctamente

-- Política para permitir insertar suscripciones (cualquiera puede suscribirse)
CREATE POLICY "Enable insert for newsletter subscriptions" ON newsletter_subscriptions
  FOR INSERT WITH CHECK (true);

-- Política para permitir actualizar suscripciones (para desuscribirse)
CREATE POLICY "Enable update for newsletter subscriptions" ON newsletter_subscriptions
  FOR UPDATE USING (true) WITH CHECK (true);

-- Política para permitir leer suscripciones (necesario para verificar duplicados)
CREATE POLICY "Enable select for newsletter subscriptions" ON newsletter_subscriptions
  FOR SELECT USING (true);

-- 3. Verificar que las políticas se aplicaron correctamente
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual,
  with_check
FROM pg_policies 
WHERE tablename = 'newsletter_subscriptions';

-- 4. Probar inserción directa
INSERT INTO newsletter_subscriptions (email) 
VALUES ('test-' || extract(epoch from now()) || '@example.com')
ON CONFLICT (email) DO UPDATE SET 
  is_active = true,
  subscribed_at = CURRENT_TIMESTAMP;

-- 5. Verificar que la inserción funcionó
SELECT 
  COUNT(*) as total_subscriptions,
  MAX(created_at) as last_subscription
FROM newsletter_subscriptions;

-- 6. Limpiar el registro de prueba
DELETE FROM newsletter_subscriptions 
WHERE email LIKE 'test-%@example.com';