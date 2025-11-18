import React, { useState, useEffect } from 'react'
import { useAuth } from './auth/AuthContext'
import { 
  getMemorialItems, 
  getAvailableMemorialProducts, 
  applyProductToMemorial, 
  removeMemorialItem,
  updateMemorialItemPosition 
} from '../lib/supabase'
import './MemorialItems.css'

const MemorialItems = ({ memorialId, isOwner = false }) => {
  const { user } = useAuth()
  const [memorialItems, setMemorialItems] = useState([])
  const [availableProducts, setAvailableProducts] = useState([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadMemorialItems()
    if (isOwner && user) {
      loadAvailableProducts()
    }
  }, [memorialId, isOwner, user])

  const loadMemorialItems = async () => {
    try {
      const { data, error } = await getMemorialItems(memorialId)
      if (error) {
        // Si la tabla no existe, mostrar mensaje informativo en lugar de error
        if (error.code === 'PGRST205') {
          console.info('Memorial items feature not yet available - tables not created')
          setMemorialItems([])
          return
        }
        throw error
      }
      setMemorialItems(data || [])
    } catch (err) {
      console.error('Error loading memorial items:', err)
      setError('Error al cargar los artículos del memorial')
    } finally {
      setLoading(false)
    }
  }

  const loadAvailableProducts = async () => {
    try {
      const { data, error } = await getAvailableMemorialProducts(user.id)
      if (error) {
        // Si la tabla/vista no existe, no mostrar productos disponibles
        if (error.code === 'PGRST205') {
          console.info('Available memorial products feature not yet available - tables not created')
          setAvailableProducts([])
          return
        }
        throw error
      }
      setAvailableProducts(data || [])
    } catch (err) {
      console.error('Error loading available products:', err)
      // No establecer error aquí para no bloquear la UI
      setAvailableProducts([])
    }
  }

  const handleApplyProduct = async (orderItemId) => {
    try {
      setLoading(true)
      const { error } = await applyProductToMemorial(memorialId, orderItemId)
      if (error) throw error
      
      await loadMemorialItems()
      await loadAvailableProducts()
      setShowAddModal(false)
    } catch (err) {
      console.error('Error applying product:', err)
      setError('Error al aplicar el producto al memorial')
    } finally {
      setLoading(false)
    }
  }

  const handleRemoveItem = async (memorialItemId) => {
    if (!window.confirm('¿Estás seguro de que quieres quitar este artículo del memorial?')) {
      return
    }

    try {
      setLoading(true)
      const { error } = await removeMemorialItem(memorialItemId)
      if (error) throw error
      
      await loadMemorialItems()
      await loadAvailableProducts()
    } catch (err) {
      console.error('Error removing item:', err)
      setError('Error al quitar el artículo del memorial')
    } finally {
      setLoading(false)
    }
  }

  const getCategoryIcon = (category) => {
    const icons = {
      'lapidas': '🪦',
      'flores': '🌸',
      'accesorios': '🎗️',
      'servicios': '⚙️'
    }
    return icons[category] || '📦'
  }

  const getCategoryName = (category) => {
    const names = {
      'lapidas': 'Lápidas',
      'flores': 'Flores',
      'accesorios': 'Accesorios',
      'servicios': 'Servicios'
    }
    return names[category] || category
  }

  if (loading && memorialItems.length === 0) {
    return <div className="memorial-items-loading">Cargando artículos...</div>
  }

  return (
    <div className="memorial-items">
      <div className="memorial-items-header">
        <h3>Artículos del Memorial</h3>
        {isOwner && availableProducts.length > 0 && (
          <button 
            className="add-item-btn"
            onClick={() => setShowAddModal(true)}
          >
            + Agregar Artículo
          </button>
        )}
      </div>

      {error && (
        <div className="error-message">
          {error}
          <button onClick={() => setError(null)}>×</button>
        </div>
      )}

      {memorialItems.length === 0 ? (
        <div className="no-items">
          <p>No hay artículos aplicados a este memorial.</p>
          {isOwner && availableProducts.length > 0 && (
            <p>Puedes agregar artículos que hayas comprado en la tienda.</p>
          )}
        </div>
      ) : (
        <div className="memorial-items-grid">
          {memorialItems.map((item) => (
            <div key={item.id} className="memorial-item">
              <div className="item-image">
                {item.product_image_url ? (
                  <img src={item.product_image_url} alt={item.product_name} />
                ) : (
                  <div className="item-placeholder">
                    {getCategoryIcon(item.product_category)}
                  </div>
                )}
              </div>
              <div className="item-info">
                <h4>{item.product_name}</h4>
                <span className="item-category">
                  {getCategoryName(item.product_category)}
                </span>
                <span className="item-date">
                  Aplicado el {new Date(item.applied_at).toLocaleDateString()}
                </span>
              </div>
              {isOwner && (
                <button 
                  className="remove-item-btn"
                  onClick={() => handleRemoveItem(item.id)}
                  title="Quitar artículo"
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Modal para agregar artículos */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Agregar Artículo al Memorial</h3>
              <button 
                className="modal-close"
                onClick={() => setShowAddModal(false)}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              {availableProducts.length === 0 ? (
                <p>No tienes productos disponibles para aplicar. Compra artículos en la tienda primero.</p>
              ) : (
                <div className="available-products">
                  {availableProducts.map((product) => (
                    <div key={product.order_item_id} className="available-product">
                      <div className="product-image">
                        {product.product_image_url ? (
                          <img src={product.product_image_url} alt={product.product_name} />
                        ) : (
                          <div className="product-placeholder">
                            {getCategoryIcon(product.product_category)}
                          </div>
                        )}
                      </div>
                      <div className="product-info">
                        <h4>{product.product_name}</h4>
                        <p>{product.product_description}</p>
                        <span className="product-category">
                          {getCategoryName(product.product_category)}
                        </span>
                        <span className="available-count">
                          Disponibles: {product.available_count}
                        </span>
                      </div>
                      <button 
                        className="apply-product-btn"
                        onClick={() => handleApplyProduct(product.order_item_id)}
                        disabled={loading}
                      >
                        Aplicar
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default MemorialItems