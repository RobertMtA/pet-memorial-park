-- Script SQL para insertar fotos de muestra y likes para el memorial de Luna
-- Memorial ID: 550e8400-e29b-41d4-a716-446655440000

-- Primero, insertar las fotos de muestra en la tabla memorial_photos
INSERT INTO public.memorial_photos (
  id,
  memorial_id,
  url,
  name,
  description,
  upload_date,
  file_size,
  file_type,
  width,
  height
) VALUES 
(
  'photo-1'::uuid,
  '550e8400-e29b-41d4-a716-446655440000'::uuid,
  'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=400&fit=crop&crop=face',
  'Luna jugando en el parque',
  'Luna disfrutando de un día soleado en el parque',
  '2024-01-10T14:30:00.000Z'::timestamp with time zone,
  245760,
  'image/jpeg',
  400,
  400
),
(
  'photo-2'::uuid,
  '550e8400-e29b-41d4-a716-446655440000'::uuid,
  'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop&crop=face',
  'Durmiendo en su lugar favorito',
  'Luna descansando en su cama favorita',
  '2024-01-08T16:45:00.000Z'::timestamp with time zone,
  198432,
  'image/jpeg',
  400,
  400
),
(
  'photo-3'::uuid,
  '550e8400-e29b-41d4-a716-446655440000'::uuid,
  'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=400&h=400&fit=crop&crop=face',
  'Primer día en casa',
  'El primer día que Luna llegó a nuestro hogar',
  '2024-01-05T09:15:00.000Z'::timestamp with time zone,
  312576,
  'image/jpeg',
  400,
  400
)
ON CONFLICT (id) DO NOTHING;

-- Crear algunos usuarios de muestra para los likes (opcional, solo si no existen)
-- Nota: En un entorno real, estos usuarios ya existirían en auth.users
-- Para este ejemplo, usaremos IPs anónimas en su lugar

-- Insertar likes de muestra usando IP addresses (para likes anónimos)
INSERT INTO public.photo_likes (
  photo_id,
  ip_address,
  created_at
) VALUES 
-- Likes para photo-1 (2 likes)
('photo-1'::uuid, '192.168.1.100'::inet, '2024-01-10T15:00:00.000Z'::timestamp with time zone),
('photo-1'::uuid, '192.168.1.101'::inet, '2024-01-10T16:30:00.000Z'::timestamp with time zone),

-- Likes para photo-2 (1 like)
('photo-2'::uuid, '192.168.1.100'::inet, '2024-01-08T17:00:00.000Z'::timestamp with time zone),

-- Likes para photo-3 (3 likes)
('photo-3'::uuid, '192.168.1.101'::inet, '2024-01-05T10:00:00.000Z'::timestamp with time zone),
('photo-3'::uuid, '192.168.1.102'::inet, '2024-01-05T11:15:00.000Z'::timestamp with time zone),
('photo-3'::uuid, '192.168.1.103'::inet, '2024-01-05T12:30:00.000Z'::timestamp with time zone)
ON CONFLICT (photo_id, ip_address) DO NOTHING;

-- Verificar que los datos se insertaron correctamente
SELECT 
  mp.name,
  mp.description,
  COUNT(pl.id) as total_likes
FROM public.memorial_photos mp
LEFT JOIN public.photo_likes pl ON mp.id = pl.photo_id
WHERE mp.memorial_id = '550e8400-e29b-41d4-a716-446655440000'::uuid
GROUP BY mp.id, mp.name, mp.description
ORDER BY mp.upload_date DESC;