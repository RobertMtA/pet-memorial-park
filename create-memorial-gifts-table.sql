-- Crear tabla para regalos del memorial con mensajes
CREATE TABLE IF NOT EXISTS memorial_gifts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  memorial_id UUID NOT NULL REFERENCES memorials(id) ON DELETE CASCADE,
  product_name VARCHAR(255) NOT NULL,
  product_category VARCHAR(100) NOT NULL, -- 'flores', 'velas', 'accesorios', etc.
  product_image VARCHAR(500),
  quantity INTEGER DEFAULT 1,
  price DECIMAL(10,2),
  message TEXT, -- Mensaje personalizado del regalo
  sender_name VARCHAR(255) NOT NULL, -- Nombre de quien envía el regalo
  sender_email VARCHAR(255), -- Email opcional del remitente
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear índices para mejorar el rendimiento
CREATE INDEX IF NOT EXISTS idx_memorial_gifts_memorial_id ON memorial_gifts(memorial_id);
CREATE INDEX IF NOT EXISTS idx_memorial_gifts_category ON memorial_gifts(product_category);
CREATE INDEX IF NOT EXISTS idx_memorial_gifts_created_at ON memorial_gifts(created_at);

-- Habilitar RLS (Row Level Security)
ALTER TABLE memorial_gifts ENABLE ROW LEVEL SECURITY;

-- Política para permitir lectura pública de regalos
CREATE POLICY "Los regalos del memorial son públicos para lectura" ON memorial_gifts
  FOR SELECT USING (true);

-- Política para permitir inserción de regalos (cualquiera puede enviar un regalo)
CREATE POLICY "Cualquiera puede enviar regalos al memorial" ON memorial_gifts
  FOR INSERT WITH CHECK (true);

-- Política para permitir actualización solo al creador del memorial
CREATE POLICY "Solo el creador del memorial puede actualizar regalos" ON memorial_gifts
  FOR UPDATE USING (
    memorial_id IN (
      SELECT id FROM memorials WHERE user_id = auth.uid()
    )
  );

-- Política para permitir eliminación solo al creador del memorial
CREATE POLICY "Solo el creador del memorial puede eliminar regalos" ON memorial_gifts
  FOR DELETE USING (
    memorial_id IN (
      SELECT id FROM memorials WHERE user_id = auth.uid()
    )
  );

-- Función para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_memorial_gifts_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger para actualizar updated_at
CREATE TRIGGER update_memorial_gifts_updated_at
  BEFORE UPDATE ON memorial_gifts
  FOR EACH ROW
  EXECUTE FUNCTION update_memorial_gifts_updated_at();

-- Insertar algunos datos de ejemplo
INSERT INTO memorial_gifts (memorial_id, product_name, product_category, product_image, quantity, price, message, sender_name, sender_email) VALUES
-- Necesitarás reemplazar estos UUIDs con IDs reales de tus memoriales
-- ('memorial-uuid-aqui', 'Rosa Roja Eterna', 'flores', '/images/flowers/rosa-roja.jpg', 1, 25.99, 'Con amor infinito, siempre te recordaremos', 'Familia García', 'familia.garcia@email.com'),
-- ('memorial-uuid-aqui', 'Ramo de Lirios Blancos', 'flores', '/images/flowers/lirios-blancos.jpg', 1, 35.99, 'Descansa en paz, querida Luna', 'Vecinos del barrio', 'vecinos@email.com'),
-- ('memorial-uuid-aqui', 'Girasol de la Esperanza', 'flores', '/images/flowers/girasol.jpg', 1, 20.99, 'Tu alegría siempre brillará en nuestros corazones', 'Amigos del parque', 'amigos@email.com'),
-- ('memorial-uuid-aqui', 'Vela Conmemorativa Dorada', 'velas', '/images/products/vela-dorada.jpg', 2, 15.99, 'Que tu luz siempre nos guíe', 'Ana López', 'ana.lopez@email.com'),
-- ('memorial-uuid-aqui', 'Marco de Fotos Dorado', 'accesorios', '/images/products/marco-dorado.jpg', 1, 45.99, 'Para guardar tus mejores recuerdos', 'Carlos Mendez', 'carlos@email.com'),
-- ('memorial-uuid-aqui', 'Placa Conmemorativa Premium', 'accesorios', '/images/products/placa-premium.jpg', 1, 89.99, 'Luna - Compañera Fiel y Amorosa', 'María Rodríguez', 'maria@email.com'),
-- ('memorial-uuid-aqui', 'Collar Conmemorativo', 'accesorios', '/images/products/collar.jpg', 1, 29.99, 'Su collar favorito, ahora eterno', 'Pedro Sánchez', 'pedro@email.com');

COMMENT ON TABLE memorial_gifts IS 'Tabla para almacenar regalos enviados a los memoriales con mensajes personalizados';