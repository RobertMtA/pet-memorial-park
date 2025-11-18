-- =====================================================
-- TABLA DE FOTOS PARA MEMORIALES
-- =====================================================
-- Script para crear la tabla de fotos de memoriales
-- Ejecutar en el SQL Editor de Supabase

-- Crear tabla de fotos de memoriales
CREATE TABLE IF NOT EXISTS public.memorial_photos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  memorial_id UUID REFERENCES public.memorials(id) ON DELETE CASCADE NOT NULL,
  url TEXT NOT NULL,
  name TEXT,
  description TEXT CHECK (length(description) <= 500),
  file_size INTEGER, -- Tamaño en bytes
  file_type TEXT, -- MIME type (image/jpeg, image/png, etc.)
  width INTEGER,
  height INTEGER,
  upload_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear índices para mejorar el rendimiento
CREATE INDEX IF NOT EXISTS idx_memorial_photos_memorial_id ON public.memorial_photos(memorial_id);
CREATE INDEX IF NOT EXISTS idx_memorial_photos_upload_date ON public.memorial_photos(upload_date DESC);

-- Habilitar RLS (Row Level Security)
ALTER TABLE public.memorial_photos ENABLE ROW LEVEL SECURITY;

-- Política para que los usuarios puedan ver todas las fotos
CREATE POLICY "Anyone can view memorial photos" ON public.memorial_photos
  FOR SELECT USING (true);

-- Política para que solo el propietario del memorial pueda insertar fotos
CREATE POLICY "Memorial owners can insert photos" ON public.memorial_photos
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.memorials 
      WHERE memorials.id = memorial_photos.memorial_id 
      AND memorials.user_id = auth.uid()
    )
  );

-- Política para que solo el propietario del memorial pueda actualizar fotos
CREATE POLICY "Memorial owners can update photos" ON public.memorial_photos
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.memorials 
      WHERE memorials.id = memorial_photos.memorial_id 
      AND memorials.user_id = auth.uid()
    )
  );

-- Política para que solo el propietario del memorial pueda eliminar fotos
CREATE POLICY "Memorial owners can delete photos" ON public.memorial_photos
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.memorials 
      WHERE memorials.id = memorial_photos.memorial_id 
      AND memorials.user_id = auth.uid()
    )
  );

-- Función para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger para actualizar updated_at en memorial_photos
CREATE TRIGGER update_memorial_photos_updated_at 
  BEFORE UPDATE ON public.memorial_photos 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- SCRIPT COMPLETADO
-- =====================================================
-- 
-- ✅ Tabla memorial_photos creada
-- ✅ Índices para rendimiento
-- ✅ Políticas de seguridad RLS
-- ✅ Trigger para updated_at
-- 
-- Próximos pasos:
-- 1. Ejecutar este script en Supabase
-- 2. Crear funciones en supabase.js para manejar fotos
-- 3. Implementar callbacks en MemorialDetail
-- 
-- =====================================================