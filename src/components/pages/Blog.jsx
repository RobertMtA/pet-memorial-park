import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SEO from '../common/SEO'
import './Blog.css'

const Blog = () => {
  const navigate = useNavigate()
  const [selectedCategory, setSelectedCategory] = useState("Todos")

  const blogPosts = [
    {
      id: 1,
      title: "Cómo Superar la Pérdida de una Mascota: Una Guía de Duelo",
      excerpt: "La pérdida de una mascota es una de las experiencias más difíciles. Te compartimos consejos para atravesar este proceso de duelo.",
      date: "15 de Enero, 2025",
      category: "Duelo y Sanación",
      readTime: "5 min de lectura",
      image: "/images/blog/duelo-mascota.jpg"
    },
    {
      id: 2,
      title: "Creando Memoriales Significativos: Ideas y Consejos",
      excerpt: "Descubre diferentes formas de honrar la memoria de tu mascota y crear un memorial que capture su esencia única.",
      date: "10 de Enero, 2025",
      category: "Memoriales",
      readTime: "7 min de lectura",
      image: "/images/blog/memorial-ideas.jpg"
    },
    {
      id: 3,
      title: "El Poder Sanador de Compartir Historias de Mascotas",
      excerpt: "Por qué compartir los recuerdos de nuestras mascotas puede ser una parte importante del proceso de sanación.",
      date: "5 de Enero, 2025",
      category: "Comunidad",
      readTime: "4 min de lectura",
      image: "/images/blog/compartir-historias.jpg"
    },
    {
      id: 4,
      title: "Rituales de Despedida: Honrando a Nuestros Compañeros",
      excerpt: "Diferentes rituales y ceremonias que pueden ayudarte a despedirte de tu mascota de manera significativa.",
      date: "28 de Diciembre, 2024",
      category: "Rituales",
      readTime: "6 min de lectura",
      image: "/images/blog/rituales-despedida.jpg"
    },
    {
      id: 5,
      title: "Preservando Recuerdos: Fotografías y Memorabilia",
      excerpt: "Consejos para organizar y preservar las fotos y objetos especiales de tu mascota para las generaciones futuras.",
      date: "20 de Diciembre, 2024",
      category: "Preservación",
      readTime: "5 min de lectura",
      image: "/images/blog/preservar-recuerdos.jpg"
    },
    {
      id: 6,
      title: "Cuando los Niños Pierden una Mascota: Guía para Padres",
      excerpt: "Cómo ayudar a los niños a procesar la pérdida de una mascota y convertirla en una experiencia de aprendizaje.",
      date: "15 de Diciembre, 2024",
      category: "Familia",
      readTime: "8 min de lectura",
      image: "/images/blog/ninos-duelo.jpg"
    }
  ]

  const handleCategoryFilter = (category) => {
    setSelectedCategory(category)
  }

  const filteredPosts = selectedCategory === "Todos" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory)

  const categories = ["Todos", "Duelo y Sanación", "Memoriales", "Comunidad", "Rituales", "Preservación", "Familia"]

  return (
    <main id="main-content" className="blog">
      <SEO 
        title="Blog - Pet Memorial Park"
        description="Lee nuestros artículos sobre duelo de mascotas, creación de memoriales, y consejos para honrar la memoria de tu compañero."
        keywords="blog, duelo mascotas, memoriales, consejos, historias, comunidad"
        url="https://pet-memorial-park-2024.web.app/blog"
      />
      
      <div className="container">
        <div className="blog-header">
          <h1>Blog de Pet Memorial Park</h1>
          <p>Artículos, consejos y recursos para ayudarte en el proceso de honrar y recordar a tu mascota</p>
        </div>

        <div className="blog-filters">
          <h3>Categorías</h3>
          <div className="category-buttons">
            {categories.map((category) => (
              <button 
                key={category} 
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => handleCategoryFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="blog-grid">
          {filteredPosts.map((post) => (
            <article key={post.id} className="blog-card">
              <div className="blog-image">
                <img 
                  src={post.image} 
                  alt={post.title}
                  onError={(e) => {
                    e.target.src = '/images/default-blog.svg'
                  }}
                />
                <div className="blog-category">{post.category}</div>
              </div>
              
              <div className="blog-content">
                <div className="blog-meta">
                  <span className="blog-date">{post.date}</span>
                  <span className="blog-read-time">{post.readTime}</span>
                </div>
                
                <h2 className="blog-title">{post.title}</h2>
                <p className="blog-excerpt">{post.excerpt}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="blog-resources">
          <h2>Recursos Adicionales</h2>
          <div className="resource-cards">
            <div className="resource-card">
              <h3>Guías de Duelo</h3>
              <p>Recursos profesionales para ayudarte en el proceso de duelo</p>
              <a href="/grief-support" className="resource-link">Ver Recursos</a>
            </div>
            <div className="resource-card">
              <h3>Comunidad</h3>
              <p>Conecta con otros que han pasado por experiencias similares</p>
              <a href="/community" className="resource-link">Unirse</a>
            </div>
            <div className="resource-card">
              <h3>Centro de Ayuda</h3>
              <p>Encuentra respuestas a tus preguntas sobre nuestra plataforma</p>
              <a href="/help-center" className="resource-link">Obtener Ayuda</a>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Blog