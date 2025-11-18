import React, { useState } from 'react'
import { useAuth } from './AuthContext'
import { FaEnvelope, FaLock, FaSignInAlt, FaTimes } from 'react-icons/fa'
import './AuthModal.css'

const LoginModal = ({ isOpen, onClose, onSwitchToRegister }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { signIn } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { error } = await signIn(email, password)
    
    if (error) {
      setError(error.message)
    } else {
      onClose()
      setEmail('')
      setPassword('')
    }
    
    setLoading(false)
  }

  if (!isOpen) return null

  return (
    <div className="auth-modal-overlay">
      <div className="auth-modal">
        <div className="auth-modal-header">
          <h2>Iniciar Sesión</h2>
          <button className="auth-modal-close" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && <div className="auth-error">{error}</div>}
          
          <div className="form-group">
            <label htmlFor="loginEmail"><FaEnvelope /> Email</label>
            <input
              type="email"
              id="loginEmail"
              name="loginEmail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="tu@email.com"
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="loginPassword"><FaLock /> Contraseña</label>
            <input
              type="password"
              id="loginPassword"
              name="loginPassword"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Tu contraseña"
              autoComplete="current-password"
            />
          </div>

          <button 
            type="submit" 
            className="auth-submit-btn"
            disabled={loading}
          >
            <FaSignInAlt /> {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
          </button>
        </form>

        <div className="auth-switch">
          <p>
            ¿No tienes cuenta?{' '}
            <button 
              type="button" 
              className="auth-switch-btn"
              onClick={onSwitchToRegister}
            >
              Regístrate aquí
            </button>
          </p>
        </div>

        <div className="auth-info">
          <p className="auth-benefit">
            🎁 <strong>¡Registrándote obtienes una lápida GRATIS para tu mascota!</strong>
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginModal