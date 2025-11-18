import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaShoppingCart, FaStore, FaTimes, FaPlus } from 'react-icons/fa'
import { useCart } from '../context/CartContext'
import { useProducts } from '../context/ProductContext'
import './MemorialShopButton.css'

const MemorialShopButton = ({ memorialId, memorialName }) => {
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const { products } = useProducts()
  const [showQuickShop, setShowQuickShop] = useState(false)

  // Filtrar productos relevantes para memoriales (flores, velas, accesorios)
  const memorialProducts = products.filter(product => 
    product.category === 'flowers' || 
    product.category === 'accessories' ||
    product.name.toLowerCase().includes('vela') ||
    product.name.toLowerCase().includes('flor')
  ).slice(0, 6) // Mostrar solo los primeros 6 productos

  const handleQuickAdd = (product) => {
    addToCart(product)
    // Mostrar notificación temporal
    const notification = document.createElement('div')
    notification.className = 'quick-add-notification'
    notification.textContent = `${product.name} añadido al carrito`
    document.body.appendChild(notification)
    
    setTimeout(() => {
      document.body.removeChild(notification)
    }, 3000)
  }

  const handleGoToShop = () => {
    navigate('/shop')
  }

  return (
    <div className="memorial-shop-section">
      <div className="shop-header">
        <h3>🌸 Honra su Memoria</h3>
        <p>Deja flores virtuales, velas y otros recuerdos especiales</p>
      </div>

      <div className="shop-actions">
        <button 
          className="quick-shop-btn"
          onClick={() => setShowQuickShop(!showQuickShop)}
        >
          <span className="btn-icon"><FaShoppingCart /></span>
          Compra Rápida
        </button>
        
        <button 
          className="full-shop-btn"
          onClick={handleGoToShop}
        >
          <span className="btn-icon"><FaStore /></span>
          Ver Tienda Completa
        </button>
      </div>

      {showQuickShop && (
        <div className="quick-shop-modal">
          <div className="quick-shop-content">
            <div className="quick-shop-header">
              <h4>Compra Rápida para {memorialName}</h4>
              <button 
                className="close-quick-shop"
                onClick={() => setShowQuickShop(false)}
              >
                <FaTimes />
              </button>
            </div>
            
            <div className="quick-products-grid">
              {memorialProducts.map(product => (
                <div key={product.id} className="quick-product-card">
                  <div className="quick-product-image">
                    <img src={product.image} alt={product.name} />
                  </div>
                  <div className="quick-product-info">
                    <h5>{product.name}</h5>
                    <p className="quick-product-price">${product.price}</p>
                    <button 
                      className="quick-add-btn"
                      onClick={() => handleQuickAdd(product)}
                    >
                      <FaPlus /> Añadir al Carrito
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="quick-shop-footer">
              <button 
                className="view-cart-btn"
                onClick={() => navigate('/cart')}
              >
                Ver Carrito
              </button>
              <button 
                className="continue-shopping-btn"
                onClick={handleGoToShop}
              >
                Ver Más Productos
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default MemorialShopButton