# Guía de Integración: Artículos de Tienda con Memoriales

## Resumen
Esta guía explica cómo integrar los artículos comprados en la tienda (flores, lápidas, accesorios, servicios) con los memoriales de mascotas.

## Archivos Creados/Modificados

### 1. Base de Datos
- **`create-memorial-items-table.sql`**: Script SQL que crea la tabla `memorial_items` y funciones relacionadas
- **Tabla `memorial_items`**: Asocia productos comprados con memoriales específicos
- **Vista `available_memorial_products`**: Muestra productos disponibles para aplicar
- **Función `apply_product_to_memorial()`**: Aplica un producto comprado a un memorial

### 2. Backend (Supabase)
- **`src/lib/supabase.js`**: Nuevas funciones agregadas:
  - `getAvailableMemorialProducts()`: Obtiene productos disponibles del usuario
  - `getMemorialItems()`: Obtiene artículos aplicados a un memorial
  - `applyProductToMemorial()`: Aplica un producto a un memorial
  - `removeMemorialItem()`: Quita un artículo del memorial
  - `updateMemorialItemPosition()`: Actualiza posición de artículos

### 3. Frontend
- **`src/components/MemorialItems.jsx`**: Componente principal para gestionar artículos
- **`src/components/MemorialItems.css`**: Estilos del componente
- **`src/components/pages/MemorialDetail.jsx`**: Integración del componente en la página de detalles

## Flujo de Funcionamiento

### 1. Compra en la Tienda
1. Usuario compra productos en la tienda
2. Se crea una orden (`orders`) con estado `completed`
3. Los productos se almacenan en `order_items`

### 2. Aplicación a Memorial
1. Usuario visita su memorial
2. Si es propietario, ve botón "Agregar Artículo"
3. Modal muestra productos disponibles (no aplicados aún)
4. Usuario selecciona producto y lo aplica al memorial
5. Se crea registro en `memorial_items`

### 3. Visualización
1. Todos los visitantes ven artículos aplicados al memorial
2. Solo el propietario puede agregar/quitar artículos
3. Artículos se muestran con imagen, nombre, categoría y fecha

## Configuración Requerida

### 1. Ejecutar Script SQL
```sql
-- Ejecutar en Supabase SQL Editor
-- Archivo: create-memorial-items-table.sql
```

### 2. Verificar Políticas RLS
- Los usuarios pueden ver todos los artículos de memoriales
- Solo pueden aplicar productos que hayan comprado
- Solo propietarios pueden gestionar artículos de sus memoriales

### 3. Estructura de Datos

#### Tabla `memorial_items`
```sql
- id: UUID (PK)
- memorial_id: UUID (FK -> memorials)
- order_item_id: UUID (FK -> order_items)
- product_id: UUID (FK -> products)
- user_id: UUID (FK -> auth.users)
- product_name: TEXT
- product_category: TEXT
- product_image_url: TEXT
- is_active: BOOLEAN
- position_x: INTEGER
- position_y: INTEGER
- applied_at: TIMESTAMP
```

## Características Implementadas

### ✅ Funcionalidades Completadas
- [x] Sistema de base de datos para asociar productos con memoriales
- [x] Funciones de backend para gestionar artículos
- [x] Componente visual para mostrar artículos
- [x] Modal para aplicar productos disponibles
- [x] Integración en página de detalles del memorial
- [x] Políticas de seguridad (RLS)
- [x] Validación de permisos (solo propietarios pueden gestionar)
- [x] Prevención de duplicados
- [x] Conteo de productos disponibles vs aplicados

### 🎨 Características de UI/UX
- [x] Diseño responsive
- [x] Iconos por categoría (🪦 lápidas, 🌸 flores, 🎗️ accesorios, ⚙️ servicios)
- [x] Modal intuitivo para agregar artículos
- [x] Confirmación antes de quitar artículos
- [x] Estados de carga y error
- [x] Animaciones suaves

### 🔒 Seguridad
- [x] Row Level Security (RLS) habilitado
- [x] Solo productos comprados pueden aplicarse
- [x] Solo propietarios pueden gestionar sus memoriales
- [x] Validación de permisos en backend

## Próximos Pasos Opcionales

### 🚀 Mejoras Futuras
- [ ] Posicionamiento visual de artículos en el memorial (drag & drop)
- [ ] Efectos visuales especiales para diferentes categorías
- [ ] Notificaciones cuando se aplican artículos
- [ ] Historial de cambios en artículos
- [ ] Límites por categoría (ej: solo una lápida por memorial)
- [ ] Integración con sistema de pagos para servicios

### 📱 Optimizaciones Móviles
- [ ] Gestos táctiles para gestionar artículos
- [ ] Vista compacta para pantallas pequeñas
- [ ] Carga lazy de imágenes de productos

## Uso del Sistema

### Para Usuarios
1. **Comprar productos**: Ir a la tienda y completar compra
2. **Aplicar a memorial**: Visitar memorial propio → "Agregar Artículo" → Seleccionar producto
3. **Ver artículos**: Todos los visitantes pueden ver artículos aplicados
4. **Quitar artículos**: Solo propietarios pueden quitar artículos

### Para Desarrolladores
1. **Ejecutar migrations**: Aplicar `create-memorial-items-table.sql`
2. **Importar componente**: `import MemorialItems from '../MemorialItems'`
3. **Usar en memorial**: `<MemorialItems memorialId={id} isOwner={boolean} />`

## Solución de Problemas

### Errores Comunes
1. **"Producto no disponible"**: El producto ya fue aplicado o no pertenece al usuario
2. **"No tienes permisos"**: Usuario no es propietario del memorial
3. **"Bucket not found"**: Ejecutar script de creación de bucket de almacenamiento

### Verificaciones
1. Confirmar que las tablas existen en Supabase
2. Verificar políticas RLS están activas
3. Comprobar que el usuario tiene productos comprados
4. Validar que las órdenes están en estado `completed`

---

## Contacto
Para dudas sobre la implementación, revisar los archivos de código o consultar la documentación de Supabase.