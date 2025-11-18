import React, { useState, useEffect } from 'react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../auth/AuthContext'
import { Link } from 'react-router-dom'
import mercadoPagoService from '../services/mercadopago'
import { getMemorials, addMemorialGift } from '../../lib/supabase'
import { 
  FaShoppingCart, 
  FaTrash, 
  FaPlus, 
  FaMinus, 
  FaArrowLeft, 
  FaCreditCard,
  FaExclamationTriangle,
  FaUser,
  FaEnvelope,
  FaHeart,
  FaGift
} from 'react-icons/fa'
import './Cart.css'

const Cart = () => {
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    getCartTotal, 
    getCartItemsCount 
  } = useCart()
  const { user } = useAuth()

  // Estado para datos del comprador invitado
  const [guestBuyer, setGuestBuyer] = useState({
    name: '',
    email: '',
    phone: ''
  })
  const [showGuestForm, setShowGuestForm] = useState(false)
  
  // Estado para regalo del memorial
  const [giftData, setGiftData] = useState({
    isGift: false,
    memorialId: '',
    message: '',
    senderName: ''
  })
  const [memorials, setMemorials] = useState([])
  const [showGiftForm, setShowGiftForm] = useState(false)

  // Cargar memoriales disponibles
  useEffect(() => {
    const loadMemorials = async () => {
      try {
        const { data, error } = await getMemorials()
        if (!error && data) {
          setMemorials(data)
        }
      } catch (error) {
        console.error('Error loading memorials:', error)
      }
    }
    loadMemorials()
  }, [])

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId)
    } else {
      updateQuantity(productId, newQuantity)
    }
  }

  const handleDirectPayment = async () => {
    // Validar si es un regalo y los campos requeridos
    if (giftData.isGift) {
      if (!giftData.memorialId || !giftData.message.trim() || !giftData.senderName.trim()) {
        alert('Por favor, completa todos los campos del regalo: memorial, mensaje y tu nombre')
        setShowGiftForm(true)
        return
      }
    }

    // Validar datos del comprador
    let buyerData = null
    
    if (user) {
      // Usuario autenticado
      buyerData = {
        email: user.email,
        name: user.displayName || user.user_metadata?.full_name || 'Usuario'
      }
    } else {
      // Comprador invitado - validar formulario
      if (!guestBuyer.name.trim() || !guestBuyer.email.trim()) {
        alert('Por favor, completa todos los campos requeridos')
        setShowGuestForm(true)
        return
      }
      
      // Validar email básico
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(guestBuyer.email)) {
        alert('Por favor, ingresa un email válido')
        return
      }
      
      buyerData = {
        email: guestBuyer.email,
        name: guestBuyer.name,
        phone: guestBuyer.phone
      }
    }

    try {
      // Si es un regalo, guardar en la base de datos antes del pago
      if (giftData.isGift) {
        for (const item of cartItems) {
          const giftItem = {
            memorial_id: giftData.memorialId,
            product_name: item.name,
            product_category: item.category || 'general',
            product_image: item.image || null,
            quantity: item.quantity,
            price: parseFloat(item.price),
            message: giftData.message.trim(),
            sender_name: giftData.senderName.trim(),
            sender_email: buyerData.email
          }
          
          const { error } = await addMemorialGift(giftItem)
          if (error) {
            console.error('Error saving gift:', error)
            alert('Error al guardar el regalo. Por favor, inténtalo de nuevo.')
            return
          }
        }
        
        // Mostrar mensaje de éxito y limpiar carrito
        alert('🎁 ¡Regalo enviado exitosamente!\n\nTu regalo y mensaje han sido añadidos al memorial.')
        clearCart()
        setGiftData({
          isGift: false,
          memorialId: '',
          message: '',
          senderName: ''
        })
        setShowGiftForm(false)
        return
      }

      // Proceso normal de pago (no es regalo)
      const items = cartItems.map(item => ({
        title: item.name,
        quantity: item.quantity,
        unit_price: parseFloat(item.price),
        currency_id: 'ARS'
      }))

      const preferenceData = {
        items,
        payer: buyerData,
        back_urls: {
          success: `${window.location.origin}/payment-success`,
          failure: `${window.location.origin}/payment-failure`,
          pending: `${window.location.origin}/payment-pending`
        },
        auto_return: 'approved'
      }

      const preference = await mercadoPagoService.createPreference(preferenceData)
      
      if (preference && preference.init_point) {
        window.open(preference.init_point, '_blank')
      } else {
        throw new Error('No se pudo crear la preferencia de pago')
      }
    } catch (error) {
      console.error('Error al procesar el pago:', error)
      alert('Error al procesar el pago. Por favor, intenta nuevamente.')
    }
  }

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="cart-header">
            <h1><FaShoppingCart /> Mi Carrito</h1>
          </div>
          
          <div className="empty-cart">
            <div className="empty-cart-icon">
              <FaShoppingCart />
            </div>
            <h2>Tu carrito está vacío</h2>
            <p>¡Agrega algunos productos especiales para honrar la memoria de tu mascota!</p>
            <Link to="/shop" className="btn btn-primary">
              <FaArrowLeft /> Ir a la Tienda
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1><FaShoppingCart /> Mi Carrito</h1>
          <p>Tienes {getCartItemsCount()} productos en tu carrito</p>
        </div>

        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <div className="item-image">
                  <img 
                    src={item.image || '/images/products/default-product.jpg'} 
                    alt={item.name}
                    onError={(e) => {
                      e.target.src = '/images/products/default-product.jpg'
                    }}
                  />
                </div>
                
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p className="item-description">{item.description}</p>
                  <p className="item-price">${item.price}</p>
                </div>
                
                <div className="item-quantity">
                  <button 
                    className="quantity-btn"
                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                  >
                    <FaMinus />
                  </button>
                  <span className="quantity">{item.quantity}</span>
                  <button 
                    className="quantity-btn"
                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                  >
                    <FaPlus />
                  </button>
                </div>
                
                <div className="item-total">
                  <p>${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                
                <button 
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                  title="Eliminar producto"
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>

          {/* Gift Form Section */}
          <div className="gift-section">
            <div className="gift-toggle">
              <label className="gift-checkbox">
                <input
                  type="checkbox"
                  checked={giftData.isGift}
                  onChange={(e) => {
                    setGiftData({...giftData, isGift: e.target.checked})
                    if (e.target.checked) {
                      setShowGiftForm(true)
                    } else {
                      setShowGiftForm(false)
                    }
                  }}
                />
                <FaGift className="gift-icon" />
                <span>Enviar como regalo virtual a un memorial</span>
              </label>
            </div>

            {showGiftForm && giftData.isGift && (
              <div className="gift-form">
                <h4><FaHeart /> Detalles del Regalo Virtual</h4>
                
                <div className="form-group">
                  <label>Seleccionar Memorial *</label>
                  <select
                    className="form-control"
                    value={giftData.memorialId}
                    onChange={(e) => setGiftData({...giftData, memorialId: e.target.value})}
                    required
                  >
                    <option value="">Selecciona un memorial...</option>
                    {memorials.map(memorial => (
                      <option key={memorial.id} value={memorial.id}>
                        {memorial.pet_name} - {memorial.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Tu nombre *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={giftData.senderName}
                    onChange={(e) => setGiftData({...giftData, senderName: e.target.value})}
                    placeholder="Tu nombre completo"
                    required
                    maxLength={100}
                  />
                </div>

                <div className="form-group">
                  <label>Mensaje personalizado *</label>
                  <textarea
                    className="form-control"
                    value={giftData.message}
                    onChange={(e) => setGiftData({...giftData, message: e.target.value})}
                    placeholder="Escribe un mensaje de condolencias o recuerdo especial..."
                    required
                    maxLength={500}
                    rows={4}
                  />
                  <div className="char-count">
                    {giftData.message.length}/500
                  </div>
                </div>

                <div className="gift-info">
                  <p><FaHeart /> Tu regalo virtual y mensaje aparecerán en el memorial seleccionado como un tributo simbólico</p>
                </div>
              </div>
            )}
          </div>

          <div className="cart-summary">
            <div className="summary-card">
              <h3>Resumen del Pedido</h3>
              
              <div className="summary-line">
                <span>Subtotal ({getCartItemsCount()} productos)</span>
                <span>${getCartTotal()?.toFixed(2)}</span>
              </div>
              
              <div className="summary-line">
                <span>Envío</span>
                <span>Gratis</span>
              </div>
              
              <hr />
              
              <div className="summary-total">
                <span>Total</span>
                <span>${getCartTotal()?.toFixed(2)}</span>
              </div>

              <div className="cart-actions">
                {user ? (
                  <button 
                    className="btn btn-primary checkout-btn"
                    onClick={handleDirectPayment}
                  >
                    <FaCreditCard /> Pagar con Mercado Pago
                  </button>
                ) : (
                  <div className="guest-checkout">
                    {!showGuestForm ? (
                      <div className="checkout-options">
                        <button 
                          className="btn btn-primary checkout-btn"
                          onClick={() => setShowGuestForm(true)}
                        >
                          <FaCreditCard /> Comprar como Invitado
                        </button>
                        <p className="or-divider">o</p>
                        <Link to="/login" className="btn btn-outline login-btn">
                          <FaUser /> Iniciar Sesión
                        </Link>
                      </div>
                    ) : (
                      <div className="guest-form">
                        <h4><FaUser /> Datos del Comprador</h4>
                        <div className="form-group">
                          <label>Nombre completo *</label>
                          <input
                            type="text"
                            className="form-control"
                            value={guestBuyer.name}
                            onChange={(e) => setGuestBuyer({...guestBuyer, name: e.target.value})}
                            placeholder="Tu nombre completo"
                            required
                          />
                        </div>
                        <div className="form-group">
                          <label>Email *</label>
                          <input
                            type="email"
                            className="form-control"
                            value={guestBuyer.email}
                            onChange={(e) => setGuestBuyer({...guestBuyer, email: e.target.value})}
                            placeholder="tu@email.com"
                            required
                          />
                        </div>
                        <div className="form-group">
                          <label>Teléfono (opcional)</label>
                          <input
                            type="tel"
                            className="form-control"
                            value={guestBuyer.phone}
                            onChange={(e) => setGuestBuyer({...guestBuyer, phone: e.target.value})}
                            placeholder="+54 9 11 1234-5678"
                          />
                        </div>
                        <div className="guest-form-actions">
                          <button 
                            className="btn btn-primary checkout-btn"
                            onClick={handleDirectPayment}
                          >
                            <FaCreditCard /> Pagar con Mercado Pago
                          </button>
                          <button 
                            className="btn btn-outline"
                            onClick={() => setShowGuestForm(false)}
                          >
                            Cancelar
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
                
                <button 
                  className="btn btn-outline clear-cart-btn"
                  onClick={clearCart}
                >
                  <FaTrash /> Vaciar Carrito
                </button>
                
                <Link to="/shop" className="btn btn-outline continue-shopping-btn">
                  <FaArrowLeft /> Seguir Comprando
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart