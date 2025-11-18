import React, { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { checkNewsletterTable } from '../../utils/createNewsletterTable'

const NewsletterTest = () => {
  const [email, setEmail] = useState('')
  const [result, setResult] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [tableExists, setTableExists] = useState(null)

  useEffect(() => {
    checkTable()
  }, [])

  const checkTable = async () => {
    setResult('Verificando tabla...')
    const check = await checkNewsletterTable()
    setTableExists(check.exists)
    
    if (check.exists) {
      setResult('✅ Tabla newsletter_subscriptions existe')
    } else {
      setResult(`❌ Tabla no existe: ${check.error}`)
    }
  }

  const testConnection = async () => {
    setIsLoading(true)
    setResult('Probando conexión...')
    
    try {
      // Probar conexión básica
      const { data: testData, error: testError } = await supabase
        .from('newsletter_subscriptions')
        .select('count')
        .limit(1)

      if (testError) {
        setResult(`Error de conexión: ${testError.message}`)
        return
      }

      setResult('✅ Conexión exitosa con la base de datos')
    } catch (error) {
      setResult(`❌ Error: ${error.message}`)
    } finally {
      setIsLoading(false)
    }
  }

  const testSubscription = async () => {
    if (!email) {
      setResult('❌ Por favor ingresa un email')
      return
    }

    setIsLoading(true)
    setResult('Probando suscripción...')
    
    try {
      console.log('🔧 Iniciando prueba de suscripción con:', email)
      
      // Probar inserción directa primero
      const { data: directData, error: directError } = await supabase
        .from('newsletter_subscriptions')
        .insert([
          {
            email: email.toLowerCase().trim(),
            is_active: true
          }
        ])
        .select()

      if (directError) {
        console.error('❌ Error en inserción directa:', directError)
        
        // Si es error de duplicado, intentar actualizar
        if (directError.code === '23505') {
          console.log('🔄 Email ya existe, intentando actualizar...')
          
          const { data: updateData, error: updateError } = await supabase
            .from('newsletter_subscriptions')
            .update({ 
              is_active: true,
              subscribed_at: new Date().toISOString()
            })
            .eq('email', email.toLowerCase().trim())
            .select()

          if (updateError) {
            console.error('❌ Error en actualización:', updateError)
            setResult(`❌ Error en actualización: ${updateError.message}`)
          } else {
            console.log('✅ Actualización exitosa:', updateData)
            setResult(`✅ Reactivación exitosa: ${JSON.stringify(updateData)}`)
          }
        } else {
          setResult(`❌ Error en suscripción: ${directError.message}`)
        }
      } else {
        console.log('✅ Inserción exitosa:', directData)
        setResult(`✅ Suscripción exitosa: ${JSON.stringify(directData)}`)
      }
    } catch (error) {
      console.error('❌ Error general:', error)
      setResult(`❌ Error: ${error.message}`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div style={{ 
      padding: '20px', 
      border: '2px solid #ccc', 
      margin: '20px', 
      borderRadius: '8px',
      backgroundColor: '#f9f9f9'
    }}>
      <h3>🔧 Newsletter Test Component</h3>
      
      <div style={{ marginBottom: '15px' }}>
        <button 
          onClick={checkTable}
          disabled={isLoading}
          style={{
            padding: '10px 15px',
            marginRight: '10px',
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {isLoading ? 'Verificando...' : 'Verificar Tabla'}
        </button>
        
        <button 
          onClick={testConnection}
          disabled={isLoading}
          style={{
            padding: '10px 15px',
            marginRight: '10px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {isLoading ? 'Probando...' : 'Probar Conexión'}
        </button>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Ingresa un email para probar"
          style={{
            padding: '8px',
            marginRight: '10px',
            width: '250px',
            border: '1px solid #ccc',
            borderRadius: '4px'
          }}
        />
        <button 
          onClick={testSubscription}
          disabled={isLoading || !email}
          style={{
            padding: '8px 15px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {isLoading ? 'Probando...' : 'Probar Suscripción'}
        </button>
      </div>

      <div style={{
        padding: '10px',
        backgroundColor: '#fff',
        border: '1px solid #ddd',
        borderRadius: '4px',
        minHeight: '50px',
        fontFamily: 'monospace',
        fontSize: '14px',
        whiteSpace: 'pre-wrap'
      }}>
        <strong>Resultado:</strong><br />
        {result || 'Haz clic en "Verificar Tabla" para comenzar'}
        
        {tableExists === false && (
          <div style={{ 
            marginTop: '15px', 
            padding: '10px', 
            backgroundColor: '#fff3cd', 
            border: '1px solid #ffeaa7',
            borderRadius: '4px'
          }}>
            <strong>📋 INSTRUCCIONES PARA CREAR LA TABLA:</strong><br />
            1. Ve a https://supabase.com/dashboard<br />
            2. Selecciona tu proyecto<br />
            3. Ve a "SQL Editor"<br />
            4. Ejecuta este SQL:<br /><br />
            
            <div style={{ 
              backgroundColor: '#f8f9fa', 
              padding: '10px', 
              border: '1px solid #dee2e6',
              borderRadius: '4px',
              fontSize: '12px'
            }}>
{`CREATE TABLE IF NOT EXISTS newsletter_subscriptions (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT true,
  unsubscribe_token VARCHAR(255) UNIQUE DEFAULT encode(gen_random_bytes(32), 'hex'),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_newsletter_email ON newsletter_subscriptions(email);
CREATE INDEX IF NOT EXISTS idx_newsletter_active ON newsletter_subscriptions(is_active);`}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default NewsletterTest