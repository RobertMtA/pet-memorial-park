# Configuración del Newsletter - Memorial de Mascotas

## Funcionalidad Implementada

Se ha implementado una funcionalidad completa de suscripción al newsletter que incluye:

### 1. Base de Datos
- **Tabla**: `newsletter_subscriptions`
- **Campos**:
  - `id`: Identificador único (SERIAL PRIMARY KEY)
  - `email`: Email del suscriptor (UNIQUE, NOT NULL)
  - `subscribed_at`: Fecha de suscripción (TIMESTAMP)
  - `is_active`: Estado de la suscripción (BOOLEAN)
  - `unsubscribe_token`: Token único para desuscribirse
  - `created_at` y `updated_at`: Timestamps automáticos

### 2. Funciones Automáticas
- **Generación de token**: Token único para desuscripción
- **Timestamps automáticos**: Actualización de `updated_at`
- **Validaciones**: Email único y formato válido

### 3. Componentes Frontend
- **NewsletterSubscription**: Componente React reutilizable
- **newsletterService**: Servicio para manejar API calls
- **Estilos CSS**: Diseño moderno y responsive

## Instrucciones de Configuración

### Paso 1: Crear la Tabla en Supabase

1. Ve a tu panel de Supabase: https://supabase.com/dashboard
2. Selecciona tu proyecto
3. Ve a "SQL Editor"
4. Ejecuta el contenido del archivo `create-newsletter-subscriptions-table.sql`

### Paso 2: Verificar la Implementación

El componente ya está integrado en el Footer y aparecerá en todas las páginas del sitio.

## Características del Componente

### Funcionalidades
- ✅ Validación de email en tiempo real
- ✅ Prevención de suscripciones duplicadas
- ✅ Reactivación automática de suscripciones inactivas
- ✅ Mensajes de éxito y error
- ✅ Loading states durante el proceso
- ✅ Diseño responsive
- ✅ Token de desuscripción automático

### Ubicación
- **Componente**: `src/components/common/NewsletterSubscription.jsx`
- **Estilos**: `src/components/common/NewsletterSubscription.css`
- **Servicio**: `src/components/services/newsletterService.js`
- **Integrado en**: Footer (aparece en todas las páginas)

### Ejemplo de Uso
```jsx
import NewsletterSubscription from './components/common/NewsletterSubscription'

// Uso básico
<NewsletterSubscription />

// Uso personalizado
<NewsletterSubscription 
  title="Suscríbete a nuestro newsletter"
  description="Recibe contenido exclusivo"
  placeholder="tu@email.com"
  buttonText="Suscribirse"
  className="custom-class"
/>
```

## API del Servicio

### newsletterService.subscribe(email)
- **Parámetros**: email (string)
- **Retorna**: { success: boolean, message: string, data?: object }
- **Funcionalidad**: Suscribe un email al newsletter

### newsletterService.unsubscribe(token)
- **Parámetros**: token (string)
- **Retorna**: { success: boolean, message: string }
- **Funcionalidad**: Desuscribe usando token único

### newsletterService.getStats()
- **Retorna**: { success: boolean, data: { activeSubscriptions, totalSubscriptions } }
- **Funcionalidad**: Obtiene estadísticas (para admin)

### newsletterService.getActiveSubscribers()
- **Retorna**: { success: boolean, data: Array<subscriber> }
- **Funcionalidad**: Lista de suscriptores activos (para admin)

## Próximos Pasos Recomendados

1. **Configurar envío de emails**: Integrar con un servicio como SendGrid, Mailgun o Resend
2. **Panel de administración**: Crear interfaz para gestionar suscriptores
3. **Templates de email**: Diseñar plantillas para newsletters
4. **Automatización**: Configurar envíos automáticos de contenido
5. **Analytics**: Implementar métricas de apertura y clicks

## Seguridad y Privacidad

- ✅ Emails almacenados de forma segura en Supabase
- ✅ Tokens únicos para desuscripción
- ✅ Validación de formato de email
- ✅ Prevención de spam con rate limiting (recomendado implementar)
- ✅ Cumplimiento con políticas de privacidad

## Soporte

Para cualquier duda sobre la implementación, revisar:
- Código fuente en los archivos mencionados
- Documentación de Supabase
- Logs del navegador para debugging