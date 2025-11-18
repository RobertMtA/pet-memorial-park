-- Crear el bucket de storage para fotos de memoriales
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'memorial-photos',
  'memorial-photos', 
  true,
  52428800, -- 50MB limit
  ARRAY['image/jpeg', 'image/png', 'image/gif', 'image/webp']
);

-- Políticas de acceso para el bucket
-- Permitir que cualquiera vea las fotos
CREATE POLICY "Anyone can view photos" ON storage.objects
  FOR SELECT USING (bucket_id = 'memorial-photos');

-- Permitir que usuarios autenticados suban fotos
CREATE POLICY "Authenticated users can upload photos" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'memorial-photos' 
    AND auth.role() = 'authenticated'
  );

-- Permitir que los usuarios eliminen sus propias fotos
CREATE POLICY "Users can delete their own photos" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'memorial-photos' 
    AND auth.role() = 'authenticated'
  );

-- Permitir que los usuarios actualicen sus propias fotos
CREATE POLICY "Users can update their own photos" ON storage.objects
  FOR UPDATE USING (
    bucket_id = 'memorial-photos' 
    AND auth.role() = 'authenticated'
  );