-- =====================================================
-- DATOS DE MUESTRA PARA EL MEMORIAL DE LUNA
-- =====================================================
-- Ejecutar este script después de crear las tablas principales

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