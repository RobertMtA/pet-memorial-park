import { supabase } from '../lib/supabase'

export const createNewsletterTable = async () => {
  try {
    console.log('🔧 Intentando crear tabla newsletter_subscriptions...')
    
    // Crear la tabla con SQL directo
    const { data, error } = await supabase.rpc('create_newsletter_table')
    
    if (error) {
      console.error('❌ Error creando tabla con RPC:', error)
      
      // Intentar crear la tabla directamente
      const createTableSQL = `
        CREATE TABLE IF NOT EXISTS newsletter_subscriptions (
          id SERIAL PRIMARY KEY,
          email VARCHAR(255) UNIQUE NOT NULL,
          subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
          is_active BOOLEAN DEFAULT true,
          unsubscribe_token VARCHAR(255) UNIQUE DEFAULT encode(gen_random_bytes(32), 'hex'),
          created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        );
        
        CREATE INDEX IF NOT EXISTS idx_newsletter_email ON newsletter_subscriptions(email);
        CREATE INDEX IF NOT EXISTS idx_newsletter_active ON newsletter_subscriptions(is_active);
      `
      
      // Nota: Supabase no permite ejecutar DDL directamente desde el cliente
      // Esta función debe ser llamada desde el SQL Editor de Supabase
      throw new Error('La tabla debe crearse desde el SQL Editor de Supabase')
    }
    
    console.log('✅ Tabla newsletter_subscriptions creada exitosamente')
    return { success: true }
    
  } catch (error) {
    console.error('❌ Error:', error)
    return { 
      success: false, 
      error: error.message,
      instructions: `
        Para crear la tabla manualmente:
        1. Ve a https://supabase.com/dashboard
        2. Selecciona tu proyecto
        3. Ve a SQL Editor
        4. Ejecuta este SQL:
        
        CREATE TABLE IF NOT EXISTS newsletter_subscriptions (
          id SERIAL PRIMARY KEY,
          email VARCHAR(255) UNIQUE NOT NULL,
          subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
          is_active BOOLEAN DEFAULT true,
          unsubscribe_token VARCHAR(255) UNIQUE DEFAULT encode(gen_random_bytes(32), 'hex'),
          created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        );
        
        CREATE INDEX IF NOT EXISTS idx_newsletter_email ON newsletter_subscriptions(email);
        CREATE INDEX IF NOT EXISTS idx_newsletter_active ON newsletter_subscriptions(is_active);
      `
    }
  }
}

// Función para verificar si la tabla existe
export const checkNewsletterTable = async () => {
  try {
    const { data, error } = await supabase
      .from('newsletter_subscriptions')
      .select('count')
      .limit(1)
    
    if (error) {
      if (error.code === 'PGRST116' || error.message.includes('does not exist')) {
        return { exists: false, error: 'Tabla no existe' }
      }
      return { exists: false, error: error.message }
    }
    
    return { exists: true }
  } catch (error) {
    return { exists: false, error: error.message }
  }
}