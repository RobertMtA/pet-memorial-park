import React, { useState } from 'react'
import { useAuth } from './AuthContext'
import { FaUser, FaEnvelope, FaLock, FaUserPlus, FaTimes } from 'react-icons/fa'
import './AuthModal.css'

const RegisterModal = ({ isOpen, onClose, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const { signUp } = useAuth()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden')
      setLoading(false)
      return
    }

    if (formData.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres')
      setLoading(false)
      return
    }

    const { error } = await signUp(formData.email, formData.password, {
      full_name: formData.fullName
    })
    
    if (error) {
      setError(error.message)
    } else {
      setSuccess(true)
      setTimeout(() => {
        onClose()
        setFormData({
          email: '',
          password: '',
          confirmPassword: '',
          fullName: ''
        })
        setSuccess(false)
      }, 2000)
    }
    
    setLoading(false)
  }

  if (!isOpen) return null

  return (
    <div className="auth-modal-overlay">
      <div className="auth-modal">
        <div className="auth-modal-header">
          <h2>Crear Cuenta</h2>
          <button className="auth-modal-close" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        {success ? (
          <div className="auth-success">
            <h3>¡Cuenta creada exitosamente! 🎉</h3>
            <p>Revisa tu email para confirmar tu cuenta.</p>
            <p><strong>¡Ya puedes crear una lápida GRATIS para tu mascota!</strong></p>
          </div>
        ) : (
          <>
            <form onSubmit={handleSubmit} className="auth-form">
              {error && <div className="auth-error">{error}</div>}
              
              <div className="form-group">
                <label htmlFor="registerFullName"><FaUser /> Nombre Completo</label>
                <input
                  type="text"
                  id="registerFullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  placeholder="Tu nombre completo"
                  autoComplete="name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="registerEmail"><FaEnvelope /> Email</label>
                <input
                  type="email"
                  id="registerEmail"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="tu@email.com"
                  autoComplete="email"
                />
              </div>

              <div className="form-group">
                <label htmlFor="registerPassword"><FaLock /> Contraseña</label>
                <input
                  type="password"
                  id="registerPassword"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="Mínimo 6 caracteres"
                  autoComplete="new-password"
                />
              </div>

              <div className="form-group">
                <label htmlFor="registerConfirmPassword"><FaLock /> Confirmar Contraseña</label>
                <input
                  type="password"
                  id="registerConfirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  placeholder="Repite tu contraseña"
                  autoComplete="new-password"
                />
              </div>

              <button 
                type="submit" 
                className="auth-submit-btn"
                disabled={loading}
              >
                <FaUserPlus /> {loading ? 'Creando cuenta...' : 'Crear Cuenta'}
              </button>
            </form>

            <div className="auth-switch">
              <p>
                ¿Ya tienes cuenta?{' '}
                <button 
                  type="button" 
                  className="auth-switch-btn"
                  onClick={onSwitchToLogin}
                >
                  Inicia sesión aquí
                </button>
              </p>
            </div>

            <div className="auth-benefits">
              <h4>🎁 Beneficios de registrarte:</h4>
              <ul>
                <li>✅ Una lápida GRATIS para tu mascota</li>
                <li>✅ Crear memoriales personalizados</li>
                <li>✅ Recibir flores y comentarios</li>
                <li>✅ Acceso a productos premium</li>
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default RegisterModal