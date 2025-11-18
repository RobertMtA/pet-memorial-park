-- =====================================================
-- SCRIPT COMPLETO PARA CONFIGURAR SUPABASE
-- =====================================================
-- Ejecutar este script completo en el SQL Editor de Supabase

-- Habilitar extensiones necesarias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =====================================================
-- CREAR TABLAS NECESARIAS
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

-- =====================================================
-- INSERTAR DATOS DE MUESTRA
-- =====================================================

-- Insertar el memorial de muestra de Luna
INSERT INTO public.memorials (
  id,
  user_id,
  pet_name,
  pet_type,
  birth_date,
  death_date,
  epitaph,
  description,
  image_url,
  tombstone_type,
  parcel_index,
  is_premium,
  likes_count,
  flowers_count,
  created_at,
  updated_at
) VALUES (
  '550e8400-e29b-41d4-a716-446655440000',
  null, -- Memorial público sin usuario específico
  'Luna',
  'perro',
  '2018-03-15',
  '2024-01-10',
  'Siempre en nuestros corazones, querida Luna. Tu amor incondicional y tu alegría iluminaron nuestras vidas cada día.',
  'Luna era una Golden Retriever de corazón noble y espíritu juguetón. Durante sus 6 años de vida, nos enseñó el verdadero significado del amor incondicional.',
  '/images/pets/luna.jpg',
  'premium',
  1,
  true,
  0,
  0,
  '2024-01-10T18:00:00.000Z',
  '2024-01-10T18:00:00.000Z'
) ON CONFLICT (id) DO NOTHING;

-- Insertar comentarios de muestra
INSERT INTO public.comments (
  id,
  memorial_id,
  user_name,
  content,
  created_at
) VALUES 
(
  gen_random_uuid(),
  '550e8400-e29b-41d4-a716-446655440000',
  'María González',
  'Luna era una perrita muy especial. Siempre nos recibía con tanta alegría. La extrañamos mucho.',
  '2024-01-15T16:00:00.000Z'
),
(
  gen_random_uuid(),
  '550e8400-e29b-41d4-a716-446655440000',
  'Carlos Rodríguez',
  'Qué hermosos recuerdos tengo de Luna corriendo en el parque. Era tan juguetona y cariñosa.',
  '2024-01-16T11:30:00.000Z'
),
(
  gen_random_uuid(),
  '550e8400-e29b-41d4-a716-446655440000',
  'Ana Martínez',
  'Luna tenía una mirada tan dulce. Siempre será recordada con mucho amor.',
  '2024-01-17T13:45:00.000Z'
);

-- Insertar likes de muestra
INSERT INTO public.likes (
  id,
  memorial_id,
  user_id,
  ip_address,
  created_at
) VALUES 
(
  gen_random_uuid(),
  '550e8400-e29b-41d4-a716-446655440000',
  null,
  '192.168.1.100',
  '2024-01-15T16:05:00.000Z'
),
(
  gen_random_uuid(),
  '550e8400-e29b-41d4-a716-446655440000',
  null,
  '192.168.1.101',
  '2024-01-16T11:35:00.000Z'
),
(
  gen_random_uuid(),
  '550e8400-e29b-41d4-a716-446655440000',
  null,
  '192.168.1.102',
  '2024-01-17T13:50:00.000Z'
);

-- Insertar shares de muestra
INSERT INTO public.shares (
  id,
  memorial_id,
  user_id,
  ip_address,
  shared_at
) VALUES 
(
  gen_random_uuid(),
  '550e8400-e29b-41d4-a716-446655440000',
  null,
  '192.168.1.100',
  '2024-01-15T16:10:00.000Z'
),
(
  gen_random_uuid(),
  '550e8400-e29b-41d4-a716-446655440000',
  null,
  '192.168.1.103',
  '2024-01-18T09:20:00.000Z'
);

-- Insertar flores de muestra
INSERT INTO public.flowers (
  id,
  memorial_id,
  flower_type,
  message,
  sender_name,
  created_at
) VALUES 
(
  gen_random_uuid(),
  '550e8400-e29b-41d4-a716-446655440000',
  'rosa',
  'Para Luna, con todo nuestro amor. Siempre estarás en nuestros corazones.',
  'Familia García',
  '2024-01-15T17:00:00.000Z'
),
(
  gen_random_uuid(),
  '550e8400-e29b-41d4-a716-446655440000',
  'lirio',
  'Descansa en paz, dulce Luna. Fuiste la mejor compañera.',
  'Vecinos del barrio',
  '2024-01-16T12:00:00.000Z'
),
(
  gen_random_uuid(),
  '550e8400-e29b-41d4-a716-446655440000',
  'girasol',
  'Tu alegría iluminaba cada día. Te recordaremos siempre con una sonrisa.',
  'Amigos del parque',
  '2024-01-17T14:30:00.000Z'
);

-- =====================================================
-- CONFIGURAR POLÍTICAS DE SEGURIDAD (RLS)
-- =====================================================

-- Habilitar RLS en las tablas
ALTER TABLE public.memorials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shares ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flowers ENABLE ROW LEVEL SECURITY;

-- Políticas para memorials (lectura pública, escritura autenticada)
CREATE POLICY "Memorials are viewable by everyone" ON public.memorials
  FOR SELECT USING (true);

CREATE POLICY "Users can create memorials" ON public.memorials
  FOR INSERT WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can update their own memorials" ON public.memorials
  FOR UPDATE USING (auth.uid() = user_id OR user_id IS NULL);

-- Políticas para comments (lectura pública, escritura pública)
CREATE POLICY "Comments are viewable by everyone" ON public.comments
  FOR SELECT USING (true);

CREATE POLICY "Anyone can add comments" ON public.comments
  FOR INSERT WITH CHECK (true);

-- Políticas para likes (lectura pública, escritura pública)
CREATE POLICY "Likes are viewable by everyone" ON public.likes
  FOR SELECT USING (true);

CREATE POLICY "Anyone can add likes" ON public.likes
  FOR INSERT WITH CHECK (true);

-- Políticas para shares (lectura pública, escritura pública)
CREATE POLICY "Shares are viewable by everyone" ON public.shares
  FOR SELECT USING (true);

CREATE POLICY "Anyone can add shares" ON public.shares
  FOR INSERT WITH CHECK (true);

-- Políticas para flowers (lectura pública, escritura pública)
CREATE POLICY "Flowers are viewable by everyone" ON public.flowers
  FOR SELECT USING (true);

CREATE POLICY "Anyone can add flowers" ON public.flowers
  FOR INSERT WITH CHECK (true);