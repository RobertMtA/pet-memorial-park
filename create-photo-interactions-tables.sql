-- =====================================================
-- TABLAS PARA INTERACCIONES CON FOTOS
-- =====================================================
-- Script para crear tablas de comentarios y likes de fotos
-- Ejecutar en el SQL Editor de Supabase

-- Crear tabla de comentarios de fotos
CREATE TABLE IF NOT EXISTS public.photo_comments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  photo_id UUID REFERENCES public.memorial_photos(id) ON DELETE CASCADE NOT NULL,
  user_name TEXT NOT NULL CHECK (length(user_name) > 0 AND length(user_name) <= 50),
  content TEXT NOT NULL CHECK (length(content) > 0 AND length(content) <= 300),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear tabla de likes de fotos
CREATE TABLE IF NOT EXISTS public.photo_likes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  photo_id UUID REFERENCES public.memorial_photos(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  ip_address INET, -- Para likes anónimos
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  -- Constraint para evitar likes duplicados
  CONSTRAINT unique_user_photo_like UNIQUE(photo_id, user_id),
  CONSTRAINT unique_ip_photo_like UNIQUE(photo_id, ip_address),
  -- Al menos uno debe estar presente
  CONSTRAINT check_user_or_ip_photo CHECK (user_id IS NOT NULL OR ip_address IS NOT NULL)
);

-- Crear índices para mejorar el rendimiento
CREATE INDEX IF NOT EXISTS idx_photo_comments_photo_id ON public.photo_comments(photo_id);
CREATE INDEX IF NOT EXISTS idx_photo_comments_created_at ON public.photo_comments(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_photo_likes_photo_id ON public.photo_likes(photo_id);
CREATE INDEX IF NOT EXISTS idx_photo_likes_user_id ON public.photo_likes(user_id);
CREATE INDEX IF NOT EXISTS idx_photo_likes_created_at ON public.photo_likes(created_at DESC);

-- Habilitar RLS (Row Level Security)
ALTER TABLE public.photo_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.photo_likes ENABLE ROW LEVEL SECURITY;

-- Políticas para photo_comments
CREATE POLICY "Anyone can view photo comments" ON public.photo_comments
  FOR SELECT USING (true);

CREATE POLICY "Anyone can create photo comments" ON public.photo_comments
  FOR INSERT WITH CHECK (true);

-- Políticas para photo_likes
CREATE POLICY "Anyone can view photo likes" ON public.photo_likes
  FOR SELECT USING (true);

CREATE POLICY "Anyone can create photo likes" ON public.photo_likes
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can delete their own photo likes" ON public.photo_likes
  FOR DELETE USING (
    (auth.uid() IS NOT NULL AND auth.uid() = user_id) OR 
    (auth.uid() IS NULL AND ip_address = inet_client_addr())
  );

-- Función para actualizar contador de likes de fotos
CREATE OR REPLACE FUNCTION public.update_photo_likes_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    -- Incrementar contador de likes en memorial_photos si existe la columna
    UPDATE public.memorial_photos 
    SET likes_count = COALESCE(likes_count, 0) + 1 
    WHERE id = NEW.photo_id;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    -- Decrementar contador de likes en memorial_photos si existe la columna
    UPDATE public.memorial_photos 
    SET likes_count = GREATEST(COALESCE(likes_count, 0) - 1, 0) 
    WHERE id = OLD.photo_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Función para actualizar contador de comentarios de fotos
CREATE OR REPLACE FUNCTION public.update_photo_comments_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    -- Incrementar contador de comentarios en memorial_photos si existe la columna
    UPDATE public.memorial_photos 
    SET comments_count = COALESCE(comments_count, 0) + 1 
    WHERE id = NEW.photo_id;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    -- Decrementar contador de comentarios en memorial_photos si existe la columna
    UPDATE public.memorial_photos 
    SET comments_count = GREATEST(COALESCE(comments_count, 0) - 1, 0) 
    WHERE id = OLD.photo_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Agregar columnas de contadores a memorial_photos si no existen
ALTER TABLE public.memorial_photos 
ADD COLUMN IF NOT EXISTS likes_count INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS comments_count INTEGER DEFAULT 0;

-- Triggers para contadores de likes de fotos
DROP TRIGGER IF EXISTS update_photo_likes_count_trigger ON public.photo_likes;
CREATE TRIGGER update_photo_likes_count_trigger
  AFTER INSERT OR DELETE ON public.photo_likes
  FOR EACH ROW EXECUTE FUNCTION public.update_photo_likes_count();

-- Triggers para contadores de comentarios de fotos
DROP TRIGGER IF EXISTS update_photo_comments_count_trigger ON public.photo_comments;
CREATE TRIGGER update_photo_comments_count_trigger
  AFTER INSERT OR DELETE ON public.photo_comments
  FOR EACH ROW EXECUTE FUNCTION public.update_photo_comments_count();

-- Vista para fotos con estadísticas
CREATE OR REPLACE VIEW public.photos_with_stats AS
SELECT 
  p.*,
  COALESCE(l.likes_count, 0) as total_likes,
  COALESCE(c.comments_count, 0) as total_comments
FROM public.memorial_photos p
LEFT JOIN (
  SELECT photo_id, COUNT(*) as likes_count 
  FROM public.photo_likes 
  GROUP BY photo_id
) l ON p.id = l.photo_id
LEFT JOIN (
  SELECT photo_id, COUNT(*) as comments_count 
  FROM public.photo_comments 
  GROUP BY photo_id
) c ON p.id = c.photo_id;

-- =====================================================
-- SCRIPT COMPLETADO
-- 
-- ✅ Tabla photo_comments creada
-- ✅ Tabla photo_likes creada
-- ✅ Índices para rendimiento
-- ✅ Políticas de seguridad RLS
-- ✅ Funciones y triggers para contadores
-- ✅ Vista con estadísticas
-- 
-- Próximos pasos:
-- 1. Ejecutar este script en Supabase
-- 2. Crear funciones en supabase.js para manejar interacciones
-- 3. Integrar componentes en PhotoAlbum
-- 
-- =====================================================