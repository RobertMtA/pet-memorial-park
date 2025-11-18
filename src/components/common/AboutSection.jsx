import React from 'react'
import FadeInUp from '../animations/FadeInUp'
import BackgroundParticles from '../animations/BackgroundParticles'
import './AboutSection.css'

const AboutSection = () => {
  return (
    <section className="about-section-enhanced">
      <BackgroundParticles count={12} color="#667eea" opacity={0.04} speed="slow" shape="heart" />
      <div className="container">
        <FadeInUp delay={0.2}>
          <div className="about-header">
            <div className="about-icon-container">
              <svg className="about-main-icon" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                {/* Corazón principal animado */}
                <defs>
                  <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ff6b6b" />
                    <stop offset="50%" stopColor="#feca57" />
                    <stop offset="100%" stopColor="#ff9ff3" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                    <feMerge> 
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                
                <path 
                  className="heart-main" 
                  d="M100,180 C100,180 20,120 20,80 C20,50 40,30 70,30 C85,30 100,40 100,40 C100,40 115,30 130,30 C160,30 180,50 180,80 C180,120 100,180 100,180 Z" 
                  fill="url(#heartGradient)" 
                  filter="url(#glow)"
                />
                
                {/* Huellas flotantes */}
                <g className="floating-paws">
                  <g className="paw paw-1" transform="translate(50, 60)">
                    <circle cx="0" cy="0" r="8" fill="#667eea" opacity="0.7"/>
                    <circle cx="-10" cy="-15" r="5" fill="#667eea" opacity="0.7"/>
                    <circle cx="10" cy="-15" r="5" fill="#667eea" opacity="0.7"/>
                    <circle cx="-5" cy="-25" r="4" fill="#667eea" opacity="0.7"/>
                    <circle cx="5" cy="-25" r="4" fill="#667eea" opacity="0.7"/>
                  </g>
                  
                  <g className="paw paw-2" transform="translate(150, 50)">
                    <circle cx="0" cy="0" r="6" fill="#764ba2" opacity="0.6"/>
                    <circle cx="-8" cy="-12" r="4" fill="#764ba2" opacity="0.6"/>
                    <circle cx="8" cy="-12" r="4" fill="#764ba2" opacity="0.6"/>
                    <circle cx="-4" cy="-20" r="3" fill="#764ba2" opacity="0.6"/>
                    <circle cx="4" cy="-20" r="3" fill="#764ba2" opacity="0.6"/>
                  </g>
                  
                  <g className="paw paw-3" transform="translate(40, 140)">
                    <circle cx="0" cy="0" r="5" fill="#ff9ff3" opacity="0.5"/>
                    <circle cx="-7" cy="-10" r="3" fill="#ff9ff3" opacity="0.5"/>
                    <circle cx="7" cy="-10" r="3" fill="#ff9ff3" opacity="0.5"/>
                    <circle cx="-3" cy="-17" r="2.5" fill="#ff9ff3" opacity="0.5"/>
                    <circle cx="3" cy="-17" r="2.5" fill="#ff9ff3" opacity="0.5"/>
                  </g>
                </g>
                
                {/* Partículas brillantes */}
                <g className="sparkles">
                  <circle className="sparkle sparkle-1" cx="70" cy="70" r="2" fill="#feca57" opacity="0.8"/>
                  <circle className="sparkle sparkle-2" cx="130" cy="90" r="1.5" fill="#ff6b6b" opacity="0.6"/>
                  <circle className="sparkle sparkle-3" cx="90" cy="50" r="1" fill="#667eea" opacity="0.7"/>
                  <circle className="sparkle sparkle-4" cx="110" cy="130" r="2.5" fill="#ff9ff3" opacity="0.5"/>
                </g>
              </svg>
            </div>
            <h2>Sobre Pet Memorial Park</h2>
            <div className="about-subtitle">
              <span className="subtitle-text">Un santuario digital para el amor eterno</span>
            </div>
          </div>
        </FadeInUp>

        <div className="about-content-enhanced">
          <FadeInUp delay={0.4}>
            <div className="about-card sanctuary-card">
              <div className="card-icon">
                <svg viewBox="0 0 100 100" className="sanctuary-icon">
                  <defs>
                    <linearGradient id="sanctuaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#667eea" />
                      <stop offset="100%" stopColor="#764ba2" />
                    </linearGradient>
                  </defs>
                  <path className="sanctuary-path" d="M50,10 L20,40 L20,80 L80,80 L80,40 Z" fill="url(#sanctuaryGradient)" opacity="0.8"/>
                  <rect className="sanctuary-door" x="40" y="60" width="20" height="20" fill="#fff" opacity="0.9"/>
                  <circle className="sanctuary-window" cx="35" cy="50" r="5" fill="#fff" opacity="0.7"/>
                  <circle className="sanctuary-window" cx="65" cy="50" r="5" fill="#fff" opacity="0.7"/>
                </svg>
              </div>
              <div className="card-content">
                <h3>Más que un sitio web</h3>
                <p>Pet Memorial Park es un santuario digital donde las memorias de nuestras queridas mascotas viven para siempre. Entendemos que la pérdida de una mascota es una de las experiencias más difíciles que podemos enfrentar, y por eso hemos creado este espacio especial para honrar sus vidas.</p>
              </div>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.6}>
            <div className="about-card memorial-card">
              <div className="card-icon">
                <svg viewBox="0 0 100 100" className="memorial-icon">
                  <defs>
                    <linearGradient id="memorialGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ff6b6b" />
                      <stop offset="100%" stopColor="#feca57" />
                    </linearGradient>
                  </defs>
                  <rect className="memorial-base" x="20" y="70" width="60" height="20" fill="url(#memorialGradient)" opacity="0.8"/>
                  <rect className="memorial-stone" x="30" y="30" width="40" height="50" rx="5" fill="url(#memorialGradient)" opacity="0.9"/>
                  <path className="memorial-heart" d="M50,45 C50,45 40,40 40,35 C40,30 45,30 50,35 C55,30 60,30 60,35 C60,40 50,45 50,45 Z" fill="#fff" opacity="0.9"/>
                </svg>
              </div>
              <div className="card-content">
                <h3>Un lugar permanente</h3>
                <p>Nuestro cementerio virtual ofrece un lugar permanente donde puedes visitar, recordar y celebrar la vida de tu compañero. Cada memorial es único, reflejando la personalidad especial y los momentos preciosos que compartiste con tu mascota.</p>
              </div>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.8}>
            <div className="about-card community-card">
              <div className="card-icon">
                <svg viewBox="0 0 100 100" className="community-icon">
                  <defs>
                    <linearGradient id="communityGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ff9ff3" />
                      <stop offset="100%" stopColor="#667eea" />
                    </linearGradient>
                  </defs>
                  <circle className="person person-1" cx="30" cy="40" r="12" fill="url(#communityGradient)" opacity="0.8"/>
                  <circle className="person person-2" cx="50" cy="35" r="15" fill="url(#communityGradient)" opacity="0.9"/>
                  <circle className="person person-3" cx="70" cy="40" r="12" fill="url(#communityGradient)" opacity="0.8"/>
                  <path className="community-heart" d="M50,65 C50,65 25,55 25,45 C25,40 30,35 35,40 C40,35 45,35 50,40 C55,35 60,35 65,40 C70,35 75,40 75,45 C75,55 50,65 50,65 Z" fill="#fff" opacity="0.9"/>
                </svg>
              </div>
              <div className="card-content">
                <h3>Una comunidad de amor</h3>
                <p>Únete a nuestra comunidad de amantes de los animales que han encontrado consuelo y sanación a través de compartir sus historias y mantener viva la memoria de sus compañeros más queridos.</p>
              </div>
            </div>
          </FadeInUp>
        </div>

        <FadeInUp delay={1.0}>
          <div className="about-footer">
            <div className="footer-decoration">
              <svg viewBox="0 0 300 60" className="decoration-svg">
                <defs>
                  <linearGradient id="decorationGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#667eea" opacity="0.3"/>
                    <stop offset="50%" stopColor="#ff6b6b" opacity="0.5"/>
                    <stop offset="100%" stopColor="#feca57" opacity="0.3"/>
                  </linearGradient>
                </defs>
                <path className="decoration-wave" d="M0,30 Q75,10 150,30 T300,30" stroke="url(#decorationGradient)" strokeWidth="2" fill="none"/>
                <circle className="decoration-dot dot-1" cx="50" cy="30" r="3" fill="#667eea" opacity="0.6"/>
                <circle className="decoration-dot dot-2" cx="150" cy="30" r="4" fill="#ff6b6b" opacity="0.7"/>
                <circle className="decoration-dot dot-3" cx="250" cy="30" r="3" fill="#feca57" opacity="0.6"/>
              </svg>
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  )
}

export default AboutSection