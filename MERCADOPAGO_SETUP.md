# Configuración de Mercado Pago

## 📋 Variables de Entorno

Para que la integración con Mercado Pago funcione correctamente, necesitas configurar las siguientes variables de entorno en tu archivo `.env`:

```env
# Mercado Pago Configuration
VITE_MERCADOPAGO_PUBLIC_KEY=tu-public-key-aqui
VITE_MERCADOPAGO_ACCESS_TOKEN=tu-access-token-aqui
```

## 🔑 Obtener Credenciales de Mercado Pago

### Para Testing (Sandbox)
1. Ve a [Mercado Pago Developers](https://www.mercadopago.com/developers)
2. Inicia sesión con tu cuenta de Mercado Pago
3. Ve a "Tus integraciones" > "Crear aplicación"
4. Selecciona "Pagos online" como producto
5. En la sección "Credenciales de prueba", encontrarás:
   - **Public Key**: Comienza con `TEST-`
   - **Access Token**: Comienza con `TEST-`

### Para Producción
1. En el mismo panel de desarrolladores
2. Ve a "Credenciales de producción"
3. Completa el formulario de activación
4. Una vez aprobado, obtendrás las credenciales de producción

## 🛠️ Configuración Actual

El archivo `.env` ya está configurado con credenciales de prueba de ejemplo:

```env
VITE_MERCADOPAGO_PUBLIC_KEY=TEST-4ac70f2a-2f9f-4d6b-a5e1-8c5c5c5c5c5c
VITE_MERCADOPAGO_ACCESS_TOKEN=TEST-1234567890123456-123456-abcdef1234567890abcdef1234567890-123456789
```

**⚠️ IMPORTANTE**: Estas son credenciales de ejemplo. Para usar en producción, debes reemplazarlas con tus credenciales reales.

## 🚀 Funcionalidades Implementadas

- ✅ Botón de pago integrado en el carrito
- ✅ Creación de preferencias de pago
- ✅ Manejo de respuestas de pago
- ✅ Limpieza automática del carrito después del pago
- ✅ Manejo de errores y notificaciones
- ✅ URLs de retorno configuradas
- ✅ Webhook endpoint preparado

## 🔄 Flujo de Pago

1. **Usuario agrega productos al carrito**
2. **Aparece el botón "💳 Pagar con Mercado Pago"**
3. **Al hacer clic, se procesa el pago**
4. **Se muestra confirmación con detalles**
5. **El carrito se limpia automáticamente**

## 🌐 URLs de Retorno

Las URLs están configuradas para manejar diferentes estados del pago:

- **Éxito**: `/shop?payment=success`
- **Fallo**: `/shop?payment=failure`
- **Pendiente**: `/shop?payment=pending`

## 📝 Notas de Desarrollo

- El servicio está en `src/components/services/mercadopago.js`
- La integración está en el componente `Shop.jsx`
- Los estilos del botón están en `Shop.css`
- Para producción, implementa el backend para manejar webhooks

## 🔒 Seguridad

- ❌ **NUNCA** expongas tu Access Token en el frontend
- ✅ **SIEMPRE** usa el Public Key en el frontend
- ✅ **SIEMPRE** procesa pagos en tu backend
- ✅ **SIEMPRE** valida webhooks en tu servidor

## 🆘 Soporte

Para más información, consulta la [documentación oficial de Mercado Pago](https://www.mercadopago.com/developers/es/docs).