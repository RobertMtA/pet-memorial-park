import React from 'react'
import './LegalPages.css'
import SEO from '../common/SEO'

const CookiePolicy = () => {
  return (
    <div className="legal-page">
      <SEO 
        title="Política de Cookies - Pet Memorial Park"
        description="Información detallada sobre el uso de cookies en Pet Memorial Park. Aprende cómo utilizamos las cookies para mejorar tu experiencia."
        keywords="política cookies, cookies web, seguimiento, analytics, publicidad, pet memorial"
        url="/cookie-policy"
      />
      <div className="container">
        <h1>Política de Cookies</h1>
        <div className="legal-content">
          <p><strong>Última actualización:</strong> {new Date().toLocaleDateString()}</p>
          
          <h2>¿Qué son las Cookies?</h2>
          <p>
            Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo cuando 
            visitas un sitio web. Nos ayudan a recordar tus preferencias y a mejorar tu experiencia 
            de navegación en Pet Memorial Park.
          </p>

          <h2>Tipos de Cookies que Utilizamos</h2>
          
          <h3>1. Cookies Esenciales</h3>
          <p>
            Estas cookies son necesarias para el funcionamiento básico del sitio web y no se pueden 
            desactivar. Incluyen:
          </p>
          <ul>
            <li>Cookies de sesión para mantener tu inicio de sesión</li>
            <li>Cookies de seguridad para proteger contra ataques</li>
            <li>Cookies de funcionalidad para recordar tus preferencias</li>
          </ul>

          <h3>2. Cookies de Rendimiento y Analytics</h3>
          <p>
            Utilizamos estas cookies para entender cómo los visitantes interactúan con nuestro sitio:
          </p>
          <ul>
            <li><strong>Google Analytics:</strong> Para analizar el tráfico del sitio web</li>
            <li><strong>Cookies de rendimiento:</strong> Para medir la velocidad de carga</li>
            <li><strong>Mapas de calor:</strong> Para entender el comportamiento del usuario</li>
          </ul>

          <h3>3. Cookies de Publicidad</h3>
          <p>
            Trabajamos con socios publicitarios para mostrar anuncios relevantes:
          </p>
          <ul>
            <li><strong>Google AdSense:</strong> Para mostrar anuncios personalizados</li>
            <li><strong>Cookies de remarketing:</strong> Para mostrar anuncios relevantes en otros sitios</li>
            <li><strong>Cookies de medición:</strong> Para evaluar la efectividad de los anuncios</li>
          </ul>

          <h3>4. Cookies de Redes Sociales</h3>
          <p>
            Cuando compartes contenido en redes sociales, estas plataformas pueden establecer cookies:
          </p>
          <ul>
            <li>Facebook</li>
            <li>Twitter</li>
            <li>Instagram</li>
            <li>Pinterest</li>
          </ul>

          <h2>Duración de las Cookies</h2>
          <div className="cookie-duration">
            <h4>Cookies de Sesión</h4>
            <p>Se eliminan cuando cierras tu navegador.</p>
            
            <h4>Cookies Persistentes</h4>
            <p>Permanecen en tu dispositivo por un período específico:</p>
            <ul>
              <li>Preferencias de usuario: 1 año</li>
              <li>Analytics: 2 años</li>
              <li>Publicidad: 30 días a 2 años</li>
            </ul>
          </div>

          <h2>Cómo Controlar las Cookies</h2>
          
          <h3>Configuración del Navegador</h3>
          <p>Puedes controlar las cookies a través de la configuración de tu navegador:</p>
          <ul>
            <li><strong>Chrome:</strong> Configuración → Privacidad y seguridad → Cookies</li>
            <li><strong>Firefox:</strong> Opciones → Privacidad y seguridad → Cookies</li>
            <li><strong>Safari:</strong> Preferencias → Privacidad → Cookies</li>
            <li><strong>Edge:</strong> Configuración → Cookies y permisos del sitio</li>
          </ul>

          <h3>Herramientas de Exclusión</h3>
          <p>También puedes utilizar estas herramientas para controlar las cookies:</p>
          <ul>
            <li><a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
              Google Analytics Opt-out
            </a></li>
            <li><a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">
              Configuración de anuncios de Google
            </a></li>
            <li><a href="http://www.youronlinechoices.com/" target="_blank" rel="noopener noreferrer">
              Your Online Choices
            </a></li>
          </ul>

          <h2>Cookies de Terceros</h2>
          <p>
            Algunos de nuestros socios pueden establecer cookies en nuestro sitio web. 
            No tenemos control sobre estas cookies de terceros. Te recomendamos revisar 
            las políticas de privacidad de estos servicios:
          </p>
          <ul>
            <li>Google (Analytics, AdSense)</li>
            <li>Facebook (Pixel de seguimiento)</li>
            <li>Supabase (Base de datos y autenticación)</li>
          </ul>

          <h2>Impacto de Desactivar las Cookies</h2>
          <p>
            Si decides desactivar las cookies, algunas funciones del sitio pueden no funcionar 
            correctamente:
          </p>
          <ul>
            <li>No podrás mantener tu sesión iniciada</li>
            <li>Tus preferencias no se guardarán</li>
            <li>Algunas funciones interactivas pueden no funcionar</li>
            <li>Los anuncios pueden ser menos relevantes</li>
          </ul>

          <h2>Actualizaciones de esta Política</h2>
          <p>
            Podemos actualizar esta política de cookies ocasionalmente para reflejar cambios 
            en nuestras prácticas o por razones legales. Te notificaremos sobre cambios 
            significativos a través de nuestro sitio web.
          </p>

          <h2>Contacto</h2>
          <p>
            Si tienes preguntas sobre nuestra política de cookies, puedes contactarnos:
          </p>
          <ul>
            <li>Email: cookies@petmemorialpark.com</li>
            <li>Formulario de contacto: <a href="/contact">Contacto</a></li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default CookiePolicy