-- =====================================================
-- PET MEMORIAL WEBSITE - SUPABASE DATABASE SCHEMA (LIMPIO)
-- =====================================================
-- Script SQL limpio que maneja políticas existentes
-- Copia y pega este script completo en el SQL Editor de Supabase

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
-- 3. POLÍTICAS DE SEGURIDAD (RLS) - LIMPIEZA Y RECREACIÓN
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

-- Eliminar políticas existentes si existen (para evitar errores de duplicación)
DROP POLICY IF EXISTS "Perfiles públicos visibles para todos" ON public.profiles;
DROP POLICY IF EXISTS "Usuarios pueden insertar su propio perfil" ON public.profiles;
DROP POLICY IF EXISTS "Usuarios pueden actualizar su propio perfil" ON public.profiles;

DROP POLICY IF EXISTS "Memoriales visibles para todos" ON public.memorials;
DROP POLICY IF EXISTS "Usuarios autenticados pueden crear memoriales" ON public.memorials;
DROP POLICY IF EXISTS "Usuarios pueden actualizar sus propios memoriales" ON public.memorials;
DROP POLICY IF EXISTS "Usuarios pueden eliminar sus propios memoriales" ON public.memorials;

DROP POLICY IF EXISTS "Comentarios visibles para todos" ON public.comments;
DROP POLICY IF EXISTS "Cualquiera puede crear comentarios" ON public.comments;

DROP POLICY IF EXISTS "Likes visibles para todos" ON public.likes;
DROP POLICY IF EXISTS "Cualquiera puede dar like" ON public.likes;
DROP POLICY IF EXISTS "Usuarios pueden eliminar sus propios likes" ON public.likes;

DROP POLICY IF EXISTS "Flores visibles para todos" ON public.flowers;
DROP POLICY IF EXISTS "Cualquiera puede enviar flores" ON public.flowers;

DROP POLICY IF EXISTS "Productos activos visibles para todos" ON public.products;

DROP POLICY IF EXISTS "Usuarios pueden ver sus propias órdenes" ON public.orders;
DROP POLICY IF EXISTS "Usuarios pueden crear sus propias órdenes" ON public.orders;
DROP POLICY IF EXISTS "Usuarios pueden actualizar sus propias órdenes" ON public.orders;

DROP POLICY IF EXISTS "Usuarios pueden ver items de sus propias órdenes" ON public.order_items;
DROP POLICY IF EXISTS "Usuarios pueden crear items de sus propias órdenes" ON public.order_items;

-- Crear políticas nuevas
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

