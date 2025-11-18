-- =====================================================
-- VERIFICACIÓN DE LA TABLA NEWSLETTER_SUBSCRIPTIONS
-- =====================================================
-- Ejecutar después de crear la tabla principal

-- 1. Verificar que la tabla existe
SELECT 
  table_name, 
  table_type
FROM information_schema.tables 
WHERE table_name = 'newsletter_subscriptions';

-- 2. Verificar estructura de la tabla
SELECT 
  column_name, 
  data_type, 
  is_nullable,
  column_default
FROM information_schema.columns 
WHERE table_name = 'newsletter_subscriptions'
ORDER BY ordinal_position;

-- 3. Verificar índices
SELECT 
  indexname, 
  indexdef
FROM pg_indexes 
WHERE tablename = 'newsletter_subscriptions';

-- 4. Verificar políticas RLS
SELECT 
  policyname, 
  cmd, 
  qual, 
  with_check
FROM pg_policies 
WHERE tablename = 'newsletter_subscriptions';

-- 5. Probar inserción de datos
INSERT INTO newsletter_subscriptions (email) 
VALUES ('test@example.com')
ON CONFLICT (email) DO UPDATE SET 
  is_active = true,
  subscribed_at = CURRENT_TIMESTAMP;

-- 6. Verificar que los datos se insertaron
SELECT 
  id,
  email,
  subscribed_at,
  is_active,
  LENGTH(unsubscribe_token) as token_length,
  created_at,
  updated_at
FROM newsletter_subscriptions 
WHERE email IN ('robertogaona1985@gmail.com', 'test@example.com');

-- 7. Probar actualización (simular desuscripción)
UPDATE newsletter_subscriptions 
SET is_active = false 
WHERE email = 'test@example.com';

-- 8. Verificar que updated_at se actualizó automáticamente
SELECT 
  email,
  is_active,
  created_at,
  updated_at,
  (updated_at > created_at) as updated_correctly
FROM newsletter_subscriptions 
WHERE email = 'test@example.com';

-- 9. Limpiar datos de prueba
DELETE FROM newsletter_subscriptions 
WHERE email = 'test@example.com';

-- 10. Contar suscripciones activas
SELECT 
  COUNT(*) as total_subscriptions,
  COUNT(*) FILTER (WHERE is_active = true) as active_subscriptions,
  COUNT(*) FILTER (WHERE is_active = false) as inactive_subscriptions
FROM newsletter_subscriptions;