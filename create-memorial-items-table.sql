-- Tabla para asociar productos comprados con memoriales específicos
CREATE TABLE IF NOT EXISTS public.memorial_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  memorial_id UUID REFERENCES public.memorials(id) ON DELETE CASCADE NOT NULL,
  order_item_id UUID REFERENCES public.order_items(id) ON DELETE CASCADE NOT NULL,
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  
  -- Información del producto aplicado
  product_name TEXT NOT NULL,
  product_category TEXT NOT NULL,
  product_image_url TEXT,
  
  -- Estado y configuración
  is_active BOOLEAN DEFAULT TRUE,
  position_x INTEGER DEFAULT 0, -- Para posicionamiento visual
  position_y INTEGER DEFAULT 0,
  applied_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Constraint para evitar duplicados
  CONSTRAINT unique_memorial_order_item UNIQUE(memorial_id, order_item_id)
);

-- Habilitar RLS
ALTER TABLE public.memorial_items ENABLE ROW LEVEL SECURITY;

-- Políticas de seguridad
CREATE POLICY "Memorial items visibles para todos" ON public.memorial_items
  FOR SELECT USING (true);

CREATE POLICY "Usuarios pueden aplicar sus productos comprados" ON public.memorial_items
  FOR INSERT WITH CHECK (
    auth.uid() = user_id AND
    EXISTS (
      SELECT 1 FROM public.orders o
      JOIN public.order_items oi ON o.id = oi.order_id
      WHERE oi.id = order_item_id 
      AND o.user_id = auth.uid()
      AND o.status = 'completed'
    )
  );

CREATE POLICY "Usuarios pueden actualizar items de sus memoriales" ON public.memorial_items
  FOR UPDATE USING (
    auth.uid() = user_id OR
    EXISTS (
      SELECT 1 FROM public.memorials m
      WHERE m.id = memorial_id AND m.user_id = auth.uid()
    )
  );

CREATE POLICY "Usuarios pueden eliminar items de sus memoriales" ON public.memorial_items
  FOR DELETE USING (
    auth.uid() = user_id OR
    EXISTS (
      SELECT 1 FROM public.memorials m
      WHERE m.id = memorial_id AND m.user_id = auth.uid()
    )
  );

-- Índices para mejorar rendimiento
CREATE INDEX IF NOT EXISTS idx_memorial_items_memorial_id ON public.memorial_items(memorial_id);
CREATE INDEX IF NOT EXISTS idx_memorial_items_user_id ON public.memorial_items(user_id);
CREATE INDEX IF NOT EXISTS idx_memorial_items_product_category ON public.memorial_items(product_category);

-- Vista para obtener productos disponibles para aplicar a memoriales
CREATE OR REPLACE VIEW public.available_memorial_products AS
SELECT DISTINCT
  oi.id as order_item_id,
  oi.order_id,
  oi.product_id,
  oi.quantity,
  oi.unit_price,
  p.name as product_name,
  p.description as product_description,
  p.category as product_category,
  p.image_url as product_image_url,
  o.user_id,
  o.created_at as purchased_at,
  -- Cantidad ya aplicada a memoriales
  COALESCE(
    (SELECT COUNT(*) FROM public.memorial_items mi 
     WHERE mi.order_item_id = oi.id AND mi.is_active = true), 
    0
  ) as applied_count,
  -- Cantidad disponible para aplicar
  (oi.quantity - COALESCE(
    (SELECT COUNT(*) FROM public.memorial_items mi 
     WHERE mi.order_item_id = oi.id AND mi.is_active = true), 
    0
  )) as available_count
FROM public.order_items oi
JOIN public.orders o ON oi.order_id = o.id
JOIN public.products p ON oi.product_id = p.id
WHERE o.status = 'completed'
AND (oi.quantity > COALESCE(
  (SELECT COUNT(*) FROM public.memorial_items mi 
   WHERE mi.order_item_id = oi.id AND mi.is_active = true), 
  0
));

-- Función para aplicar un producto comprado a un memorial
CREATE OR REPLACE FUNCTION apply_product_to_memorial(
  p_memorial_id UUID,
  p_order_item_id UUID,
  p_position_x INTEGER DEFAULT 0,
  p_position_y INTEGER DEFAULT 0
)
RETURNS UUID AS $$
DECLARE
  v_memorial_item_id UUID;
  v_user_id UUID;
  v_product_info RECORD;
  v_available_count INTEGER;
BEGIN
  -- Obtener información del usuario
  SELECT auth.uid() INTO v_user_id;
  
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Usuario no autenticado';
  END IF;
  
  -- Verificar que el producto esté disponible
  SELECT * INTO v_product_info
  FROM public.available_memorial_products
  WHERE order_item_id = p_order_item_id 
  AND user_id = v_user_id
  AND available_count > 0;
  
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Producto no disponible o no pertenece al usuario';
  END IF;
  
  -- Verificar que el usuario sea propietario del memorial
  IF NOT EXISTS (
    SELECT 1 FROM public.memorials 
    WHERE id = p_memorial_id AND user_id = v_user_id
  ) THEN
    RAISE EXCEPTION 'No tienes permisos para modificar este memorial';
  END IF;
  
  -- Crear el memorial item
  INSERT INTO public.memorial_items (
    memorial_id,
    order_item_id,
    product_id,
    user_id,
    product_name,
    product_category,
    product_image_url,
    position_x,
    position_y
  ) VALUES (
    p_memorial_id,
    p_order_item_id,
    v_product_info.product_id,
    v_user_id,
    v_product_info.product_name,
    v_product_info.product_category,
    v_product_info.product_image_url,
    p_position_x,
    p_position_y
  ) RETURNING id INTO v_memorial_item_id;
  
  RETURN v_memorial_item_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;