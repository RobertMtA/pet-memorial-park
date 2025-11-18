import React, { useState, useEffect } from 'react'
import { useProducts } from '../context/ProductContext'
import './AdminPanel.css'

const AdminPanel = () => {
  const {
    products,
    categories,
    addProduct,
    updateProduct,
    deleteProduct,
    getTotalProducts,
    getTotalStock,
    getLowStockProducts,
    getOutOfStockProducts
  } = useProducts()

  const [activeTab, setActiveTab] = useState('dashboard')
  const [showProductForm, setShowProductForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  // Estado del formulario de producto
  const [productForm, setProductForm] = useState({
    name: '',
    price: '',
    originalPrice: '',
    image: '',
    type: '',
    category: 'tombstone',
    description: '',
    stock: '',
    weight: '',
    dimensions: '',
    material: '',
    customizable: false,
    featured: false,
    badge: ''
  })

  // Filtrar productos
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  // Manejar cambios en el formulario
  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target
    setProductForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  // Resetear formulario
  const resetForm = () => {
    setProductForm({
      name: '',
      price: '',
      originalPrice: '',
      image: '',
      type: '',
      category: 'tombstone',
      description: '',
      stock: '',
      weight: '',
      dimensions: '',
      material: '',
      customizable: false,
      featured: false,
      badge: ''
    })
    setEditingProduct(null)
    setShowProductForm(false)
  }

  // Manejar envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault()
    
    const productData = {
      ...productForm,
      price: parseFloat(productForm.price),
      originalPrice: productForm.originalPrice ? parseFloat(productForm.originalPrice) : null,
      stock: parseInt(productForm.stock),
      inStock: parseInt(productForm.stock) > 0,
      rating: 4.5, // Rating por defecto
      reviews: 0,
      sku: `${productForm.category.toUpperCase()}-${Date.now()}`
    }

    if (editingProduct) {
      const result = updateProduct(editingProduct.id, productData)
      if (result.success) {
        alert('Producto actualizado exitosamente')
        resetForm()
      } else {
        alert('Error al actualizar el producto')
      }
    } else {
      const result = addProduct(productData)
      if (result.success) {
        alert('Producto creado exitosamente')
        resetForm()
      } else {
        alert('Error al crear el producto')
      }
    }
  }

  // Editar producto
  const handleEdit = (product) => {
    setProductForm({
      name: product.name,
      price: product.price.toString(),
      originalPrice: product.originalPrice?.toString() || '',
      image: product.image,
      type: product.type,
      category: product.category,
      description: product.description,
      stock: product.stock.toString(),
      weight: product.weight || '',
      dimensions: product.dimensions || '',
      material: product.material || '',
      customizable: product.customizable || false,
      featured: product.featured || false,
      badge: product.badge || ''
    })
    setEditingProduct(product)
    setShowProductForm(true)
  }

  // Eliminar producto
  const handleDelete = (product) => {
    if (window.confirm(`¿Estás seguro de que quieres eliminar "${product.name}"?`)) {
      const result = deleteProduct(product.id)
      if (result.success) {
        alert('Producto eliminado exitosamente')
      } else {
        alert('Error al eliminar el producto')
      }
    }
  }

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h1>Panel de Administración</h1>
        <p>Gestiona tus productos y visualiza estadísticas</p>
      </div>

      {/* Navegación de pestañas */}
      <div className="admin-tabs">
        <button 
          className={`tab ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          📊 Dashboard
        </button>
        <button 
          className={`tab ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          📦 Productos
        </button>
        <button 
          className={`tab ${activeTab === 'inventory' ? 'active' : ''}`}
          onClick={() => setActiveTab('inventory')}
        >
          📋 Inventario
        </button>
      </div>

      {/* Dashboard */}
      {activeTab === 'dashboard' && (
        <div className="dashboard-content">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📦</div>
              <div className="stat-info">
                <h3>{getTotalProducts()}</h3>
                <p>Total Productos</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📊</div>
              <div className="stat-info">
                <h3>{getTotalStock()}</h3>
                <p>Stock Total</p>
              </div>
            </div>
            <div className="stat-card warning">
              <div className="stat-icon">⚠️</div>
              <div className="stat-info">
                <h3>{getLowStockProducts().length}</h3>
                <p>Stock Bajo</p>
              </div>
            </div>
            <div className="stat-card danger">
              <div className="stat-icon">❌</div>
              <div className="stat-info">
                <h3>{getOutOfStockProducts().length}</h3>
                <p>Sin Stock</p>
              </div>
            </div>
          </div>

          {/* Productos con stock bajo */}
          {getLowStockProducts().length > 0 && (
            <div className="low-stock-section">
              <h3>⚠️ Productos con Stock Bajo</h3>
              <div className="low-stock-list">
                {getLowStockProducts().map(product => (
                  <div key={product.id} className="low-stock-item">
                    <img src={product.image} alt={product.name} />
                    <div className="product-info">
                      <h4>{product.name}</h4>
                      <p>Stock: {product.stock} unidades</p>
                    </div>
                    <button 
                      className="restock-btn"
                      onClick={() => handleEdit(product)}
                    >
                      Reabastecer
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Gestión de Productos */}
      {activeTab === 'products' && (
        <div className="products-content">
          <div className="products-header">
            <div className="search-filters">
              <input
                type="text"
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="category-filter"
              >
                <option value="all">Todas las categorías</option>
                {categories.filter(cat => cat.id !== 'all').map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
            <button 
              className="add-product-btn"
              onClick={() => setShowProductForm(true)}
            >
              + Agregar Producto
            </button>
          </div>

          {/* Lista de productos */}
          <div className="products-table">
            <div className="table-header">
              <div>Producto</div>
              <div>Categoría</div>
              <div>Precio</div>
              <div>Stock</div>
              <div>Estado</div>
              <div>Acciones</div>
            </div>
            {filteredProducts.map(product => (
              <div key={product.id} className="table-row">
                <div className="product-cell">
                  <img src={product.image} alt={product.name} />
                  <div>
                    <h4>{product.name}</h4>
                    <p>{product.sku}</p>
                  </div>
                </div>
                <div>{product.type}</div>
                <div>
                  ${product.price}
                  {product.originalPrice && (
                    <span className="original-price">${product.originalPrice}</span>
                  )}
                </div>
                <div className={product.stock < 10 ? 'low-stock' : ''}>
                  {product.stock}
                </div>
                <div>
                  <span className={`status ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>
                    {product.inStock ? 'En Stock' : 'Agotado'}
                  </span>
                  {product.featured && <span className="featured-badge">⭐</span>}
                </div>
                <div className="actions">
                  <button 
                    className="edit-btn"
                    onClick={() => handleEdit(product)}
                  >
                    ✏️
                  </button>
                  <button 
                    className="delete-btn"
                    onClick={() => handleDelete(product)}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Inventario */}
      {activeTab === 'inventory' && (
        <div className="inventory-content">
          <h3>Gestión de Inventario</h3>
          <div className="inventory-summary">
            <div className="inventory-stats">
              <div className="inventory-stat">
                <h4>Valor Total del Inventario</h4>
                <p>${products.reduce((total, product) => total + (product.price * product.stock), 0).toFixed(2)}</p>
              </div>
              <div className="inventory-stat">
                <h4>Productos Más Vendidos</h4>
                <div className="top-products">
                  {products
                    .sort((a, b) => b.reviews - a.reviews)
                    .slice(0, 3)
                    .map(product => (
                      <div key={product.id} className="top-product">
                        <span>{product.name}</span>
                        <span>{product.reviews} reseñas</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de formulario de producto */}
      {showProductForm && (
        <div className="modal-overlay">
          <div className="product-form-modal">
            <div className="modal-header">
              <h3>{editingProduct ? 'Editar Producto' : 'Agregar Nuevo Producto'}</h3>
              <button className="close-btn" onClick={resetForm}>×</button>
            </div>
            <form onSubmit={handleSubmit} className="product-form">
              <div className="form-grid">
                <div className="form-group">
                  <label>Nombre del Producto *</label>
                  <input
                    type="text"
                    name="name"
                    value={productForm.name}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Tipo *</label>
                  <input
                    type="text"
                    name="type"
                    value={productForm.type}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Categoría *</label>
                  <select
                    name="category"
                    value={productForm.category}
                    onChange={handleFormChange}
                    required
                  >
                    <option value="tombstone">Lápidas</option>
                    <option value="flowers">Flores</option>
                    <option value="accessories">Accesorios</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Precio *</label>
                  <input
                    type="number"
                    step="0.01"
                    name="price"
                    value={productForm.price}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Precio Original</label>
                  <input
                    type="number"
                    step="0.01"
                    name="originalPrice"
                    value={productForm.originalPrice}
                    onChange={handleFormChange}
                  />
                </div>
                <div className="form-group">
                  <label>Stock *</label>
                  <input
                    type="number"
                    name="stock"
                    value={productForm.stock}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>URL de Imagen *</label>
                  <input
                    type="url"
                    name="image"
                    value={productForm.image}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Material</label>
                  <input
                    type="text"
                    name="material"
                    value={productForm.material}
                    onChange={handleFormChange}
                  />
                </div>
                <div className="form-group">
                  <label>Dimensiones</label>
                  <input
                    type="text"
                    name="dimensions"
                    value={productForm.dimensions}
                    onChange={handleFormChange}
                    placeholder="ej: 60x40x10cm"
                  />
                </div>
                <div className="form-group">
                  <label>Peso</label>
                  <input
                    type="text"
                    name="weight"
                    value={productForm.weight}
                    onChange={handleFormChange}
                    placeholder="ej: 25kg"
                  />
                </div>
                <div className="form-group">
                  <label>Badge</label>
                  <select
                    name="badge"
                    value={productForm.badge}
                    onChange={handleFormChange}
                  >
                    <option value="">Sin badge</option>
                    <option value="Bestseller">Bestseller</option>
                    <option value="Nuevo">Nuevo</option>
                    <option value="Oferta">Oferta</option>
                    <option value="Premium">Premium</option>
                  </select>
                </div>
              </div>
              <div className="form-group full-width">
                <label>Descripción *</label>
                <textarea
                  name="description"
                  value={productForm.description}
                  onChange={handleFormChange}
                  rows="3"
                  required
                />
              </div>
              <div className="form-checkboxes">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="customizable"
                    checked={productForm.customizable}
                    onChange={handleFormChange}
                  />
                  Personalizable
                </label>
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={productForm.featured}
                    onChange={handleFormChange}
                  />
                  Producto Destacado
                </label>
              </div>
              <div className="form-actions">
                <button type="button" onClick={resetForm} className="cancel-btn">
                  Cancelar
                </button>
                <button type="submit" className="submit-btn">
                  {editingProduct ? 'Actualizar' : 'Crear'} Producto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminPanel