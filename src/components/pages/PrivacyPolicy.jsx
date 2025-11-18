import React from 'react'
import './LegalPages.css'
import SEO from '../common/SEO'

const PrivacyPolicy = () => {
  return (
    <div className="legal-page">
      <SEO 
        title="Política de Privacidad - Pet Memorial Park"
        description="Conoce cómo Pet Memorial Park protege tu privacidad y maneja tus datos personales. Información sobre cookies, seguridad y derechos del usuario."
        keywords="política privacidad, protección datos, cookies, seguridad, privacidad mascotas, memorial virtual"
        url="/privacy-policy"
      />
      <div className="container">
        <h1>Política de Privacidad</h1>
        <div className="legal-content">
          <p><strong>Última actualización:</strong> {new Date().toLocaleDateString()}</p>
          
          <h2>1. Información que Recopilamos</h2>
          <p>
            En Pet Memorial Park, recopilamos información que nos proporcionas directamente cuando:
          </p>
          <ul>
            <li>Creas una cuenta en nuestro sitio web</li>
            <li>Publicas un memorial para tu mascota</li>
            <li>Realizas comentarios o interactúas con otros usuarios</li>
            <li>Te suscribes a nuestro boletín informativo</li>
            <li>Nos contactas a través de nuestros formularios</li>
          </ul>

          <h2>2. Cómo Utilizamos tu Información</h2>
          <p>Utilizamos la información recopilada para:</p>
          <ul>
            <li>Proporcionar y mantener nuestros servicios</li>
            <li>Personalizar tu experiencia en el sitio</li>
            <li>Comunicarnos contigo sobre actualizaciones y servicios</li>
            <li>Mejorar nuestro sitio web y servicios</li>
            <li>Cumplir con obligaciones legales</li>
          </ul>

          <h2>3. Cookies y Tecnologías Similares</h2>
          <p>
            Utilizamos cookies y tecnologías similares para mejorar tu experiencia de navegación, 
            analizar el tráfico del sitio y personalizar el contenido. Puedes controlar las cookies 
            a través de la configuración de tu navegador.
          </p>

          <h2>4. Compartir Información</h2>
          <p>
            No vendemos, intercambiamos ni transferimos tu información personal a terceros sin tu 
            consentimiento, excepto en los siguientes casos:
          </p>
          <ul>
            <li>Cuando sea requerido por ley</li>
            <li>Para proteger nuestros derechos y seguridad</li>
            <li>Con proveedores de servicios que nos ayudan a operar el sitio</li>
          </ul>

          <h2>5. Seguridad de los Datos</h2>
          <p>
            Implementamos medidas de seguridad apropiadas para proteger tu información personal 
            contra acceso no autorizado, alteración, divulgación o destrucción.
          </p>

          <h2>6. Tus Derechos</h2>
          <p>Tienes derecho a:</p>
          <ul>
            <li>Acceder a tu información personal</li>
            <li>Corregir información inexacta</li>
            <li>Solicitar la eliminación de tu información</li>
            <li>Oponerte al procesamiento de tu información</li>
            <li>Portabilidad de datos</li>
          </ul>

          <h2>7. Publicidad</h2>
          <p>
            Utilizamos Google AdSense para mostrar anuncios en nuestro sitio web. Google puede 
            utilizar cookies para mostrar anuncios basados en tus visitas anteriores a nuestro 
            sitio web y otros sitios en Internet. Puedes optar por no recibir publicidad 
            personalizada visitando la página de configuración de anuncios de Google.
          </p>

          <h2>8. Enlaces a Terceros</h2>
          <p>
            Nuestro sitio web puede contener enlaces a sitios web de terceros. No somos 
            responsables de las prácticas de privacidad de estos sitios externos.
          </p>

          <h2>9. Menores de Edad</h2>
          <p>
            Nuestros servicios no están dirigidos a menores de 13 años. No recopilamos 
            intencionalmente información personal de menores de 13 años.
          </p>

          <h2>10. Cambios a esta Política</h2>
          <p>
            Podemos actualizar esta política de privacidad ocasionalmente. Te notificaremos 
            sobre cambios significativos publicando la nueva política en esta página.
          </p>

          <h2>11. Contacto</h2>
          <p>
            Si tienes preguntas sobre esta política de privacidad, puedes contactarnos en:
          </p>
          <ul>
            <li>Email: privacy@petmemorialpark.com</li>
            <li>Dirección: Pet Memorial Park, Ciudad, País</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicy