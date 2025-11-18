import React, { useState } from 'react'
import SEO from '../common/SEO'
import { FaChevronDown, FaChevronUp } from 'react-icons/fa'
import './FAQ.css'

const FAQ = () => {
  const [openItems, setOpenItems] = useState({})

  const toggleItem = (index) => {
    setOpenItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }))
  }

  const faqData = [
    {
      category: "Creación de Memoriales",
      questions: [
        {
          question: "¿Cómo creo un memorial para mi mascota?",
          answer: "Para crear un memorial, regístrate en nuestra plataforma y haz clic en 'Crear Memorial'. Podrás subir fotos, escribir historias y personalizar el memorial con lápidas y flores virtuales."
        },
        {
          question: "¿Puedo crear múltiples memoriales?",
          answer: "Sí, puedes crear tantos memoriales como necesites. Cada mascota puede tener su propio espacio especial en nuestro cementerio virtual."
        },
        {
          question: "¿Hay límite en el número de fotos que puedo subir?",
          answer: "Actualmente no hay límite en el número de fotos. Te recomendamos usar imágenes de buena calidad para crear un memorial hermoso."
        }
      ]
    },
    {
      category: "Cuenta y Perfil",
      questions: [
        {
          question: "¿Es gratuito crear una cuenta?",
          answer: "Sí, crear una cuenta y un memorial básico es completamente gratuito. Ofrecemos elementos premium opcionales en nuestra tienda."
        },
        {
          question: "¿Cómo cambio mi contraseña?",
          answer: "Ve a tu perfil y selecciona 'Cambiar contraseña'. También puedes usar la opción 'Olvidé mi contraseña' en la página de inicio de sesión."
        },
        {
          question: "¿Puedo eliminar mi cuenta?",
          answer: "Sí, puedes eliminar tu cuenta contactando a nuestro soporte. Ten en cuenta que esto eliminará permanentemente todos tus memoriales."
        }
      ]
    },
    {
      category: "Tienda y Pagos",
      questions: [
        {
          question: "¿Qué métodos de pago aceptan?",
          answer: "Aceptamos tarjetas de crédito, débito y MercadoPago para mayor comodidad y seguridad en tus compras."
        },
        {
          question: "¿Los productos son físicos o virtuales?",
          answer: "Todos nuestros productos son virtuales: lápidas, flores y elementos decorativos que aparecen en el memorial digital de tu mascota."
        },
        {
          question: "¿Puedo obtener un reembolso?",
          answer: "Ofrecemos reembolsos dentro de los primeros 7 días de la compra si no estás satisfecho con tu compra."
        }
      ]
    },
    {
      category: "Privacidad y Seguridad",
      questions: [
        {
          question: "¿Mis memoriales son privados?",
          answer: "Por defecto, los memoriales son públicos para que otros puedan visitarlos y dejar flores. Puedes configurar la privacidad en la configuración del memorial."
        },
        {
          question: "¿Cómo protegen mis datos personales?",
          answer: "Tomamos la privacidad muy en serio. Lee nuestra Política de Privacidad para conocer cómo protegemos y usamos tu información."
        },
        {
          question: "¿Puedo reportar contenido inapropiado?",
          answer: "Sí, tenemos un sistema de reportes. Si encuentras contenido inapropiado, puedes reportarlo y nuestro equipo lo revisará."
        }
      ]
    },
    {
      category: "Soporte Técnico",
      questions: [
        {
          question: "No puedo subir fotos, ¿qué hago?",
          answer: "Verifica que las imágenes sean menores a 10MB y en formato JPG, PNG o GIF. Si el problema persiste, contacta a soporte."
        },
        {
          question: "El sitio no carga correctamente",
          answer: "Intenta refrescar la página o limpiar la caché de tu navegador. Si el problema continúa, verifica tu conexión a internet."
        },
        {
          question: "¿Cómo contacto al soporte técnico?",
          answer: "Puedes contactarnos a través de la página de contacto o enviando un email a soporte@petmemorialpark.com"
        }
      ]
    }
  ]

  return (
    <main id="main-content" className="faq">
      <SEO 
        title="Preguntas Frecuentes - Pet Memorial Park"
        description="Encuentra respuestas a las preguntas más comunes sobre Pet Memorial Park, memoriales de mascotas y nuestros servicios."
        keywords="preguntas frecuentes, FAQ, ayuda, memorial mascotas, soporte"
        url="https://pet-memorial-park-2024.web.app/faq"
      />
      
      <div className="container">
        <div className="faq-header">
          <h1>Preguntas Frecuentes</h1>
          <p>Encuentra respuestas rápidas a las preguntas más comunes sobre Pet Memorial Park</p>
        </div>

        <div className="faq-content">
          {faqData.map((category, categoryIndex) => (
            <div key={categoryIndex} className="faq-category">
              <h2>{category.category}</h2>
              <div className="faq-items">
                {category.questions.map((item, itemIndex) => {
                  const uniqueIndex = `${categoryIndex}-${itemIndex}`
                  const isOpen = openItems[uniqueIndex]
                  
                  return (
                    <div key={itemIndex} className="faq-item">
                      <button 
                        className="faq-question"
                        onClick={() => toggleItem(uniqueIndex)}
                        aria-expanded={isOpen}
                      >
                        <span>{item.question}</span>
                        {isOpen ? <FaChevronUp /> : <FaChevronDown />}
                      </button>
                      {isOpen && (
                        <div className="faq-answer">
                          <p>{item.answer}</p>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="faq-contact">
          <h2>¿No encontraste tu respuesta?</h2>
          <p>Si tienes una pregunta que no está aquí, no dudes en contactarnos. Estamos aquí para ayudarte.</p>
          <div className="contact-options">
            <a href="/contact" className="btn btn-primary">Contactar Soporte</a>
            <a href="/help-center" className="btn btn-outline">Centro de Ayuda</a>
          </div>
        </div>
      </div>
    </main>
  )
}

export default FAQ