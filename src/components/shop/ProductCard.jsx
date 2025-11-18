import React from 'react'
import { useCart } from '../context/CartContext'
import { FaShoppingCart, FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa'
import './ProductCard.css'

const ProductCard = ({ product, onAddToCart, viewMode = 'grid' }) => {
  const handleAddToCart = () => {
    onAddToCart(product)
  }

  const getBadgeClass = (badge) => {
    if (!badge) return ''
    
    switch (badge.toLowerCase()) {
      case 'bestseller':
        return 'bestseller'
      case 'nuevo':
      case 'new':
        return 'new'
      case 'oferta':
      case 'sale':
        return 'sale'
      case 'premium':
        return 'premium'
      default:
        return 'default'
    }
  }

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={i} className="star" />)
    }
    
    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" className="star" />)
    }
    
    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FaRegStar key={`empty-${i}`} className="star empty" />)
    }
    
    return stars
  }

  return (
    <div className={`product-card ${viewMode === 'list' ? 'list-view' : ''}`}>
      {product.badge && (
        <span className={`product-badge ${getBadgeClass(product.badge)}`}>
          {product.badge}
        </span>
      )}
      
      <div className="product-image">
        {typeof product.image === 'string' && product.image.startsWith('/') ? (
          <img src={product.image} alt={product.name} />
        ) : (
          <div className="emoji-image" style={{ fontSize: '4rem' }}>
            {product.image}
          </div>
        )}
      </div>
      
      <div className="product-content">
        <div className="product-category">
          {product.category === 'tombstone' && '🪦 Lápidas'}
          {product.category === 'flowers' && '🌸 Flores'}
          {product.category === 'accessories' && '✨ Accesorios'}
        </div>
        
        <h3 className="product-name">{product.name}</h3>
        
        {product.description && (
          <p className="product-description">{product.description}</p>
        )}
        
        {product.rating && (
          <div className="product-rating">
            <div className="rating-stars">
              {renderStars(product.rating)}
            </div>
            <span className="rating-count">({product.reviews} reseñas)</span>
          </div>
        )}
        
        <div className="product-price">
          <span className="current-price">${product.price}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <>
              <span className="original-price">${product.originalPrice}</span>
              <span className="discount-percentage">
                -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
              </span>
            </>
          )}
        </div>
        
        <div className="product-actions">
          <button 
            className="product-btn add-to-cart-btn"
            onClick={handleAddToCart}
          >
            <FaShoppingCart /> Agregar al Carrito
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard