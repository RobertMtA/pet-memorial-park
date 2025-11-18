import React from 'react'
import SEO from '../common/SEO'
import './GriefSupport.css'

const GriefSupport = () => {
  return (
    <main id="main-content" className="grief-support">
      <SEO 
        title="Apoyo en el Duelo - Pet Memorial Park"
        description="Recursos y apoyo profesional para ayudarte a superar la pérdida de tu mascota. Encuentra consuelo y sanación en nuestra comunidad."
        keywords="duelo mascotas, apoyo emocional, pérdida mascota, sanación, terapia"
        url="https://pet-memorial-park-2024.web.app/grief-support"
      />
      
      <div className="container">
        <div className="grief-header">
          <h1>Apoyo en el Duelo</h1>
          <p>La pérdida de una mascota es real y profunda. Estamos aquí para acompañarte en este proceso de sanación.</p>
        </div>

        <div className="grief-content">
          <section className="understanding-grief">
            <h2>Entendiendo el Duelo por una Mascota</h2>
            <div className="grief-info">
              <p>
                El duelo por la pérdida de una mascota es un proceso natural y válido. Nuestros compañeros animales 
                forman parte integral de nuestras familias, y su pérdida puede generar emociones intensas y complejas.
              </p>
              <p>
                Es importante recordar que no hay una forma "correcta" de hacer duelo, y cada persona vive este 
                proceso de manera única y a su propio ritmo.
              </p>
            </div>
          </section>

          <section className="grief-stages">
            <h2>Las Etapas del Duelo</h2>
            <div className="stages-grid">
              <div className="stage-card">
                <h3>Negación</h3>
                <p>Dificultad para aceptar la realidad de la pérdida. Es normal sentir que esto no puede estar pasando.</p>
              </div>
              <div className="stage-card">
                <h3>Ira</h3>
                <p>Sentimientos de enojo hacia uno mismo, otros, o incluso hacia la mascota por habernos dejado.</p>
              </div>
              <div className="stage-card">
                <h3>Negociación</h3>
                <p>Pensamientos de "qué hubiera pasado si..." o intentos de encontrar formas de revertir la situación.</p>
              </div>
              <div className="stage-card">
                <h3>Depresión</h3>
                <p>Tristeza profunda, sensación de vacío y dificultad para encontrar alegría en las actividades diarias.</p>
              </div>
              <div className="stage-card">
                <h3>Aceptación</h3>
                <p>Gradual aceptación de la realidad y capacidad de recordar a la mascota con amor en lugar de dolor.</p>
              </div>
            </div>
          </section>

          <section className="coping-strategies">
            <h2>Estrategias de Afrontamiento</h2>
            <div className="strategies-list">
              <div className="strategy-item">
                <h3>Permite el Duelo</h3>
                <p>Date permiso para sentir todas las emociones que surjan. El duelo es un proceso necesario para la sanación.</p>
              </div>
              <div className="strategy-item">
                <h3>Crea un Memorial</h3>
                <p>Honra la memoria de tu mascota creando un espacio especial donde puedas recordar los momentos felices.</p>
              </div>
              <div className="strategy-item">
                <h3>Comparte tus Sentimientos</h3>
                <p>Habla con familiares, amigos o únete a grupos de apoyo donde otros entiendan tu experiencia.</p>
              </div>
              <div className="strategy-item">
                <h3>Mantén Rutinas</h3>
                <p>Aunque sea difícil, trata de mantener algunas rutinas diarias que te den estructura y propósito.</p>
              </div>
              <div className="strategy-item">
                <h3>Cuida tu Salud</h3>
                <p>Asegúrate de comer bien, dormir lo suficiente y hacer ejercicio, incluso cuando no tengas ganas.</p>
              </div>
              <div className="strategy-item">
                <h3>Busca Ayuda Profesional</h3>
                <p>Si el duelo se vuelve abrumador o prolongado, considera buscar ayuda de un profesional de la salud mental.</p>
              </div>
            </div>
          </section>

          <section className="when-to-seek-help">
            <h2>Cuándo Buscar Ayuda Profesional</h2>
            <div className="help-indicators">
              <p>Considera buscar ayuda profesional si experimentas:</p>
              <ul>
                <li>Duelo que interfiere significativamente con tu vida diaria por más de varias semanas</li>
                <li>Pensamientos de autolesión o suicidio</li>
                <li>Incapacidad para funcionar en el trabajo, escuela o relaciones</li>
                <li>Abuso de sustancias como forma de lidiar con el dolor</li>
                <li>Aislamiento social extremo</li>
                <li>Síntomas de depresión o ansiedad severos</li>
              </ul>
            </div>
          </section>

          <section className="resources">
            <h2>Recursos de Apoyo</h2>
            <div className="resource-cards">
              <div className="resource-card">
                <h3>Grupos de Apoyo Online</h3>
                <p>Únete a comunidades en línea donde puedes compartir tu experiencia con otros que entienden tu dolor.</p>
              </div>
              <div className="resource-card">
                <h3>Terapia Especializada</h3>
                <p>Busca terapeutas que se especialicen en duelo por pérdida de mascotas y terapia asistida por animales.</p>
              </div>
            </div>
          </section>

          <section className="memorial-healing">
            <h2>El Memorial como Herramienta de Sanación</h2>
            <div className="memorial-benefits">
              <p>
                Crear un memorial para tu mascota puede ser una parte importante del proceso de sanación. 
                Te permite:
              </p>
              <ul>
                <li>Procesar tus emociones de manera constructiva</li>
                <li>Celebrar la vida y los recuerdos especiales</li>
                <li>Mantener una conexión continua con tu mascota</li>
                <li>Compartir tu amor con otros que la conocieron</li>
                <li>Encontrar consuelo en la comunidad de Pet Memorial Park</li>
              </ul>
              <div className="memorial-cta">
                <a href="/create-memorial" className="btn btn-primary">Crear Memorial</a>
                <a href="/cemetery" className="btn btn-outline">Visitar Cementerio</a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}

export default GriefSupport