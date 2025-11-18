import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../common/SEO';
import './HelpCenter.css';

const HelpCenter = () => {
  return (
    <main id="main-content" className="help-center">
      <SEO 
        title="Centro de Ayuda - Pet Memorial Park"
        description="Encuentra respuestas a tus preguntas sobre cómo crear memoriales, usar nuestra plataforma y honrar la memoria de tu mascota."
        keywords="ayuda, soporte, memorial mascotas, preguntas, guía"
        url="https://pet-memorial-park-2024.web.app/help-center"
      />
      
      <div className="container">
        <div className="help-header">
          <h1>Centro de Ayuda</h1>
          <p>Estamos aquí para ayudarte en cada paso del proceso de crear un memorial para tu mascota</p>
        </div>

        <div className="help-sections">
          <section className="help-section">
            <h2>Primeros Pasos</h2>
            <div className="help-cards">
              <div className="help-card">
                <h3>¿Cómo crear un memorial?</h3>
                <p>Aprende paso a paso cómo crear un hermoso memorial para tu mascota, incluyendo fotos, historias y recuerdos especiales.</p>
              </div>
              <div className="help-card">
                <h3>Configurar tu perfil</h3>
                <p>Personaliza tu perfil para gestionar mejor los memoriales de tus mascotas y conectar con otros usuarios.</p>
              </div>
              <div className="help-card">
                <h3>Navegar el cementerio</h3>
                <p>Descubre cómo explorar el cementerio virtual, visitar otros memoriales y dejar flores virtuales.</p>
              </div>
            </div>
          </section>

          <section className="help-section">
            <h2>Gestión de Memoriales</h2>
            <div className="help-cards">
              <div className="help-card">
                <h3>Subir fotos</h3>
                <p>Aprende las mejores prácticas para subir y organizar las fotos de tu mascota en su memorial.</p>
              </div>
              <div className="help-card">
                <h3>Escribir historias</h3>
                <p>Consejos para escribir historias emotivas y significativas que honren la memoria de tu compañero.</p>
              </div>
              <div className="help-card">
                <h3>Personalizar el memorial</h3>
                <p>Opciones de personalización disponibles para hacer único el memorial de tu mascota.</p>
              </div>
            </div>
          </section>

          <section className="help-section">
            <h2>Tienda y Productos</h2>
            <div className="help-cards">
              <div className="help-card">
                <h3>Lápidas virtuales</h3>
                <p>Explora nuestra colección de lápidas virtuales y cómo añadirlas al memorial de tu mascota.</p>
              </div>
              <div className="help-card">
                <h3>Flores y ofrendas</h3>
                <p>Descubre las diferentes opciones de flores virtuales y ofrendas disponibles.</p>
              </div>
              <div className="help-card">
                <h3>Proceso de compra</h3>
                <p>Guía completa sobre cómo realizar compras en nuestra tienda virtual.</p>
              </div>
            </div>
          </section>

          <section className="help-section">
            <h2>Soporte Técnico</h2>
            <div className="help-cards">
              <div className="help-card">
                <h3>Problemas de acceso</h3>
                <p>Soluciones para problemas comunes de inicio de sesión y acceso a tu cuenta.</p>
              </div>
              <div className="help-card">
                <h3>Errores de carga</h3>
                <p>Qué hacer si tienes problemas subiendo fotos o guardando cambios en tu memorial.</p>
              </div>
              <div className="help-card">
                <h3>Contactar soporte</h3>
                <p>Cómo ponerte en contacto con nuestro equipo de soporte para ayuda personalizada.</p>
              </div>
            </div>
          </section>
        </div>

        <div className="help-contact">
          <h2>¿No encuentras lo que buscas?</h2>
          <p>Nuestro equipo está aquí para ayudarte. No dudes en contactarnos.</p>
          <div className="contact-options">
            <a href="/contact" className="btn btn-primary">Contactar Soporte</a>
            <a href="/faq" className="btn btn-outline">Ver Preguntas Frecuentes</a>
          </div>
        </div>
      </div>
    </main>
  )
}

export default HelpCenter