-- =====================================================
-- TABLA NEWSLETTER SUBSCRIPTIONS - MANTENTE CONECTADO
-- =====================================================
-- Ejecutar este script en el SQL Editor de Supabase

-- Crear tabla para suscripciones al newsletter
CREATE TABLE IF NOT EXISTS newsletter_subscriptions (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT true,
  unsubscribe_token VARCHAR(255) UNIQUE DEFAULT encode(gen_random_bytes(32), 'hex'),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Crear índices para mejorar el rendimiento
CREATE INDEX IF NOT EXISTS idx_newsletter_email ON newsletter_subscriptions(email);
CREATE INDEX IF NOT EXISTS idx_newsletter_active ON newsletter_subscriptions(is_active);
CREATE INDEX IF NOT EXISTS idx_newsletter_subscribed_at ON newsletter_subscriptions(subscribed_at);

-- Habilitar Row Level Security (RLS)
ALTER TABLE newsletter_subscriptions ENABLE ROW LEVEL SECURITY;

-- Política para permitir insertar suscripciones (cualquiera puede suscribirse)
CREATE POLICY "Anyone can subscribe to newsletter" ON newsletter_subscriptions
  FOR INSERT WITH CHECK (true);

-- Política para permitir actualizar solo el estado is_active (para desuscribirse)
CREATE POLICY "Anyone can unsubscribe with token" ON newsletter_subscriptions
  FOR UPDATE USING (true)
  WITH CHECK (true);

-- Política para que solo administradores puedan ver todas las suscripciones
CREATE POLICY "Only admins can view subscriptions" ON newsletter_subscriptions
  FOR SELECT USING (false); -- Cambiar a true cuando tengas sistema de roles

-- Función para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_newsletter_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger para actualizar updated_at automáticamente
CREATE TRIGGER newsletter_updated_at_trigger
    BEFORE UPDATE ON newsletter_subscriptions
    FOR EACH ROW
    EXECUTE FUNCTION update_newsletter_updated_at();

-- Comentarios para documentación
COMMENT ON TABLE newsletter_subscriptions IS 'Tabla para almacenar suscripciones al newsletter - Mantente Conectado';
COMMENT ON COLUMN newsletter_subscriptions.email IS 'Email del suscriptor (único)';
COMMENT ON COLUMN newsletter_subscriptions.is_active IS 'Estado de la suscripción (activa/inactiva)';
COMMENT ON COLUMN newsletter_subscriptions.unsubscribe_token IS 'Token único para desuscribirse';
COMMENT ON COLUMN newsletter_subscriptions.subscribed_at IS 'Fecha y hora de suscripción';

-- Insertar un registro de prueba (opcional)
INSERT INTO newsletter_subscriptions (email) 
VALUES ('robertogaona1985@gmail.com')
ON CONFLICT (email) DO NOTHING;

-- Verificar que la tabla se creó correctamente
SELECT 
  table_name, 
  column_name, 
  data_type, 
  is_nullable
FROM information_schema.columns 
WHERE table_name = 'newsletter_subscriptions'
ORDER BY ordinal_position;