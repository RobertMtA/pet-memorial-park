import React from 'react'
import { Link } from 'react-router-dom'
import AquariumLoader from '../animations/AquariumLoader'
import NewsletterSubscription from './NewsletterSubscription'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Sección de la pecera */}
        <div className="aquarium-section">
          <AquariumLoader />
        </div>
        
        {/* Sección de contenido */}
        <div className="footer-content">
          {/* Título principal */}
          <div className="footer-header">
            <h2>Memorial de Mascotas</h2>
            <p>Un lugar especial para honrar y recordar a nuestros compañeros más queridos</p>
          </div>
          
          {/* Tarjetas de navegación */}
          <div className="footer-cards">
            <div className="footer-card">
              <h3>Navegación</h3>
              <ul>
                <li><Link to="/">Inicio</Link></li>
                <li><Link to="/cemetery">Cementerio</Link></li>
                <li><Link to="/create-memorial">Crear Memorial</Link></li>
                <li><Link to="/shop">Tienda</Link></li>
              </ul>
            </div>
            
            <div className="footer-card">
              <h3>Soporte</h3>
              <ul>
                <li><Link to="/contact">Contacto</Link></li>
                <li><Link to="/help-center">Centro de Ayuda</Link></li>
                <li><Link to="/faq">Preguntas Frecuentes</Link></li>
              </ul>
            </div>
            
            <div className="footer-card">
              <h3>Recursos</h3>
              <ul>
                <li><Link to="/grief-support">Apoyo en el Duelo</Link></li>
                <li><Link to="/blog">Preservar Memorias</Link></li>
                <li><Link to="/community">Comunidad</Link></li>
                <li><Link to="/blog">Blog</Link></li>
              </ul>
            </div>
          </div>

          {/* Sección de Newsletter */}
          <NewsletterSubscription />
          
          {/* Footer inferior */}
          <div className="footer-bottom">
            <div className="footer-links">
              <Link to="/privacy-policy">Política de Privacidad</Link>
              <Link to="/terms-of-service">Términos de Servicio</Link>
              <Link to="/cookie-policy">Política de Cookies</Link>
            </div>
            <p className="footer-copyright">
              © 2025 Pet Memorial Park. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer