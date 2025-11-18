import React, { createContext, useContext, useState, useEffect } from 'react'

const ProductContext = createContext({})

export const useProducts = () => {
  const context = useContext(ProductContext)
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider')
  }
  return context
}

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Datos iniciales de productos
  const initialProducts = [
    // Lápidas
    {
      id: 1,
      name: 'Lápida de Mármol Premium',
      price: 299.99,
      originalPrice: 399.99,
      image: '/images/products/lapida-marmol.svg',
      type: 'Lápida',
      category: 'tombstone',
      rating: 4.8,
      reviews: 24,
      description: 'Hermosa lápida de mármol blanco con grabado personalizado',
      badge: 'Bestseller',
      inStock: true,
      featured: true,
      stock: 15,
      sku: 'LAP-MAR-001',
      weight: '25kg',
      dimensions: '60x40x10cm',
      material: 'Mármol blanco',
      customizable: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 2,
      name: 'Lápida de Granito Negro',
      price: 249.99,
      image: '/images/products/lapida-granito.svg',
      type: 'Lápida',
      category: 'tombstone',
      rating: 4.7,
      reviews: 19,
      description: 'Elegante lápida de granito negro con acabado pulido',
      badge: null,
      inStock: true,
      featured: false,
      stock: 12,
      sku: 'LAP-GRA-002',
      weight: '30kg',
      dimensions: '55x35x12cm',
      material: 'Granito negro',
      customizable: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 3,
      name: 'Lápida de Piedra Natural',
      price: 189.99,
      originalPrice: 229.99,
      image: '/images/products/lapida-piedra.svg',
      type: 'Lápida',
      category: 'tombstone',
      rating: 4.5,
      reviews: 15,
      description: 'Lápida rústica de piedra natural con textura única',
      badge: 'Oferta',
      inStock: true,
      featured: true,
      stock: 8,
      sku: 'LAP-PIE-003',
      weight: '22kg',
      dimensions: '50x30x8cm',
      material: 'Piedra natural',
      customizable: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 4,
      name: 'Lápida Personalizada con Foto',
      price: 349.99,
      image: '/images/products/lapida-foto.svg',
      type: 'Lápida',
      category: 'tombstone',
      rating: 4.9,
      reviews: 32,
      description: 'Lápida premium con grabado láser de foto personalizada',
      badge: 'Premium',
      inStock: true,
      featured: true,
      stock: 5,
      sku: 'LAP-FOT-004',
      weight: '28kg',
      dimensions: '65x45x12cm',
      material: 'Granito premium',
      customizable: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    
    // Flores
    {
      id: 5,
      name: 'Ramo de Flores Eternas',
      price: 45.99,
      image: '/images/products/flores-eternas.svg',
      type: 'Flores',
      category: 'flowers',
      rating: 4.6,
      reviews: 18,
      description: 'Ramo de flores preservadas que duran para siempre',
      badge: 'Nuevo',
      inStock: true,
      featured: false,
      stock: 25,
      sku: 'FLO-ETE-005',
      weight: '0.5kg',
      dimensions: '30x20x15cm',
      material: 'Flores preservadas',
      customizable: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 6,
      name: 'Corona de Flores Blancas',
      price: 89.99,
      image: '/images/products/corona-flores.svg',
      type: 'Flores',
      category: 'flowers',
      rating: 4.8,
      reviews: 27,
      description: 'Elegante corona de flores blancas para ceremonias',
      badge: 'Bestseller',
      inStock: true,
      featured: true,
      stock: 18,
      sku: 'FLO-COR-006',
      weight: '1.2kg',
      dimensions: '50x50x10cm',
      material: 'Flores frescas',
      customizable: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 7,
      name: 'Arreglo Floral Mixto',
      price: 65.99,
      originalPrice: 79.99,
      image: '/images/products/arreglo-floral.svg',
      type: 'Flores',
      category: 'flowers',
      rating: 4.4,
      reviews: 21,
      description: 'Hermoso arreglo con flores de temporada',
      badge: 'Oferta',
      inStock: true,
      featured: false,
      stock: 20,
      sku: 'FLO-MIX-007',
      weight: '0.8kg',
      dimensions: '25x25x20cm',
      material: 'Flores mixtas',
      customizable: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 8,
      name: 'Rosas Rojas Premium',
      price: 55.99,
      image: '/images/products/rosas-rojas.svg',
      type: 'Flores',
      category: 'flowers',
      rating: 4.7,
      reviews: 16,
      description: 'Docena de rosas rojas de la más alta calidad',
      badge: null,
      inStock: true,
      featured: false,
      stock: 30,
      sku: 'FLO-ROS-008',
      weight: '0.6kg',
      dimensions: '40x15x15cm',
      material: 'Rosas premium',
      customizable: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    
    // Accesorios
    {
      id: 9,
      name: 'Marco de Fotos Conmemorativo',
      price: 29.99,
      image: '/images/products/marco-fotos.svg',
      type: 'Accesorios',
      category: 'accessories',
      rating: 4.5,
      reviews: 12,
      description: 'Marco elegante para honrar los recuerdos más preciados',
      badge: null,
      inStock: true,
      featured: true,
      stock: 40,
      sku: 'ACC-MAR-009',
      weight: '0.3kg',
      dimensions: '20x25x2cm',
      material: 'Madera y vidrio',
      customizable: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 10,
      name: 'Vela Aromática Memorial',
      price: 19.99,
      originalPrice: 24.99,
      image: '/images/products/vela-memorial.svg',
      type: 'Accesorios',
      category: 'accessories',
      rating: 4.7,
      reviews: 31,
      description: 'Vela aromática especial para momentos de reflexión',
      badge: 'Oferta',
      inStock: true,
      featured: false,
      stock: 50,
      sku: 'ACC-VEL-010',
      weight: '0.2kg',
      dimensions: '8x8x10cm',
      material: 'Cera natural',
      customizable: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 11,
      name: 'Collar Conmemorativo',
      price: 39.99,
      image: '/images/products/collar-memorial.svg',
      type: 'Accesorios',
      category: 'accessories',
      rating: 4.6,
      reviews: 8,
      description: 'Collar con colgante personalizable para llevar siempre cerca',
      badge: 'Nuevo',
      inStock: true,
      featured: false,
      stock: 35,
      sku: 'ACC-COL-011',
      weight: '0.1kg',
      dimensions: '45cm cadena',
      material: 'Plata 925',
      customizable: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 12,
      name: 'Caja de Recuerdos de Madera',
      price: 49.99,
      image: '/images/products/caja-recuerdos.svg',
      type: 'Accesorios',
      category: 'accessories',
      rating: 4.8,
      reviews: 14,
      description: 'Hermosa caja de madera para guardar recuerdos especiales',
      badge: 'Premium',
      inStock: true,
      featured: true,
      stock: 22,
      sku: 'ACC-CAJ-012',
      weight: '0.8kg',
      dimensions: '25x15x10cm',
      material: 'Madera de roble',
      customizable: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 13,
      name: 'Estatuilla de Ángel',
      price: 79.99,
      image: '/images/products/estatuilla-angel.svg',
      type: 'Accesorios',
      category: 'accessories',
      rating: 4.9,
      reviews: 22,
      description: 'Elegante estatuilla de ángel guardián en mármol',
      badge: 'Bestseller',
      inStock: true,
      featured: true,
      stock: 10,
      sku: 'ACC-ANG-013',
      weight: '1.5kg',
      dimensions: '15x10x25cm',
      material: 'Mármol blanco',
      customizable: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 14,
      name: 'Placa Conmemorativa Personalizada',
      price: 69.99,
      originalPrice: 89.99,
      image: '/images/products/placa-conmemorativa.svg',
      type: 'Accesorios',
      category: 'accessories',
      rating: 4.5,
      reviews: 11,
      description: 'Placa de bronce con grabado personalizado',
      badge: 'Oferta',
      inStock: true,
      featured: false,
      stock: 15,
      sku: 'ACC-PLA-014',
      weight: '0.5kg',
      dimensions: '20x15x0.5cm',
      material: 'Bronce',
      customizable: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 15,
      name: 'Urna Decorativa',
      price: 129.99,
      image: '/images/products/urna-decorativa.svg',
      type: 'Accesorios',
      category: 'accessories',
      rating: 4.7,
      reviews: 9,
      description: 'Urna decorativa de cerámica con diseño artístico',
      badge: 'Premium',
      inStock: true,
      featured: false,
      stock: 8,
      sku: 'ACC-URN-015',
      weight: '2.0kg',
      dimensions: '20x20x30cm',
      material: 'Cerámica artística',
      customizable: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ]

  const initialCategories = [
    { 
      id: 'all', 
      name: 'Todos los Productos', 
      icon: '🛍️',
      description: 'Todos nuestros productos disponibles',
      active: true
    },
    { 
      id: 'tombstone', 
      name: 'Lápidas', 
      icon: '🪦',
      description: 'Lápidas y monumentos conmemorativos',
      active: true
    },
    { 
      id: 'flowers', 
      name: 'Flores', 
      icon: '🌸',
      description: 'Flores y arreglos florales',
      active: true
    },
    { 
      id: 'accessories', 
      name: 'Accesorios', 
      icon: '✨',
      description: 'Accesorios y artículos conmemorativos',
      active: true
    }
  ]

  // Cargar datos iniciales
  useEffect(() => {
    const loadInitialData = () => {
      try {
        // Simular carga de datos (en una app real sería una llamada a API)
        setProducts(initialProducts)
        setCategories(initialCategories)
        setLoading(false)
      } catch (err) {
        setError('Error al cargar los productos')
        setLoading(false)
      }
    }

    loadInitialData()
  }, [])

  // Funciones CRUD para productos
  const addProduct = (productData) => {
    try {
      const newProduct = {
        ...productData,
        id: Math.max(...products.map(p => p.id)) + 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      setProducts(prev => [...prev, newProduct])
      return { success: true, product: newProduct }
    } catch (err) {
      return { success: false, error: 'Error al crear el producto' }
    }
  }

  const updateProduct = (id, productData) => {
    try {
      setProducts(prev => prev.map(product => 
        product.id === id 
          ? { ...product, ...productData, updatedAt: new Date().toISOString() }
          : product
      ))
      return { success: true }
    } catch (err) {
      return { success: false, error: 'Error al actualizar el producto' }
    }
  }

  const deleteProduct = (id) => {
    try {
      setProducts(prev => prev.filter(product => product.id !== id))
      return { success: true }
    } catch (err) {
      return { success: false, error: 'Error al eliminar el producto' }
    }
  }

  const getProductById = (id) => {
    return products.find(product => product.id === id)
  }

  const getProductsByCategory = (categoryId) => {
    if (categoryId === 'all') return products
    return products.filter(product => product.category === categoryId)
  }

  const getFeaturedProducts = () => {
    return products.filter(product => product.featured)
  }

  const searchProducts = (searchTerm) => {
    return products.filter(product => 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.type.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }

  const updateStock = (id, newStock) => {
    try {
      setProducts(prev => prev.map(product => 
        product.id === id 
          ? { 
              ...product, 
              stock: newStock, 
              inStock: newStock > 0,
              updatedAt: new Date().toISOString() 
            }
          : product
      ))
      return { success: true }
    } catch (err) {
      return { success: false, error: 'Error al actualizar el stock' }
    }
  }

  const value = {
    // Estado
    products,
    categories,
    loading,
    error,
    
    // Funciones CRUD
    addProduct,
    updateProduct,
    deleteProduct,
    
    // Funciones de consulta
    getProductById,
    getProductsByCategory,
    getFeaturedProducts,
    searchProducts,
    
    // Funciones de stock
    updateStock,
    
    // Estadísticas
    getTotalProducts: () => products.length,
    getTotalStock: () => products.reduce((total, product) => total + product.stock, 0),
    getLowStockProducts: () => products.filter(product => product.stock < 10),
    getOutOfStockProducts: () => products.filter(product => product.stock === 0)
  }

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  )
}