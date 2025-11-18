import React from 'react'
import SEO from '../common/SEO'
import './Community.css'

const Community = () => {
  return (
    <main id="main-content" className="community">
      <SEO 
        title="Comunidad - Pet Memorial Park"
        description="Únete a nuestra comunidad de amantes de los animales. Comparte historias, encuentra apoyo y conecta con otros que entienden tu experiencia."
        keywords="comunidad, mascotas, apoyo, historias, conexión, amantes animales"
        url="https://pet-memorial-park-2024.web.app/community"
      />
      
      <div className="container">
        <div className="community-header">
          <h1>Nuestra Comunidad</h1>
          <p>Un espacio seguro donde los amantes de los animales se conectan, comparten y se apoyan mutuamente</p>
        </div>

        <div className="community-stats">
          <div className="stat-card">
            <h3>2,500+</h3>
            <p>Miembros activos</p>
          </div>
          <div className="stat-card">
            <h3>1,200+</h3>
            <p>Memoriales creados</p>
          </div>
          <div className="stat-card">
            <h3>15,000+</h3>
            <p>Flores virtuales dejadas</p>
          </div>
          <div className="stat-card">
            <h3>500+</h3>
            <p>Historias compartidas</p>
          </div>
        </div>

        <section className="community-features">
          <h2>Qué Ofrece Nuestra Comunidad</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3>Foros de Apoyo</h3>
              <p>Espacios dedicados para compartir experiencias, hacer preguntas y recibir apoyo de otros miembros que entienden tu situación.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📖</div>
              <h3>Historias Compartidas</h3>
              <p>Lee y comparte historias inspiradoras sobre mascotas que han tocado nuestras vidas de maneras especiales.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌸</div>
              <h3>Memoriales Comunitarios</h3>
              <p>Visita los memoriales de otros miembros, deja flores virtuales y mensajes de apoyo para honrar a sus compañeros.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Eventos Virtuales</h3>
              <p>Participa en ceremonias de recuerdo, talleres de duelo y eventos especiales para conectar con la comunidad.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💡</div>
              <h3>Recursos y Consejos</h3>
              <p>Accede a recursos sobre cuidado de mascotas, proceso de duelo y consejos para crear memoriales significativos.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🤝</div>
              <h3>Red de Apoyo</h3>
              <p>Conecta con otros miembros que han pasado por experiencias similares y forma amistades duraderas.</p>
            </div>
          </div>
        </section>

        <section className="community-guidelines">
          <h2>Pautas de la Comunidad</h2>
          <div className="guidelines-content">
            <p>Para mantener un ambiente seguro y de apoyo para todos, pedimos que sigas estas pautas:</p>
            <div className="guidelines-list">
              <div className="guideline-item">
                <h3>Respeto y Empatía</h3>
                <p>Trata a todos los miembros con respeto y comprensión. Recuerda que todos estamos aquí porque amamos a nuestras mascotas.</p>
              </div>
              <div className="guideline-item">
                <h3>Contenido Apropiado</h3>
                <p>Comparte solo contenido relacionado con mascotas y memoriales. Evita contenido ofensivo, spam o promocional.</p>
              </div>
              <div className="guideline-item">
                <h3>Privacidad</h3>
                <p>Respeta la privacidad de otros miembros. No compartas información personal sin permiso.</p>
              </div>
              <div className="guideline-item">
                <h3>Apoyo Constructivo</h3>
                <p>Ofrece apoyo genuino y constructivo. Evita juicios o críticas hacia las decisiones de otros sobre sus mascotas.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="recent-activity">
          <h2>Actividad Reciente de la Comunidad</h2>
          <div className="activity-feed">
            <div className="activity-item">
              <div className="activity-avatar">M</div>
              <div className="activity-content">
                <p><strong>María González</strong> creó un memorial para <strong>Max</strong></p>
                <span className="activity-time">Hace 2 horas</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-avatar">C</div>
              <div className="activity-content">
                <p><strong>Carlos Rodríguez</strong> dejó flores en el memorial de <strong>Luna</strong></p>
                <span className="activity-time">Hace 4 horas</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-avatar">A</div>
              <div className="activity-content">
                <p><strong>Ana López</strong> compartió una historia sobre <strong>Milo</strong></p>
                <span className="activity-time">Hace 6 horas</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-avatar">J</div>
              <div className="activity-content">
                <p><strong>Juan Pérez</strong> se unió a la comunidad</p>
                <span className="activity-time">Hace 1 día</span>
              </div>
            </div>
          </div>
        </section>

        <section className="testimonials">
          <h2>Lo Que Dicen Nuestros Miembros</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p>"Esta comunidad me ayudó a superar la pérdida de mi gato Whiskers. Encontré personas que realmente entendían mi dolor."</p>
              <div className="testimonial-author">- Laura M.</div>
            </div>
            <div className="testimonial-card">
              <p>"Poder compartir las fotos y historias de Rocky me dio mucho consuelo. Es hermoso ver cómo otros honran a sus mascotas."</p>
              <div className="testimonial-author">- Roberto S.</div>
            </div>
            <div className="testimonial-card">
              <p>"Los eventos virtuales de recuerdo son muy emotivos y sanadores. Me siento menos sola en este proceso."</p>
              <div className="testimonial-author">- Carmen R.</div>
            </div>
          </div>
        </section>

        <section className="join-community">
          <h2>Únete a Nuestra Comunidad</h2>
          <div className="join-content">
            <p>
              Ser parte de Pet Memorial Park significa unirte a una familia de personas que entienden 
              el amor especial que compartimos con nuestras mascotas. Aquí encontrarás apoyo, 
              comprensión y la oportunidad de honrar la memoria de tu compañero de una manera significativa.
            </p>
            <div className="join-actions">
              <a href="/register" className="btn btn-primary">Crear Cuenta Gratuita</a>
              <a href="/cemetery" className="btn btn-outline">Explorar Memoriales</a>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default Community