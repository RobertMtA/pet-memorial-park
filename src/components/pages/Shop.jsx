import React, { useState, useMemo, useEffect } from 'react'
import { useCart } from '../context/CartContext'
import { useProducts } from '../context/ProductContext'
import { useAuth } from '../auth/AuthContext'
import ProductCard from '../shop/ProductCard'
import PurchaseHistory from '../shop/PurchaseHistory'
import mercadoPagoService from '../services/mercadopago'
import { FaStore, FaShoppingCart, FaSearch, FaFilter, FaTh, FaList, FaClipboardList, FaStar, FaExclamationTriangle, FaLock } from 'react-icons/fa'
import '../shop/Shop.css'

const Shop = () => {
  const { addToCart, getCartItemsCount, getCartTotal, cartItems, clearCart } = useCart()
  const { products, categories, getProductsByCategory, searchProducts, loading, error } = useProducts()
  const { user } = useAuth()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [priceRange, setPriceRange] = useState('all')
  const [viewMode, setViewMode] = useState('grid')
  const [activeTab, setActiveTab] = useState('shop')

  // Manejar URLs de retorno de Mercado Pago
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const paymentStatus = urlParams.get('payment')
    
    if (paymentStatus) {
      switch (paymentStatus) {
        case 'success':
          alert('¡Pago exitoso! 🎉\n\nTu compra ha sido procesada correctamente.\nGracias por tu compra.')
          clearCart()
          break
        case 'failure':
          alert('❌ Pago fallido\n\nHubo un problema con tu pago.\nPor favor, inténtalo de nuevo.')
          break
        case 'pending':
          alert('⏳ Pago pendiente\n\nTu pago está siendo procesado.\nTe notificaremos cuando se complete.')
          break
      }
      
      // Limpiar el parámetro de la URL
      const newUrl = window.location.pathname
      window.history.replaceState({}, document.title, newUrl)
    }
  }, [clearCart])

  // Función para manejar el checkout con Mercado Pago
  const handleMercadoPagoCheckout = async () => {
    try {
      // Preparar los datos del pedido
      const orderData = {
        items: cartItems.map(item => ({
          title: item.name,
          quantity: item.quantity,
          unit_price: item.price,
          currency_id: 'USD'
        })),
        payer: {
          email: user?.email || 'cliente@petmemorial.com'
        },
        back_urls: {
          success: `${window.location.origin}/shop?payment=success`,
          failure: `${window.location.origin}/shop?payment=failure`,
          pending: `${window.location.origin}/shop?payment=pending`
        },
        auto_return: 'approved',
        notification_url: `${window.location.origin}/api/mercadopago/webhook`
      }

      // Procesar el pago usando el servicio de Mercado Pago
      const result = await mercadoPagoService.processPayment(orderData)
      
      if (result.success) {
        // Redirigir al usuario a Mercado Pago
        console.log('Redirigiendo a Mercado Pago:', result.payment_url)
        window.location.href = result.payment_url
        
        // Nota: El carrito se limpiará cuando el usuario regrese exitosamente
        // desde las URLs de retorno configuradas en back_urls
      } else {
        throw new Error(result.message || 'Error desconocido')
      }
      
    } catch (error) {
      console.error('Error al procesar el pago:', error)
      alert(`❌ Error al procesar el pago: ${error.message}\n\nPor favor, inténtalo de nuevo.`)
    }
  }

  // Función para usar el enlace directo de MercadoPago
  const handleDirectPayment = () => {
    try {
      const result = mercadoPagoService.redirectToDirectPayment()
      if (result.success) {
        console.log(result.message)
        // Opcional: mostrar mensaje de confirmación
        alert('🔗 Redirigiendo al enlace de pago de MercadoPago\n\nSe abrirá una nueva ventana con el enlace de pago.')
      }
    } catch (error) {
      console.error('Error al abrir enlace directo:', error)
      alert('❌ Error al abrir el enlace de pago')
    }
  }

  const filteredProducts = useMemo(() => {
    let productsToFilter = products

    // Aplicar búsqueda si hay término de búsqueda
    if (searchTerm) {
      productsToFilter = searchProducts(searchTerm)
    }

    // Aplicar filtro de categoría
    if (selectedCategory !== 'all') {
      productsToFilter = getProductsByCategory(selectedCategory)
      
      // Si también hay búsqueda, combinar ambos filtros
      if (searchTerm) {
        productsToFilter = productsToFilter.filter(product => 
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.description.toLowerCase().includes(searchTerm.toLowerCase())
        )
      }
    }

    // Aplicar filtro de precio
    if (priceRange !== 'all') {
      productsToFilter = productsToFilter.filter(product => {
        if (priceRange === 'low') return product.price < 50
        if (priceRange === 'medium') return product.price >= 50 && product.price < 150
        if (priceRange === 'high') return product.price >= 150
        return true
      })
    }
    
    return productsToFilter
  }, [products, searchTerm, selectedCategory, priceRange, searchProducts, getProductsByCategory])

  const featuredProducts = products.filter(product => product.featured === true)
  const tombstoneProducts = getProductsByCategory('tombstone')
  const flowerProducts = getProductsByCategory('flowers')
  const accessoryProducts = getProductsByCategory('accessories')

  // Mostrar loading
  if (loading) {
    return (
      <div className="shop-page">
        <div className="shop-container">
          <div className="loading-message">
            <img 
              src="/logo-cargando-productos.gif" 
              alt="Cargando productos..." 
              className="loading-image"
              style={{
                maxWidth: '300px',
                height: 'auto',
                marginBottom: '20px'
              }}
            />
            <p>Por favor espera mientras cargamos nuestro catálogo</p>
            <div className="walking-pets">
              <span className="walking-cat">🐱</span>
              <span className="walking-dog">🐶</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Mostrar error
  if (error) {
    return (
      <div className="shop-page">
        <div className="shop-container">
          <div className="error-message">
            <h2>Error al cargar productos</h2>
            <p>{error}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="shop-page">
      <div className="shop-container">
        {/* Header */}
        <div className="shop-header">
          <h1 className="shop-title"><FaStore /> Tienda Virtual</h1>
          <p className="shop-subtitle" style={{ textAlign: 'center', width: '100%', display: 'block' }}>
            Encuentra productos especiales para honrar la memoria de tu mascota querida
          </p>
          
          {/* Tab Navigation */}
          <div className="tab-navigation">
            <button
              className={`tab-btn ${activeTab === 'shop' ? 'active' : ''}`}
              onClick={() => setActiveTab('shop')}
            >
              <FaStore /> Tienda
            </button>
            {user && (
              <button
                className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
                onClick={() => setActiveTab('history')}
              >
                <FaClipboardList /> Mis Compras
              </button>
            )}
          </div>
        </div>

        {/* Cart Summary */}
        {getCartItemsCount() > 0 && activeTab === 'shop' && (
          <div className="cart-summary">
            <div className="cart-info">
              <div className="cart-items">
                <span className="cart-icon"><FaShoppingCart /></span>
                <span>{getCartItemsCount()} productos en el carrito</span>
              </div>
              <div className="cart-total">
                <span>Total: ${getCartTotal()?.toFixed(2)}</span>
              </div>
            </div>
            <div className="cart-actions">
              <button 
                className="checkout-btn direct-payment-btn"
                onClick={() => handleDirectPayment()}
              >
                💳 Pagar con Mercado Pago
              </button>
            </div>
          </div>
        )}

        {/* Render content based on active tab */}
        {activeTab === 'history' ? (
          <PurchaseHistory />
        ) : (
          <>
            {/* Filters Section */}
            <div className="filters-section">
          <div className="filters-header">
            <h2 className="filters-title">Filtros y Búsqueda</h2>
            <div className="view-toggle">
              <button
                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                <FaTh /> Cuadrícula
              </button>
              <button
                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
              >
                <FaList /> Lista
              </button>
            </div>
          </div>

          <div className="filters-grid">
            <div className="filter-group">
              <label className="filter-label">Buscar Productos</label>
              <input
                type="text"
                className="search-input"
                placeholder="Buscar por nombre o descripción..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <label className="filter-label">Categoría</label>
              <select
                className="category-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Rango de Precio</label>
              <select
                className="category-select"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
              >
                <option value="all">Todos los precios</option>
                <option value="low">Menos de $50</option>
                <option value="medium">$50 - $150</option>
                <option value="high">Más de $150</option>
              </select>
            </div>
          </div>
        </div>

        {/* Categories Section */}
        <div className="categories-section">
          <h2 className="section-title">Categorías</h2>
          <div className="categories-grid">
            {categories.map(category => (
              <div
                key={category.id}
                className={`category-card ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <span className="category-icon">{category.icon}</span>
                <h3 className="category-name">{category.name}</h3>
                <p className="category-count">
                  {category.id === 'all' ? products.length : products.filter(p => p.category === category.id).length} productos
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Products */}
        {featuredProducts.length > 0 && (
          <div className="featured-section">
            <h2 className="section-title"><FaStar /> Productos Destacados</h2>
            <div className="featured-grid">
              {featuredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                  viewMode="grid"
                />
              ))}
            </div>
          </div>
        )}

        {/* Tombstones Section */}
        {tombstoneProducts.length > 0 && (
          <div className="category-section">
            <h2 className="section-title">🪦 Lápidas y Monumentos</h2>
            <p className="section-subtitle">Hermosos monumentos para honrar la memoria de tu mascota</p>
            <div className="category-products-grid">
              {tombstoneProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                  viewMode="grid"
                />
              ))}
            </div>
          </div>
        )}

        {/* Flowers Section */}
        {flowerProducts.length > 0 && (
          <div className="category-section">
            <h2 className="section-title">🌸 Flores y Arreglos</h2>
            <p className="section-subtitle">Hermosas flores para decorar el lugar de descanso</p>
            <div className="category-products-grid">
              {flowerProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                  viewMode="grid"
                />
              ))}
            </div>
          </div>
        )}

        {/* Accessories Section */}
        {accessoryProducts.length > 0 && (
          <div className="category-section">
            <h2 className="section-title">✨ Accesorios Especiales</h2>
            <p className="section-subtitle">Accesorios únicos para personalizar el memorial</p>
            <div className="category-products-grid">
              {accessoryProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                  viewMode="grid"
                />
              ))}
            </div>
          </div>
        )}

        {/* Products Section - Filtered Results */}
        {(searchTerm || selectedCategory !== 'all' || priceRange !== 'all') && (
          <div className="products-section">
            <div className="products-header">
              <h2 className="section-title"><FaSearch /> Resultados de Búsqueda</h2>
              <div className="products-count">
                {filteredProducts.length} productos encontrados
              </div>
            </div>

            {/* Products Grid */}
            <div className={`products-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
              {filteredProducts.length > 0 ? (
                filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                    viewMode={viewMode}
                  />
                ))
              ) : (
                <div className="empty-state">
                  <div className="empty-icon"><FaSearch /></div>
                  <h3 className="empty-title">No se encontraron productos</h3>
                  <p className="empty-message">
                    Intenta ajustar los filtros o términos de búsqueda para encontrar lo que buscas
                  </p>
                  <button 
                    className="btn-primary"
                    onClick={() => {
                      setSearchTerm('')
                      setSelectedCategory('all')
                      setPriceRange('all')
                    }}
                  >
                    Limpiar Filtros
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
          </>
        )}
      </div>
    </div>
  )
}

export default Shop