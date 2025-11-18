import { supabase } from '../../lib/supabase'

export const newsletterService = {
  // Suscribir un email al newsletter
  async subscribe(email) {
    try {
      // Validar formato de email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        throw new Error('Por favor, ingresa un email válido')
      }

      // Intentar insertar la suscripción
      const { data, error } = await supabase
        .from('newsletter_subscriptions')
        .insert([
          {
            email: email.toLowerCase().trim(),
            is_active: true
          }
        ])
        .select()

      if (error) {
        // Si el email ya existe, actualizar a activo
        if (error.code === '23505') { // Unique violation
          const { data: updateData, error: updateError } = await supabase
            .from('newsletter_subscriptions')
            .update({ 
              is_active: true,
              subscribed_at: new Date().toISOString()
            })
            .eq('email', email.toLowerCase().trim())
            .select()

          if (updateError) {
            throw new Error('Error al procesar la suscripción')
          }

          return {
            success: true,
            message: 'Te has suscrito exitosamente al newsletter',
            data: updateData[0],
            isResubscription: true
          }
        }
        throw new Error(error.message)
      }

      return {
        success: true,
        message: '¡Gracias por suscribirte! Recibirás nuestros últimos artículos y recursos.',
        data: data[0],
        isResubscription: false
      }

    } catch (error) {
      console.error('Error en suscripción al newsletter:', error)
      return {
        success: false,
        message: error.message || 'Error al procesar la suscripción. Inténtalo de nuevo.'
      }
    }
  },

  // Desuscribir usando token
  async unsubscribe(token) {
    try {
      const { data, error } = await supabase
        .from('newsletter_subscriptions')
        .update({ is_active: false })
        .eq('unsubscribe_token', token)
        .select()

      if (error) {
        throw new Error('Error al procesar la desuscripción')
      }

      if (!data || data.length === 0) {
        throw new Error('Token de desuscripción inválido')
      }

      return {
        success: true,
        message: 'Te has desuscrito exitosamente del newsletter'
      }

    } catch (error) {
      console.error('Error en desuscripción:', error)
      return {
        success: false,
        message: error.message || 'Error al procesar la desuscripción'
      }
    }
  },

  // Obtener estadísticas de suscripciones (para admin)
  async getStats() {
    try {
      const { data: activeCount, error: activeError } = await supabase
        .from('newsletter_subscriptions')
        .select('id', { count: 'exact' })
        .eq('is_active', true)

      const { data: totalCount, error: totalError } = await supabase
        .from('newsletter_subscriptions')
        .select('id', { count: 'exact' })

      if (activeError || totalError) {
        throw new Error('Error al obtener estadísticas')
      }

      return {
        success: true,
        data: {
          activeSubscriptions: activeCount?.length || 0,
          totalSubscriptions: totalCount?.length || 0
        }
      }

    } catch (error) {
      console.error('Error al obtener estadísticas:', error)
      return {
        success: false,
        message: error.message || 'Error al obtener estadísticas'
      }
    }
  },

  // Obtener lista de suscriptores activos (para admin)
  async getActiveSubscribers() {
    try {
      const { data, error } = await supabase
        .from('newsletter_subscriptions')
        .select('id, email, subscribed_at')
        .eq('is_active', true)
        .order('subscribed_at', { ascending: false })

      if (error) {
        throw new Error('Error al obtener suscriptores')
      }

      return {
        success: true,
        data: data || []
      }

    } catch (error) {
      console.error('Error al obtener suscriptores:', error)
      return {
        success: false,
        message: error.message || 'Error al obtener suscriptores'
      }
    }
  }
}