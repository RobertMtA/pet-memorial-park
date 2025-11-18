import React from 'react'
import SEO from '../common/SEO'
import './Services.css'

const Services = () => {
  return (
    <div className="services-page">
      <SEO 
        title="Servicios - Pet Memorial Park"
        description="Pet Memorial Park - Honrando la memoria de tu mascota querida."
        keywords="memorial mascotas, cementerio virtual mascotas, recuerdos mascotas"
      />
      
      <div className="services-hero">
        <div className="container">
          <h1>Servicios Temporalmente No Disponibles</h1>
          <p>Estamos trabajando para ofrecerte los mejores servicios. Mientras tanto, puedes crear memoriales para tu mascota en nuestro cementerio virtual.</p>
          <div className="cta-buttons" style={{marginTop: '2rem'}}>
            <a href="/cemetery" className="btn btn-primary">Visitar Cementerio</a>
            <a href="/create-memorial" className="btn btn-outline">Crear Memorial</a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Services