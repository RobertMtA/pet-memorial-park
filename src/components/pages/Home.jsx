import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import FadeInUp from '../animations/FadeInUp'
import FloatingElements from '../animations/FloatingElements'
import AnimatedHeart from '../animations/AnimatedHeart'
import AnimatedPaw from '../animations/AnimatedPaw'
import BackgroundParticles from '../animations/BackgroundParticles'
import AnimatedWaves from '../animations/AnimatedWaves'
import AboutSection from '../common/AboutSection'
import './Home.css'
import SEO from '../common/SEO'

const Home = () => {
  useEffect(() => {
    // Animación de aparición gradual para los elementos
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1'
          entry.target.style.transform = 'translateY(0)'
        }
      })
    }, observerOptions)

    const animatedElements = document.querySelectorAll('.feature-card, .testimonial-card, .cta-section')
    animatedElements.forEach(el => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(30px)'
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease'
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="home">
      <SEO 
        title="Pet Memorial Park - Cementerio Virtual para Mascotas"
        description="Pet Memorial Park es un cementerio virtual donde puedes crear memoriales eternos para tus mascotas. Comparte fotos, recuerdos y mantén viva la memoria de tu compañero fiel para siempre."
        keywords="cementerio mascotas, memorial virtual, recuerdos mascotas, homenaje mascotas, cementerio virtual, pet memorial, mascotas fallecidas, memoria mascotas"
        url="/"
      />
      <main id="main-content">
      <section className="hero">
        <BackgroundParticles count={15} color="#ffffff" opacity={0.1} speed="slow" />
        <FloatingElements count={8} />
        <div className="hero-content">
          <FadeInUp delay={0.2}>
            <h1>
              <AnimatedPaw size={40} className="title-paw" />
              Huellas Eternas
              <AnimatedHeart size={36} className="title-heart" />
            </h1>
          </FadeInUp>
          <FadeInUp delay={0.4}>
            <p>Un lugar especial para honrar y recordar a nuestros compañeros más queridos</p>
          </FadeInUp>
          <FadeInUp delay={0.6} className="bounce">
            <div className="hero-buttons">
              <Link to="/create-memorial" className="btn btn-primary">
                <AnimatedHeart size={20} />
                Crear Memorial
              </Link>
              <Link to="/cemetery" className="btn btn-secondary">
                <AnimatedPaw size={18} />
                Visitar Cementerio
              </Link>
            </div>
          </FadeInUp>
        </div>
        <AnimatedWaves color="#ffffff" opacity={0.1} speed="slow" height="150px" position="bottom" />
      </section>

      <section className="features">
        <BackgroundParticles count={10} color="#667eea" opacity={0.05} speed="medium" shape="heart" />
        <div className="container">
          <FadeInUp delay={0.2}>
            <h2>¿Cómo funciona nuestro memorial digital?</h2>
            <p>Crear un memorial para tu mascota es fácil y significativo. Sigue estos simples pasos:</p>
          </FadeInUp>
          <div className="features-grid">
            <FadeInUp delay={0.4}>
              <div className="feature-card">
                <AnimatedHeart size={32} color="#ff6b6b" />
                <h3>1. Crea un Memorial Personalizado</h3>
                <p>Comparte fotos, historias y recuerdos especiales de tu mascota. Incluye su nombre, fechas importantes y anécdotas que la hicieron única.</p>
              </div>
            </FadeInUp>
            <FadeInUp delay={0.6}>
              <div className="feature-card">
                <AnimatedPaw size={32} color="#667eea" />
                <h3>2. Visita el Cementerio Virtual</h3>
                <p>Explora los memoriales de otras mascotas, conecta con otros dueños que han pasado por la misma experiencia y deja flores virtuales como muestra de respeto.</p>
              </div>
            </FadeInUp>
            <FadeInUp delay={0.8}>
              <div className="feature-card">
                <AnimatedHeart size={32} color="#feca57" />
                <h3>3. Honra su Memoria</h3>
                <p>Encuentra lápidas personalizadas, flores virtuales y otros elementos conmemorativos para crear un espacio único que honre la vida de tu compañero.</p>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      <AboutSection />

      <section className="testimonials">
        <BackgroundParticles count={8} color="#764ba2" opacity={0.06} speed="slow" shape="paw" />
        <div className="container">
          <FadeInUp delay={0.2}>
            <h2>Lo que dicen nuestros usuarios</h2>
          </FadeInUp>
          <div className="testimonials-grid">
            <FadeInUp delay={0.4}>
              <div className="testimonial">
                <p>"Este sitio me ayudó a procesar la pérdida de mi perro Max. Poder compartir sus fotos y recuerdos fue muy sanador."</p>
                <span>- María González</span>
                <AnimatedHeart size={24} color="#ff6b6b" className="testimonial-heart" />
              </div>
            </FadeInUp>
            <FadeInUp delay={0.6}>
              <div className="testimonial">
                <p>"Una hermosa manera de mantener viva la memoria de nuestras mascotas. Recomiendo este sitio a todos los amantes de los animales."</p>
                <span>- Carlos Rodríguez</span>
                <AnimatedPaw size={24} color="#667eea" className="testimonial-paw" />
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>¿Listo para crear un memorial?</h2>
          <p>Honra la memoria de tu mascota con un hermoso memorial digital</p>
          <Link to="/create-memorial" className="btn btn-primary">
            Comenzar Ahora
          </Link>
        </div>
      </section>
      </main>
    </div>
  )
}

export default Home