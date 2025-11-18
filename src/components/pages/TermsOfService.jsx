import React from 'react'
import './LegalPages.css'
import SEO from '../common/SEO'

const TermsOfService = () => {
  return (
    <div className="legal-page">
      <SEO 
        title="Términos de Servicio - Pet Memorial Park"
        description="Lee los términos y condiciones de uso de Pet Memorial Park. Conoce tus derechos y responsabilidades al usar nuestro cementerio virtual para mascotas."
        keywords="términos servicio, condiciones uso, memorial mascotas, cementerio virtual, derechos usuario"
        url="/terms-of-service"
      />
      <div className="container">
        <h1>Términos de Servicio</h1>
        <div className="legal-content">
          <p><strong>Última actualización:</strong> {new Date().toLocaleDateString()}</p>
          
          <h2>1. Aceptación de los Términos</h2>
          <p>
            Al acceder y utilizar Pet Memorial Park, aceptas estar sujeto a estos términos de 
            servicio y a todas las leyes y regulaciones aplicables. Si no estás de acuerdo 
            con alguno de estos términos, no debes utilizar este sitio web.
          </p>

          <h2>2. Descripción del Servicio</h2>
          <p>
            Pet Memorial Park es una plataforma digital que permite a los usuarios crear 
            memoriales virtuales para sus mascotas fallecidas, compartir recuerdos, y 
            conectar con otros amantes de los animales en su proceso de duelo.
          </p>

          <h2>3. Registro de Cuenta</h2>
          <p>
            Para utilizar ciertas funciones del sitio, debes registrar una cuenta. Te comprometes a:
          </p>
          <ul>
            <li>Proporcionar información precisa y actualizada</li>
            <li>Mantener la seguridad de tu contraseña</li>
            <li>Notificarnos inmediatamente sobre cualquier uso no autorizado</li>
            <li>Ser responsable de toda la actividad en tu cuenta</li>
          </ul>

          <h2>4. Contenido del Usuario</h2>
          <p>
            Al publicar contenido en nuestro sitio, garantizas que:
          </p>
          <ul>
            <li>Tienes los derechos necesarios para publicar el contenido</li>
            <li>El contenido no infringe derechos de terceros</li>
            <li>El contenido es apropiado y respetuoso</li>
            <li>No contiene material ofensivo, ilegal o dañino</li>
          </ul>

          <h2>5. Conducta Prohibida</h2>
          <p>
            Está prohibido utilizar nuestro sitio para:
          </p>
          <ul>
            <li>Publicar contenido ofensivo, difamatorio o inapropiado</li>
            <li>Acosar o intimidar a otros usuarios</li>
            <li>Violar derechos de propiedad intelectual</li>
            <li>Distribuir malware o contenido malicioso</li>
            <li>Realizar actividades comerciales no autorizadas</li>
            <li>Intentar acceder a cuentas de otros usuarios</li>
          </ul>

          <h2>6. Propiedad Intelectual</h2>
          <p>
            Todo el contenido del sitio web, incluyendo texto, gráficos, logos, imágenes y 
            software, es propiedad de Pet Memorial Park o sus licenciantes y está protegido 
            por las leyes de derechos de autor.
          </p>

          <h2>7. Privacidad</h2>
          <p>
            Tu privacidad es importante para nosotros. Por favor, revisa nuestra Política de 
            Privacidad para entender cómo recopilamos, utilizamos y protegemos tu información.
          </p>

          <h2>8. Terminación</h2>
          <p>
            Nos reservamos el derecho de suspender o terminar tu cuenta en cualquier momento 
            si violas estos términos de servicio o por cualquier otra razón que consideremos 
            apropiada.
          </p>

          <h2>9. Limitación de Responsabilidad</h2>
          <p>
            Pet Memorial Park no será responsable por daños indirectos, incidentales, 
            especiales o consecuentes que resulten del uso o la imposibilidad de usar 
            nuestros servicios.
          </p>

          <h2>10. Modificaciones</h2>
          <p>
            Nos reservamos el derecho de modificar estos términos en cualquier momento. 
            Los cambios entrarán en vigor inmediatamente después de su publicación en el sitio web.
          </p>

          <h2>11. Ley Aplicable</h2>
          <p>
            Estos términos se rigen por las leyes del país donde opera Pet Memorial Park, 
            sin tener en cuenta los principios de conflicto de leyes.
          </p>

          <h2>12. Contacto</h2>
          <p>
            Si tienes preguntas sobre estos términos de servicio, puedes contactarnos en:
          </p>
          <ul>
            <li>Email: legal@petmemorialpark.com</li>
            <li>Dirección: Pet Memorial Park, Ciudad, País</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default TermsOfService