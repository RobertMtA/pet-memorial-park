-- =====================================================
-- PET MEMORIAL WEBSITE - SUPABASE DATABASE SCHEMA
-- =====================================================
-- Copia y pega este script completo en el SQL Editor de Supabase
-- Ejecuta todo el script de una vez para crear la base de datos completa

-- =====================================================
-- 1. CONFIGURACIÓN INICIAL
-- =====================================================

-- Habilitar extensiones necesarias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =====================================================
-- 2. TABLAS PRINCIPALES
-- =====================================================

-- Tabla de perfiles de usuario (extiende auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de memoriales de mascotas
CREATE TABLE IF NOT EXISTS public.memorials (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  pet_name TEXT NOT NULL,
  pet_type TEXT NOT NULL CHECK (pet_type IN ('perro', 'gato', 'ave', 'conejo', 'hamster', 'pez', 'reptil', 'otro')),
  birth_date DATE,
  death_date DATE,
  epitaph TEXT,
  description TEXT,
  image_url TEXT,
  tombstone_type TEXT DEFAULT 'classic' CHECK (tombstone_type IN ('classic', 'modern', 'premium', 'custom')),
  parcel_index INTEGER UNIQUE,
  is_premium BOOLEAN DEFAULT FALSE,
  likes_count INTEGER DEFAULT 0,
  flowers_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de comentarios
CREATE TABLE IF NOT EXISTS public.comments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  memorial_id UUID REFERENCES public.memorials(id) ON DELETE CASCADE NOT NULL,
  user_name TEXT NOT NULL,
  content TEXT NOT NULL CHECK (length(content) > 0 AND length(content) <= 1000),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de likes/me gusta
CREATE TABLE IF NOT EXISTS public.likes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  memorial_id UUID REFERENCES public.memorials(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  ip_address INET, -- Para likes anónimos
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  -- Constraint para evitar likes duplicados
  CONSTRAINT unique_user_like UNIQUE(memorial_id, user_id),
  CONSTRAINT unique_ip_like UNIQUE(memorial_id, ip_address),
  -- Al menos uno debe estar presente
  CONSTRAINT check_user_or_ip CHECK (user_id IS NOT NULL OR ip_address IS NOT NULL)
);

-- Tabla de compartidos/shares
CREATE TABLE IF NOT EXISTS public.shares (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  memorial_id UUID REFERENCES public.memorials(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  ip_address INET, -- Para shares anónimos
  shared_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  -- Constraint para evitar shares duplicados del mismo usuario/IP en un período corto
  CONSTRAINT unique_user_share UNIQUE(memorial_id, user_id),
  CONSTRAINT unique_ip_share UNIQUE(memorial_id, ip_address),
  -- Al menos uno debe estar presente
  CONSTRAINT check_user_or_ip_share CHECK (user_id IS NOT NULL OR ip_address IS NOT NULL)
);

-- Tabla de flores virtuales
CREATE TABLE IF NOT EXISTS public.flowers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  memorial_id UUID REFERENCES public.memorials(id) ON DELETE CASCADE NOT NULL,
  flower_type TEXT NOT NULL CHECK (flower_type IN ('rosa', 'lirio', 'tulipan', 'girasol', 'margarita', 'orquidea')),
  message TEXT CHECK (length(message) <= 500),
  sender_name TEXT NOT NULL CHECK (length(sender_name) > 0),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de productos de la tienda
CREATE TABLE IF NOT EXISTS public.products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL CHECK (price >= 0),
  category TEXT NOT NULL CHECK (category IN ('lapidas', 'flores', 'accesorios', 'servicios')),
  image_url TEXT,
  is_premium BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  stock INTEGER DEFAULT 0 CHECK (stock >= 0),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de órdenes/pedidos
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL CHECK (total_amount >= 0),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'cancelled', 'refunded')),
  payment_method TEXT CHECK (payment_method IN ('credit_card', 'paypal', 'bank_transfer')),
  payment_id TEXT, -- ID de la transacción del procesador de pagos
  shipping_address JSONB,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de items de órdenes
CREATE TABLE IF NOT EXISTS public.order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE NOT NULL,
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
  unit_price DECIMAL(10,2) NOT NULL CHECK (unit_price >= 0),
  total_price DECIMAL(10,2) GENERATED ALWAYS AS (quantity * unit_price) STORED
);

-- =====================================================
-- 3. POLÍTICAS DE SEGURIDAD (RLS)
-- =====================================================

-- Habilitar RLS en todas las tablas
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.memorials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flowers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

-- Políticas para profiles
CREATE POLICY "Perfiles públicos visibles para todos" ON public.profiles
  FOR SELECT USING (true);

