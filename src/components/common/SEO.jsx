import React from 'react'
import { Helmet } from 'react-helmet-async'

const SEO = ({ 
  title = "Pet Memorial Park - Cementerio Virtual para Mascotas",
  description = "Pet Memorial Park es un cementerio virtual donde puedes crear memoriales eternos para tus mascotas. Comparte fotos, recuerdos y mantén viva la memoria de tu compañero fiel para siempre.",
  keywords = "cementerio mascotas, memorial virtual, recuerdos mascotas, homenaje mascotas, cementerio virtual, pet memorial, mascotas fallecidas",
  image = "/logo-pet-memorial-park.png",
  url = "https://pet-memorial-park-2024.web.app",
  type = "website"
}) => {
  const fullTitle = title.includes("Pet Memorial Park") ? title : `${title} | Pet Memorial Park`
  const fullUrl = url.startsWith('http') ? url : `https://pet-memorial-park-2024.web.app${url}`

  return (
    <Helmet>
      {/* Título básico */}
      <title>{fullTitle}</title>
      
      {/* Meta tags básicos */}
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Pet Memorial Park" />
      <meta name="robots" content="index, follow" />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="Pet Memorial Park" />
      <meta property="og:locale" content="es_ES" />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={fullUrl} />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />
      
      {/* Canonical URL */}
      <link rel="canonical" href={fullUrl} />
      
      {/* Datos estructurados JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": type === "article" ? "Article" : "WebPage",
          "name": fullTitle,
          "description": description,
          "url": fullUrl,
          "image": image,
          "publisher": {
            "@type": "Organization",
            "name": "Pet Memorial Park",
            "logo": {
              "@type": "ImageObject",
              "url": "/logo-pet-memorial-park.png"
            }
          }
        })}
      </script>
    </Helmet>
  )
}

export default SEO