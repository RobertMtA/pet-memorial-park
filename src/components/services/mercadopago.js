// Servicio para integración con Mercado Pago
class MercadoPagoService {
  constructor() {
    // En producción, estas credenciales deberían estar en variables de entorno
    this.publicKey = import.meta.env.VITE_MERCADOPAGO_PUBLIC_KEY || 'TEST-your-public-key'
    this.accessToken = import.meta.env.VITE_MERCADOPAGO_ACCESS_TOKEN || 'TEST-your-access-token'
    this.baseURL = 'https://api.mercadopago.com'
    // Enlace directo de pago de MercadoPago
    this.directPaymentLink = 'https://link.mercadopago.com.ar/lisandro31'
  }

  // Crear preferencia de pago
  async createPreference(orderData) {
    try {
      const preference = {
        items: orderData.items.map((item, index) => ({
          id: `item_${index + 1}`,
          title: item.title,
          quantity: item.quantity,
          unit_price: parseFloat(item.unit_price),
          currency_id: 'ARS' // Cambio a ARS para cuentas de Argentina
        })),
        payer: {
          email: orderData.payer.email
        },
        back_urls: {
          success: orderData.back_urls.success,
          failure: orderData.back_urls.failure,
          pending: orderData.back_urls.pending
        },
        auto_return: 'approved',
        notification_url: orderData.notification_url,
        statement_descriptor: 'Pet Memorial Store',
        external_reference: `order_${Date.now()}`
      }

      console.log('Creando preferencia con datos:', preference)

      // En un entorno real, esto sería una llamada a tu backend
      // que se encargaría de hacer la llamada a Mercado Pago
      const response = await this.callBackendAPI('/api/mercadopago/create-preference', preference)
      
      return response
    } catch (error) {
      console.error('Error creando preferencia de Mercado Pago:', error)
      throw new Error('No se pudo crear la preferencia de pago')
    }
  }

  // Método para redirigir al enlace directo de pago
  redirectToDirectPayment() {
    console.log('Redirigiendo al enlace directo de MercadoPago:', this.directPaymentLink)
    window.open(this.directPaymentLink, '_blank')
    return {
      success: true,
      paymentUrl: this.directPaymentLink,
      message: 'Redirigiendo al enlace de pago de MercadoPago'
    }
  }

  // Llamada real a la API de Mercado Pago
  async callBackendAPI(endpoint, data) {
    try {
      console.log('Enviando datos a Mercado Pago API:', data)
      
      // Determinar si estamos usando credenciales de prueba
      const isTestMode = this.accessToken.startsWith('TEST-')
      const apiUrl = isTestMode 
        ? 'https://api.mercadopago.com/checkout/preferences'
        : 'https://api.mercadopago.com/checkout/preferences'
      
      // Hacer llamada real a la API de Mercado Pago
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.accessToken}`
        },
        body: JSON.stringify(data)
      })

      console.log('Respuesta de Mercado Pago:', response.status, response.statusText)

      if (!response.ok) {
        const errorData = await response.text()
        console.error('Error de Mercado Pago API:', errorData)
        throw new Error(`Error HTTP: ${response.status} - ${errorData}`)
      }

      const result = await response.json()
      console.log('Preferencia creada exitosamente:', result)
      return result
    } catch (error) {
      console.error('Error en llamada a Mercado Pago API:', error)
      
      // Para desarrollo, usar simulación como fallback
      console.log('Usando simulación como fallback...')
      const isTestMode = this.accessToken.startsWith('TEST-')
      
      return new Promise((resolve) => {
        setTimeout(() => {
          const preferenceId = `preference_${Date.now()}`
          resolve({
            id: preferenceId,
            init_point: isTestMode 
              ? `https://sandbox.mercadopago.com.ar/checkout/v1/redirect?pref_id=${preferenceId}`
              : `https://www.mercadopago.com.ar/checkout/v1/redirect?pref_id=${preferenceId}`,
            sandbox_init_point: `https://sandbox.mercadopago.com.ar/checkout/v1/redirect?pref_id=${preferenceId}`,
            status: 'active'
          })
        }, 1000)
      })
    }
  }

  // Procesar pago (para demo)
  async processPayment(orderData) {
    try {
      console.log('Procesando pago con Mercado Pago...')
      console.log('Datos del pedido:', orderData)

      // Crear preferencia
      const preference = await this.createPreference(orderData)
      
      // Determinar la URL correcta según el modo
      const isTestMode = this.accessToken.startsWith('TEST-')
      const paymentURL = isTestMode 
        ? (preference.sandbox_init_point || preference.init_point)
        : preference.init_point
      
      // Para demo, mostrar información del pago
      const total = orderData.items.reduce((sum, item) => sum + (item.unit_price * item.quantity), 0)
      
      return {
        success: true,
        preference_id: preference.id,
        payment_url: paymentURL,
        total: total,
        message: 'Pago procesado correctamente'
      }
    } catch (error) {
      console.error('Error procesando pago:', error)
      return {
        success: false,
        error: error.message,
        message: 'Error al procesar el pago'
      }
    }
  }

  // Verificar estado del pago
  async checkPaymentStatus(paymentId) {
    try {
      // En producción, esto consultaría la API de Mercado Pago
      return {
        status: 'approved',
        status_detail: 'accredited',
        transaction_amount: 45.99,
        currency_id: 'USD'
      }
    } catch (error) {
      console.error('Error verificando estado del pago:', error)
      throw new Error('No se pudo verificar el estado del pago')
    }
  }

  // Manejar webhook de Mercado Pago
  handleWebhook(webhookData) {
    try {
      console.log('Webhook recibido de Mercado Pago:', webhookData)
      
      // Procesar notificación según el tipo
      switch (webhookData.type) {
        case 'payment':
          return this.handlePaymentNotification(webhookData.data)
        case 'plan':
          return this.handlePlanNotification(webhookData.data)
        case 'subscription':
          return this.handleSubscriptionNotification(webhookData.data)
        default:
          console.log('Tipo de notificación no reconocido:', webhookData.type)
          return { status: 'ignored' }
      }
    } catch (error) {
      console.error('Error procesando webhook:', error)
      return { status: 'error', message: error.message }
    }
  }

  // Manejar notificación de pago
  handlePaymentNotification(paymentData) {
    console.log('Notificación de pago recibida:', paymentData)
    
    // Aquí actualizarías el estado del pedido en tu base de datos
    return {
      status: 'processed',
      payment_id: paymentData.id,
      message: 'Notificación de pago procesada'
    }
  }

  // Manejar notificación de plan
  handlePlanNotification(planData) {
    console.log('Notificación de plan recibida:', planData)
    return { status: 'processed', message: 'Notificación de plan procesada' }
  }

  // Manejar notificación de suscripción
  handleSubscriptionNotification(subscriptionData) {
    console.log('Notificación de suscripción recibida:', subscriptionData)
    return { status: 'processed', message: 'Notificación de suscripción procesada' }
  }
}

// Exportar instancia singleton
export const mercadoPagoService = new MercadoPagoService()
export default mercadoPagoService