CREATE POLICY "Usuarios pueden insertar su propio perfil" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Usuarios pueden actualizar su propio perfil" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Políticas para memorials
CREATE POLICY "Memoriales visibles para todos" ON public.memorials
  FOR SELECT USING (true);

CREATE POLICY "Usuarios autenticados pueden crear memoriales" ON public.memorials
  FOR INSERT WITH CHECK (auth.role() = 'authenticated' AND auth.uid() = user_id);

CREATE POLICY "Usuarios pueden actualizar sus propios memoriales" ON public.memorials
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Usuarios pueden eliminar sus propios memoriales" ON public.memorials
  FOR DELETE USING (auth.uid() = user_id);

-- Políticas para comments
CREATE POLICY "Comentarios visibles para todos" ON public.comments
  FOR SELECT USING (true);

CREATE POLICY "Cualquiera puede crear comentarios" ON public.comments
  FOR INSERT WITH CHECK (true);

-- Políticas para likes
CREATE POLICY "Likes visibles para todos" ON public.likes
  FOR SELECT USING (true);

CREATE POLICY "Cualquiera puede dar like" ON public.likes
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Usuarios pueden eliminar sus propios likes" ON public.likes
  FOR DELETE USING (
    (auth.uid() IS NOT NULL AND auth.uid() = user_id) OR 
    (auth.uid() IS NULL AND ip_address = inet_client_addr())
  );

-- Políticas para flowers
CREATE POLICY "Flores visibles para todos" ON public.flowers
  FOR SELECT USING (true);

CREATE POLICY "Cualquiera puede enviar flores" ON public.flowers
  FOR INSERT WITH CHECK (true);

-- Políticas para products
CREATE POLICY "Productos activos visibles para todos" ON public.products
  FOR SELECT USING (is_active = true);

-- Políticas para orders
CREATE POLICY "Usuarios pueden ver sus propias órdenes" ON public.orders
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Usuarios pueden crear sus propias órdenes" ON public.orders
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Usuarios pueden actualizar sus propias órdenes" ON public.orders
  FOR UPDATE USING (auth.uid() = user_id);

-- Políticas para order_items
CREATE POLICY "Usuarios pueden ver items de sus propias órdenes" ON public.order_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.orders 
      WHERE orders.id = order_items.order_id 
      AND orders.user_id = auth.uid()
    )
  );

CREATE POLICY "Usuarios pueden crear items en sus propias órdenes" ON public.order_items
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.orders 
      WHERE orders.id = order_items.order_id 
      AND orders.user_id = auth.uid()
    )
  );

-- =====================================================
-- 4. FUNCIONES Y TRIGGERS
-- =====================================================

-- Función para manejar nuevos usuarios
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id, 
    NEW.email, 
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1))
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger para nuevos usuarios
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Función para actualizar updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers para updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_memorials_updated_at
  BEFORE UPDATE ON public.memorials
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Función para actualizar contadores de likes
CREATE OR REPLACE FUNCTION public.update_memorial_likes_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE public.memorials 
    SET likes_count = likes_count + 1 
    WHERE id = NEW.memorial_id;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE public.memorials 
    SET likes_count = GREATEST(likes_count - 1, 0) 
    WHERE id = OLD.memorial_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger para contadores de likes
CREATE TRIGGER update_likes_count_trigger
  AFTER INSERT OR DELETE ON public.likes
  FOR EACH ROW EXECUTE FUNCTION public.update_memorial_likes_count();

-- Función para actualizar contadores de flores
CREATE OR REPLACE FUNCTION public.update_memorial_flowers_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE public.memorials 
    SET flowers_count = flowers_count + 1 
    WHERE id = NEW.memorial_id;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE public.memorials 
    SET flowers_count = GREATEST(flowers_count - 1, 0) 
    WHERE id = OLD.memorial_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger para contadores de flores
CREATE TRIGGER update_flowers_count_trigger
  AFTER INSERT OR DELETE ON public.flowers
  FOR EACH ROW EXECUTE FUNCTION public.update_memorial_flowers_count();

-- =====================================================
-- 5. ÍNDICES PARA RENDIMIENTO
-- =====================================================

