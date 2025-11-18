import React, { useState, useEffect } from 'react'
import { getMemorialGifts } from '../../lib/supabase'
import { FaHeart, FaGift, FaSeedling, FaFire, FaImage, FaStar } from 'react-icons/fa'
import './MemorialGifts.css'

const MemorialGifts = ({ memorialId }) => {
  const [gifts, setGifts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (memorialId) {
      loadGifts()
    }
  }, [memorialId])

  const loadGifts = async () => {
    try {
      setLoading(true)
      const { data: giftsData, error } = await getMemorialGifts(memorialId)
      if (error) {
        console.error('Error loading gifts:', error)
        setError('Error al cargar los regalos')
        return
      }
      setGifts(giftsData || [])
    } catch (err) {
      console.error('Error loading gifts:', err)
      setError('Error al cargar los regalos')
    } finally {
      setLoading(false)
    }
  }

  const getGiftIcon = (gift) => {
    // Si el regalo tiene una imagen de producto, la mostramos
    if (gift.product_image_url) {
      return (
        <img 
          src={gift.product_image_url} 
          alt={gift.product_name}
          className="gift-product-image"
          onError={(e) => {
            // Si la imagen no se puede cargar, mostrar icono por defecto
            e.target.style.display = 'none'
            e.target.nextSibling.style.display = 'inline-block'
          }}
        />
      )
    }
    
    // Fallback a iconos FontAwesome si no hay imagen
    const name = gift.product_name.toLowerCase()
    if (name.includes('rosa') || name.includes('flor') || name.includes('ramo') || name.includes('girasol') || name.includes('lirio')) {
      return <FaSeedling className="gift-type-icon flower" />
    } else if (name.includes('vela')) {
      return <FaFire className="gift-type-icon candle" />
    } else if (name.includes('marco') || name.includes('foto')) {
      return <FaImage className="gift-type-icon frame" />
    } else if (name.includes('placa') || name.includes('collar')) {
      return <FaStar className="gift-type-icon accessory" />
    } else {
      return <FaGift className="gift-type-icon default" />
    }
  }

  const getGiftCategory = (productName) => {
    const name = productName.toLowerCase()
    if (name.includes('rosa') || name.includes('flor') || name.includes('ramo') || name.includes('girasol') || name.includes('lirio')) {
      return 'flores'
    } else if (name.includes('vela') || name.includes('marco') || name.includes('placa') || name.includes('collar')) {
      return 'accesorios'
    } else {
      return 'otros'
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  const groupGiftsByCategory = () => {
    // Asegurar que gifts sea un array antes de usar reduce
    if (!Array.isArray(gifts)) {
      return { flores: [], accesorios: [], otros: [] }
    }

    const grouped = gifts.reduce((acc, gift) => {
      const category = getGiftCategory(gift.product_name)
      if (!acc[category]) {
        acc[category] = []
      }
      acc[category].push(gift)
      return acc
    }, {})

    return grouped
  }

  if (loading) {
    return (
      <div className="memorial-gifts-loading">
        <div className="loading-spinner"></div>
        <p>Cargando regalos...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="memorial-gifts-error">
        <p>{error}</p>
      </div>
    )
  }

  if (!Array.isArray(gifts) || gifts.length === 0) {
    return (
      <div className="memorial-gifts">
        {/* Información sobre regalos virtuales */}
        <div className="virtual-gifts-info">
          <div className="info-content">
            <FaGift className="info-icon" />
            <div className="info-text">
              <h3>Regalos Virtuales Conmemorativos</h3>
              <p>Los regalos mostrados aquí son tributos virtuales y simbólicos enviados con amor. No son productos físicos, sino gestos digitales de cariño y recuerdo hacia tu mascota.</p>
            </div>
          </div>
        </div>
        
        <div className="memorial-gifts-empty">
          <FaHeart className="empty-icon" />
          <p>Aún no hay regalos virtuales en este memorial</p>
          <p className="empty-subtitle">Sé el primero en enviar flores virtuales o un elemento conmemorativo simbólico</p>
        </div>
      </div>
    )
  }

  const groupedGifts = groupGiftsByCategory()

  return (
    <div className="memorial-gifts">
      {/* Información sobre regalos virtuales */}
      <div className="virtual-gifts-info">
        <div className="info-content">
          <FaGift className="info-icon" />
          <div className="info-text">
            <h3>Regalos Virtuales Conmemorativos</h3>
            <p>Los regalos mostrados aquí son tributos virtuales y simbólicos enviados con amor. No son productos físicos, sino gestos digitales de cariño y recuerdo hacia tu mascota.</p>
          </div>
        </div>
      </div>

      {/* Flores Dejadas */}
      {groupedGifts.flores && groupedGifts.flores.length > 0 && (
        <div className="gifts-section">
          <h3 className="section-title">
            <FaSeedling className="section-icon" />
            Flores Virtuales Dejadas ({groupedGifts.flores.length})
          </h3>
          <div className="gifts-grid">
            {groupedGifts.flores.map((gift) => (
              <div key={gift.id} className="gift-card flower-gift">
                <div className="gift-header">
                  {getGiftIcon(gift)}
                  <h4 className="gift-name">{gift.product_name}</h4>
                </div>
                <div className="gift-message">
                  <p>"{gift.message}"</p>
                </div>
                <div className="gift-footer">
                  <span className="gift-sender">- {gift.sender_name}</span>
                  <span className="gift-date">{formatDate(gift.created_at)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Elementos del Memorial */}
      {groupedGifts.accesorios && groupedGifts.accesorios.length > 0 && (
        <div className="gifts-section">
          <h3 className="section-title">
            <FaGift className="section-icon" />
            Elementos Virtuales del Memorial ({groupedGifts.accesorios.length})
          </h3>
          <div className="gifts-list">
            {groupedGifts.accesorios.map((gift) => (
              <div key={gift.id} className="gift-item memorial-item">
                <div className="item-header">
                  <div className="item-info">
                    {getGiftIcon(gift)}
                    <div className="item-details">
                      <h4 className="item-name">{gift.product_name}</h4>
                      <span className="item-category">{getGiftCategory(gift.product_name)}</span>
                    </div>
                  </div>
                </div>
                <div className="item-message">
                  <p>"{gift.message}"</p>
                </div>
                <div className="item-footer">
                  <span className="item-sender">- {gift.sender_name}</span>
                  <span className="item-date">{formatDate(gift.created_at)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Otros Regalos */}
      {groupedGifts.otros && groupedGifts.otros.length > 0 && (
        <div className="gifts-section">
          <h3 className="section-title">
            <FaHeart className="section-icon" />
            Otros Regalos Virtuales ({groupedGifts.otros.length})
          </h3>
          <div className="gifts-grid">
            {groupedGifts.otros.map((gift) => (
              <div key={gift.id} className="gift-card other-gift">
                <div className="gift-header">
                  {getGiftIcon(gift)}
                  <h4 className="gift-name">{gift.product_name}</h4>
                </div>
                <div className="gift-message">
                  <p>"{gift.message}"</p>
                </div>
                <div className="gift-footer">
                  <span className="gift-sender">- {gift.sender_name}</span>
                  <span className="gift-date">{formatDate(gift.created_at)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default MemorialGifts