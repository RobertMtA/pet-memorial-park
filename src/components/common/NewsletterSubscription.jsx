import React, { useState } from 'react'
import './NewsletterSubscription.css'
import { newsletterService } from '../services/newsletterService'

const NewsletterSubscription = ({ 
  title = "Mantente Conectado",
  description = "Recibe nuestros últimos artículos y recursos directamente en tu correo",
  placeholder = "Tu dirección de correo electrónico",
  buttonText = "Suscribirse",
  className = ""
}) => {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('') // 'success' or 'error'
  const [isClearing, setIsClearing] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!email.trim()) {
      setMessage('Por favor, ingresa tu dirección de correo electrónico')
      setMessageType('error')
      return
    }

    setIsLoading(true)
    setMessage('')

    try {
      const result = await newsletterService.subscribe(email)
      
      if (result.success) {
        // Mensaje personalizado según si es nueva suscripción o reactivación
        const successMessage = result.isResubscription 
          ? '¡Bienvenido de vuelta! Tu suscripción ha sido reactivada 🎉'
          : '¡Gracias por suscribirte! Recibirás nuestros últimos artículos 📧'
        
        setMessage(successMessage)
        setMessageType('success')
        
        // Limpiar el campo con una pequeña animación
        setIsClearing(true)
        setTimeout(() => {
          setEmail('')
          setIsClearing(false)
        }, 500)
      } else {
        setMessage(result.message || 'Error al procesar la suscripción')
        setMessageType('error')
      }
    } catch (error) {
      console.error('Error en suscripción:', error)
      setMessage('Error al procesar la suscripción. Inténtalo de nuevo.')
      setMessageType('error')
    } finally {
      setIsLoading(false)
    }

    // Limpiar mensaje después de 6 segundos para dar tiempo a leer
    setTimeout(() => {
      setMessage('')
      setMessageType('')
    }, 6000)
  }

  return (
    <div className={`newsletter-subscription ${className}`}>
      <div className="newsletter-content">
        <h3 className="newsletter-title">{title}</h3>
        <p className="newsletter-description">{description}</p>
        
        <form onSubmit={handleSubmit} className="newsletter-form">
          <div className="newsletter-input-group">
            <input
              type="email"
              id="newsletter-email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={placeholder}
              className={`newsletter-input ${isClearing ? 'clearing' : ''}`}
              disabled={isLoading}
              required
            />
            <button
              type="submit"
              className="newsletter-button"
              disabled={isLoading || !email.trim()}
            >
              {isLoading ? 'Suscribiendo...' : buttonText}
            </button>
          </div>
        </form>

        {message && (
          <div className={`newsletter-message ${messageType}`}>
            {message}
          </div>
        )}

        <p className="newsletter-privacy">
          Al suscribirte, aceptas recibir correos electrónicos de nuestro sitio. 
          Puedes desuscribirte en cualquier momento.
        </p>
      </div>
    </div>
  )
}

export default NewsletterSubscription