CREATE INDEX IF NOT EXISTS idx_memorials_user_id ON public.memorials(user_id);
CREATE INDEX IF NOT EXISTS idx_memorials_parcel_index ON public.memorials(parcel_index) WHERE parcel_index IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_memorials_created_at ON public.memorials(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_comments_memorial_id ON public.comments(memorial_id);
CREATE INDEX IF NOT EXISTS idx_comments_created_at ON public.comments(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_likes_memorial_id ON public.likes(memorial_id);
CREATE INDEX IF NOT EXISTS idx_likes_user_id ON public.likes(user_id) WHERE user_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_flowers_memorial_id ON public.flowers(memorial_id);
CREATE INDEX IF NOT EXISTS idx_flowers_created_at ON public.flowers(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category);
CREATE INDEX IF NOT EXISTS idx_products_active ON public.products(is_active) WHERE is_active = true;
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON public.orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON public.orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON public.orders(created_at DESC);

-- =====================================================
-- 6. DATOS DE EJEMPLO
-- =====================================================

-- Insertar productos de ejemplo
INSERT INTO public.products (name, description, price, category, image_url, is_premium, stock) VALUES
('Lápida Clásica', 'Lápida tradicional de mármol blanco con grabado básico', 150.00, 'lapidas', '/images/tombstones/classic.jpg', false, 10),
('Lápida Premium', 'Lápida de granito negro con grabado personalizado y detalles dorados', 300.00, 'lapidas', '/images/tombstones/premium.jpg', true, 5),
('Lápida Moderna', 'Diseño contemporáneo en piedra natural con acabado pulido', 250.00, 'lapidas', '/images/tombstones/modern.jpg', true, 8),
('Lápida Personalizada', 'Lápida completamente personalizada con diseño único', 500.00, 'lapidas', '/images/tombstones/custom.jpg', true, 3),

('Rosas Rojas', 'Hermoso ramo de 12 rosas rojas frescas', 25.00, 'flores', '/images/flowers/roses.jpg', false, 50),
('Lirios Blancos', 'Elegantes lirios blancos, símbolo de pureza', 30.00, 'flores', '/images/flowers/lilies.jpg', false, 30),
('Tulipanes Amarillos', 'Alegres tulipanes amarillos para recordar momentos felices', 20.00, 'flores', '/images/flowers/tulips.jpg', false, 40),
('Girasoles', 'Radiantes girasoles que simbolizan lealtad y devoción', 28.00, 'flores', '/images/flowers/sunflowers.jpg', false, 25),
('Arreglo Premium', 'Arreglo floral premium con flores mixtas de temporada', 75.00, 'flores', '/images/flowers/premium-arrangement.jpg', true, 15),
('Orquídeas Blancas', 'Elegantes orquídeas blancas de larga duración', 45.00, 'flores', '/images/flowers/orchids.jpg', true, 20),

('Vela Conmemorativa', 'Vela especial aromática para recordar a tu mascota', 15.00, 'accesorios', '/images/accessories/candle.jpg', false, 100),
('Marco de Fotos Dorado', 'Marco elegante dorado para foto de mascota (20x25cm)', 35.00, 'accesorios', '/images/accessories/frame.jpg', false, 50),
('Placa Personalizada', 'Placa de bronce con mensaje personalizado grabado', 80.00, 'accesorios', '/images/accessories/plaque.jpg', true, 25),
('Collar Conmemorativo', 'Collar con colgante personalizado con nombre de la mascota', 60.00, 'accesorios', '/images/accessories/collar.jpg', true, 30),
('Urna Decorativa', 'Urna decorativa de cerámica para cenizas', 120.00, 'accesorios', '/images/accessories/urn.jpg', true, 15),

('Servicio de Cremación', 'Servicio completo de cremación para mascotas', 200.00, 'servicios', '/images/services/cremation.jpg', false, 999),
('Ceremonia Memorial', 'Organización de ceremonia memorial personalizada', 350.00, 'servicios', '/images/services/ceremony.jpg', true, 999),
('Transporte Especializado', 'Servicio de transporte digno para tu mascota', 100.00, 'servicios', '/images/services/transport.jpg', false, 999)

ON CONFLICT (id) DO NOTHING;

-- =====================================================
-- 7. VISTAS ÚTILES
-- =====================================================

-- Vista para memoriales con estadísticas
CREATE OR REPLACE VIEW public.memorials_with_stats AS
SELECT 
  m.*,
  COALESCE(p.full_name, p.email) as owner_name,
  p.avatar_url as owner_avatar
FROM public.memorials m
LEFT JOIN public.profiles p ON m.user_id = p.id;

-- Vista para comentarios recientes
CREATE OR REPLACE VIEW public.recent_comments AS
SELECT 
  c.*,
  m.pet_name,
  m.image_url as memorial_image
FROM public.comments c
JOIN public.memorials m ON c.memorial_id = m.id
ORDER BY c.created_at DESC;

-- =====================================================
-- SCRIPT COMPLETADO
-- =====================================================
-- 
-- ✅ Base de datos creada exitosamente
-- 
-- Próximos pasos:
-- 1. Configura las variables de entorno en tu aplicación
-- 2. Actualiza la URL y las claves de Supabase
-- 3. Prueba la conexión desde tu aplicación
-- 
-- =====================================================