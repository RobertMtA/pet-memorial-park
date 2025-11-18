-- Crear tabla para suscripciones al newsletter
CREATE TABLE IF NOT EXISTS newsletter_subscriptions (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT true,
    unsubscribe_token VARCHAR(255) UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Crear índices para mejorar el rendimiento
CREATE INDEX IF NOT EXISTS idx_newsletter_email ON newsletter_subscriptions(email);
CREATE INDEX IF NOT EXISTS idx_newsletter_active ON newsletter_subscriptions(is_active);
CREATE INDEX IF NOT EXISTS idx_newsletter_subscribed_at ON newsletter_subscriptions(subscribed_at);

-- Función para generar token de desuscripción
CREATE OR REPLACE FUNCTION generate_unsubscribe_token()
RETURNS TRIGGER AS $$
BEGIN
    NEW.unsubscribe_token = encode(gen_random_bytes(32), 'hex');
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger para generar automáticamente el token de desuscripción
CREATE TRIGGER newsletter_unsubscribe_token_trigger
    BEFORE INSERT ON newsletter_subscriptions
    FOR EACH ROW
    EXECUTE FUNCTION generate_unsubscribe_token();

-- Función para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_newsletter_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger para actualizar updated_at
CREATE TRIGGER newsletter_updated_at_trigger
    BEFORE UPDATE ON newsletter_subscriptions
    FOR EACH ROW
    EXECUTE FUNCTION update_newsletter_updated_at();

-- Comentarios para documentación
COMMENT ON TABLE newsletter_subscriptions IS 'Tabla para almacenar suscripciones al newsletter';
COMMENT ON COLUMN newsletter_subscriptions.email IS 'Email del suscriptor (único)';
COMMENT ON COLUMN newsletter_subscriptions.is_active IS 'Estado de la suscripción (activa/inactiva)';
COMMENT ON COLUMN newsletter_subscriptions.unsubscribe_token IS 'Token único para desuscribirse';
COMMENT ON COLUMN newsletter_subscriptions.subscribed_at IS 'Fecha y hora de suscripción';