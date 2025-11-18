import React, { useState } from 'react'
import './LegalPages.css'
import SEO from '../common/SEO'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Aquí se implementaría el envío del formulario
    console.log('Formulario enviado:', formData)
    alert('Gracias por tu mensaje. Te responderemos pronto.')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className="legal-page">
      <SEO 
        title="Contacto - Pet Memorial Park"
        description="¿Tienes preguntas sobre Pet Memorial Park? Contáctanos para obtener ayuda con tu memorial virtual para mascotas. Estamos aquí para ayudarte."
        keywords="contacto, ayuda, soporte, memorial mascotas, cementerio virtual, preguntas frecuentes"
        url="/contact"
      />
      <div className="container">
        <h1>Contacto</h1>
        <div className="contact-content">
          <div className="contact-info">
            <h2>Información de Contacto</h2>
            <div className="contact-item">
              <h3>📧 Email</h3>
              <p>info@petmemorialpark.com</p>
              <p>support@petmemorialpark.com</p>
            </div>
            
            <div className="contact-item">
              <h3>📞 Teléfono</h3>
              <p>+1 (555) 123-4567</p>
              <p>Lunes a Viernes: 9:00 AM - 6:00 PM</p>
            </div>
            
            <div className="contact-item">
              <h3>📍 Dirección</h3>
              <p>Pet Memorial Park</p>
              <p>123 Memorial Street</p>
              <p>Ciudad, Estado 12345</p>
              <p>País</p>
            </div>
            
            <div className="contact-item">
              <h3>🕒 Horarios de Atención</h3>
              <p>Lunes - Viernes: 9:00 AM - 6:00 PM</p>
              <p>Sábados: 10:00 AM - 4:00 PM</p>
              <p>Domingos: Cerrado</p>
            </div>
          </div>

          <div className="contact-form-section">
            <h2>Envíanos un Mensaje</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Nombre Completo *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Asunto *</label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="">Selecciona un asunto</option>
                  <option value="support">Soporte Técnico</option>
                  <option value="memorial">Ayuda con Memoriales</option>
                  <option value="account">Problemas de Cuenta</option>
                  <option value="feedback">Comentarios y Sugerencias</option>
                  <option value="business">Consultas Comerciales</option>
                  <option value="other">Otro</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Mensaje *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                  placeholder="Describe tu consulta o mensaje..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                Enviar Mensaje
              </button>
            </form>
          </div>
        </div>

        <div className="faq-section">
          <h2>Preguntas Frecuentes</h2>
          <div className="faq-item">
            <h3>¿Cómo puedo crear un memorial para mi mascota?</h3>
            <p>
              Puedes crear un memorial registrándote en nuestro sitio y visitando la sección 
              "Crear Memorial". Allí podrás subir fotos, escribir una biografía y personalizar 
              el memorial de tu mascota.
            </p>
          </div>

          <div className="faq-item">
            <h3>¿Es gratuito usar Pet Memorial Park?</h3>
            <p>
              Sí, crear y mantener un memorial básico es completamente gratuito. También 
              ofrecemos opciones premium con características adicionales.
            </p>
          </div>

          <div className="faq-item">
            <h3>¿Puedo compartir el memorial de mi mascota?</h3>
            <p>
              Absolutamente. Cada memorial tiene un enlace único que puedes compartir con 
              familiares y amigos para que puedan visitar y dejar sus propios recuerdos.
            </p>
          </div>

          <div className="faq-item">
            <h3>¿Cómo puedo eliminar mi cuenta?</h3>
            <p>
              Si deseas eliminar tu cuenta, por favor contáctanos directamente y procesaremos 
              tu solicitud de acuerdo con nuestra política de privacidad.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact