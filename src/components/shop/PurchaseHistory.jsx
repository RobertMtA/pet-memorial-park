import React, { useState, useEffect } from 'react'
import { useAuth } from '../auth/AuthContext'
import { getUserOrders } from '../../lib/supabase'
import { FaClipboardList, FaLock, FaSpinner, FaExclamationTriangle, FaShoppingCart, FaClock, FaSync, FaCheckCircle, FaTimes, FaDollarSign, FaBox, FaHeart, FaFeatherAlt } from 'react-icons/fa'
import AngelPetMemorial from '../animations/AngelPetMemorial'
import './PurchaseHistory.css'

const PurchaseHistory = () => {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchUserOrders = async () => {
      if (!user) {
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        const { data, error } = await getUserOrders(user.id)
        
        if (error) {
          setError('Error al cargar el historial de compras')
          console.error('Error fetching orders:', error)
        } else {
          setOrders(data || [])
        }
      } catch (err) {
        setError('Error al cargar el historial de compras')
        console.error('Error:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchUserOrders()
  }, [user])

  const getStatusText = (status) => {
    const statusMap = {
      'pending': 'Pendiente',
      'processing': 'Procesando',
      'completed': 'Completado',
      'cancelled': 'Cancelado',
      'refunded': 'Reembolsado'
    }
    return statusMap[status] || status
  }

  const getStatusIcon = (status) => {
    const iconMap = {
      'pending': <FaClock />,
      'processing': <FaSync />,
      'completed': <FaCheckCircle />,
      'cancelled': <FaTimes />,
      'refunded': <FaDollarSign />
    }
    return iconMap[status] || <FaBox />
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (!user) {
    return (
      <div className="purchase-history">
        <div className="auth-required">
          <div className="auth-icon"><FaLock /></div>
          <h3>Inicia sesión para ver tu historial</h3>
          <p>Necesitas iniciar sesión para ver tus productos comprados</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="purchase-history">
        <div className="loading-state">
          <div className="loading-spinner"><FaSpinner /></div>
          <p>Cargando historial de compras...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="purchase-history">
        <div className="error-state">
          <div className="error-icon"><FaExclamationTriangle /></div>
          <h3>Error al cargar el historial</h3>
          <p>{error}</p>
        </div>
      </div>
    )
  }

  if (orders.length === 0) {
    return (
      <div className="purchase-history">
        <div className="empty-history">
          <div className="empty-icon"><FaShoppingCart /></div>
          <h3>No tienes compras aún</h3>
          <p>Cuando realices tu primera compra, aparecerá aquí tu historial</p>
        </div>
      </div>
    )
  }

  return (
    <div className="purchase-history">
      <div className="history-header">
        <h2><FaClipboardList /> Mi Historial de Compras</h2>
        <p>Aquí puedes ver todos los productos que has comprado</p>
      </div>

      {/* Cementerio Virtual Section */}
      <div className="virtual-cemetery-section">
        <div className="cemetery-header">
          <h3><FaFeatherAlt /> 🌹 Cementerio Virtual 🌹</h3>
          <p>Honra la memoria de tus mascotas con estos memoriales angelicales</p>
        </div>
        
        <div className="angel-memorials-grid">
          <AngelPetMemorial
            petType="puppy"
            petName="Max"
            size="medium"
            layout="centered"
            message="Siempre en nuestros corazones"
            glowColor="#ffd700"
            petColor="#8B4513"
          />
          
          <AngelPetMemorial
            petType="kitten"
            petName="Luna"
            size="medium"
            layout="wings-behind"
            message="Tu ronroneo vive en nuestros recuerdos"
            glowColor="#87CEEB"
            petColor="#696969"
          />
          
          <AngelPetMemorial
            petType="bunny"
            petName="Coco"
            size="medium"
            layout="wings-above"
            message="Saltando entre las nubes"
            glowColor="#FFB6C1"
            petColor="#F5DEB3"
          />
          
          <AngelPetMemorial
            petType="bird"
            petName="Pío"
            size="medium"
            layout="centered"
            message="Volando libre en el cielo"
            glowColor="#98FB98"
            petColor="#FF6347"
          />
        </div>
        
        <div className="cemetery-message">
          <p><FaHeart /> Cada mascota que nos deja se convierte en un ángel guardián que cuida de nosotros desde el cielo</p>
        </div>
      </div>

      <div className="orders-list">
        {orders.map(order => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <div className="order-info">
                <h3 className="order-number">Pedido #{order.id.slice(-8)}</h3>
                <p className="order-date">{formatDate(order.created_at)}</p>
              </div>
              <div className="order-status">
                <span className={`status-badge status-${order.status}`}>
                  {getStatusIcon(order.status)} {getStatusText(order.status)}
                </span>
              </div>
            </div>

            <div className="order-items">
              {order.order_items?.map(item => (
                <div key={item.id} className="order-item">
                  <div className="item-image">
                    {item.products?.image_url ? (
                      <img src={item.products.image_url} alt={item.products.name} />
                    ) : (
                      <div className="placeholder-image">📦</div>
                    )}
                  </div>
                  <div className="item-details">
                    <h4 className="item-name">{item.products?.name}</h4>
                    <p className="item-description">{item.products?.description}</p>
                    <div className="item-meta">
                      <span className="item-quantity">Cantidad: {item.quantity}</span>
                      <span className="item-price">${item.unit_price?.toFixed(2)} c/u</span>
                    </div>
                  </div>
                  <div className="item-total">
                    <span className="total-price">${(item.quantity * item.unit_price)?.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="order-footer">
              <div className="order-total">
                <strong>Total: ${order.total_amount?.toFixed(2)}</strong>
              </div>
              {order.payment_method && (
                <div className="payment-method">
                  Método de pago: {order.payment_method}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PurchaseHistory