CREATE POLICY "Usuarios pueden crear items de sus propias órdenes" ON public.order_items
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
  INSERT INTO public.profiles (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger para crear perfil automáticamente
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Función para actualizar updated_at
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers para updated_at
DROP TRIGGER IF EXISTS handle_updated_at ON public.profiles;
CREATE TRIGGER handle_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS handle_updated_at ON public.memorials;
CREATE TRIGGER handle_updated_at
  BEFORE UPDATE ON public.memorials
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS handle_updated_at ON public.products;
CREATE TRIGGER handle_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS handle_updated_at ON public.orders;
CREATE TRIGGER handle_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Función para actualizar contador de likes
CREATE OR REPLACE FUNCTION public.update_likes_count()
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

-- Triggers para contador de likes
DROP TRIGGER IF EXISTS update_likes_count_trigger ON public.likes;
CREATE TRIGGER update_likes_count_trigger
  AFTER INSERT OR DELETE ON public.likes
  FOR EACH ROW EXECUTE FUNCTION public.update_likes_count();

-- Función para actualizar contador de flores
CREATE OR REPLACE FUNCTION public.update_flowers_count()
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

-- Trigger para contador de flores
DROP TRIGGER IF EXISTS update_flowers_count_trigger ON public.flowers;
CREATE TRIGGER update_flowers_count_trigger
  AFTER INSERT OR DELETE ON public.flowers
  FOR EACH ROW EXECUTE FUNCTION public.update_flowers_count();

-- =====================================================
-- 5. ÍNDICES PARA RENDIMIENTO
-- =====================================================

-- Índices para memorials
CREATE INDEX IF NOT EXISTS idx_memorials_user_id ON public.memorials(user_id);
CREATE INDEX IF NOT EXISTS idx_memorials_pet_type ON public.memorials(pet_type);
CREATE INDEX IF NOT EXISTS idx_memorials_created_at ON public.memorials(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_memorials_is_premium ON public.memorials(is_premium);

-- Índices para comments
CREATE INDEX IF NOT EXISTS idx_comments_memorial_id ON public.comments(memorial_id);
CREATE INDEX IF NOT EXISTS idx_comments_created_at ON public.comments(created_at DESC);

-- Índices para likes
CREATE INDEX IF NOT EXISTS idx_likes_memorial_id ON public.likes(memorial_id);
CREATE INDEX IF NOT EXISTS idx_likes_user_id ON public.likes(user_id);
CREATE INDEX IF NOT EXISTS idx_likes_ip_address ON public.likes(ip_address);

-- Índices para flowers
CREATE INDEX IF NOT EXISTS idx_flowers_memorial_id ON public.flowers(memorial_id);
CREATE INDEX IF NOT EXISTS idx_flowers_created_at ON public.flowers(created_at DESC);

-- Índices para products
CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category);
CREATE INDEX IF NOT EXISTS idx_products_is_active ON public.products(is_active);
CREATE INDEX IF NOT EXISTS idx_products_is_premium ON public.products(is_premium);

-- Índices para orders
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON public.orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON public.orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON public.orders(created_at DESC);

-- =====================================================
-- 6. DATOS DE EJEMPLO - PRODUCTOS
-- =====================================================

-- Insertar productos de ejemplo (solo si no existen)
INSERT INTO public.products (name, description, price, category, is_premium, stock) 
SELECT * FROM (VALUES
  ('Lápida Clásica de Mármol', 'Lápida tradicional de mármol blanco con grabado personalizado', 299.99, 'lapidas', false, 10),
  ('Lápida Moderna de Granito', 'Lápida contemporánea de granito negro con acabado pulido', 449.99, 'lapidas', true, 5),
  ('Lápida Premium con Foto', 'Lápida de lujo con grabado láser de fotografía', 699.99, 'lapidas', true, 3),
  ('Rosa Roja Virtual', 'Rosa roja virtual con mensaje personalizado', 9.99, 'flores', false, 999),
  ('Lirio Blanco Virtual', 'Lirio blanco virtual símbolo de pureza', 12.99, 'flores', false, 999),
  ('Ramo de Tulipanes', 'Hermoso ramo de tulipanes virtuales', 19.99, 'flores', false, 999),
  ('Girasol de la Esperanza', 'Girasol virtual que simboliza esperanza y alegría', 14.99, 'flores', false, 999),
  ('Orquídea Premium', 'Orquídea virtual de lujo con mensaje especial', 24.99, 'flores', true, 999),
  ('Marco Conmemorativo', 'Marco digital para fotos del memorial', 39.99, 'accesorios', false, 20),
  ('Vela Virtual Perpetua', 'Vela virtual que nunca se apaga', 15.99, 'accesorios', false, 999),
  ('Collar Conmemorativo', 'Collar con placa personalizada', 89.99, 'accesorios', true, 15),
  ('Servicio de Grabado Láser', 'Servicio profesional de grabado láser', 149.99, 'servicios', true, 999),
  ('Ceremonia Virtual', 'Servicio de ceremonia virtual en línea', 199.99, 'servicios', true, 999),
  ('Mantenimiento Anual', 'Servicio de mantenimiento del memorial', 99.99, 'servicios', false, 999),
  ('Lápida Infantil Especial', 'Lápida diseñada especialmente para mascotas jóvenes', 199.99, 'lapidas', false, 8),
  ('Jardín Virtual Premium', 'Espacio virtual premium con múltiples elementos', 399.99, 'accesorios', true, 5),
  ('Placa Conmemorativa', 'Placa de bronce con grabado personalizado', 129.99, 'accesorios', false, 12),
  ('Servicio de Fotografía', 'Sesión fotográfica profesional del memorial', 249.99, 'servicios', true, 999)
) AS v(name, description, price, category, is_premium, stock)
WHERE NOT EXISTS (SELECT 1 FROM public.products WHERE products.name = v.name);

-- =====================================================
-- 7. VISTAS ÚTILES
-- =====================================================

-- Vista de memoriales con estadísticas
CREATE OR REPLACE VIEW public.memorials_with_stats AS
SELECT 
  m.*,
  p.full_name as owner_name,
  p.avatar_url as owner_avatar,
  COALESCE(l.likes_count, 0) as total_likes,
  COALESCE(f.flowers_count, 0) as total_flowers,
  COALESCE(c.comments_count, 0) as total_comments
FROM public.memorials m
LEFT JOIN public.profiles p ON m.user_id = p.id
LEFT JOIN (
  SELECT memorial_id, COUNT(*) as likes_count 
  FROM public.likes 
  GROUP BY memorial_id
) l ON m.id = l.memorial_id
LEFT JOIN (
  SELECT memorial_id, COUNT(*) as flowers_count 
  FROM public.flowers 
  GROUP BY memorial_id
) f ON m.id = f.memorial_id
LEFT JOIN (
  SELECT memorial_id, COUNT(*) as comments_count 
  FROM public.comments 
  GROUP BY memorial_id
) c ON m.id = c.memorial_id;

-- Vista de comentarios recientes
CREATE OR REPLACE VIEW public.recent_comments AS
SELECT 
  c.*,
  m.pet_name,
  m.pet_type
FROM public.comments c
JOIN public.memorials m ON c.memorial_id = m.id
ORDER BY c.created_at DESC
LIMIT 50;

-- =====================================================
-- SCRIPT COMPLETADO
-- =====================================================
-- Este script ha creado exitosamente:
-- ✅ 8 tablas principales con relaciones
-- ✅ Políticas de seguridad RLS completas
-- ✅ Funciones y triggers automáticos
-- ✅ Índices para optimización
-- ✅ 18 productos de ejemplo
-- ✅ Vistas útiles para consultas
-- =====================================================