import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { useCart } from '../context/CartContext'
import LoginModal from '../auth/LoginModal'
import RegisterModal from '../auth/RegisterModal'
import './Header.css'
import { 
  FaHome, 
  FaMapMarkerAlt, 
  FaPlus, 
  FaShoppingCart, 
  FaUser, 
  FaSignOutAlt, 
  FaSignInAlt, 
  FaUserPlus,
  FaBars,
  FaTimes,
  FaChevronDown,
  FaQuestionCircle,
  FaHeart,
  FaBlog,
  FaCog,
  FaStore
} from 'react-icons/fa'

const Header = () => {
  const location = useLocation()
  const { user, signOut } = useAuth()
  const { getCartItemsCount } = useCart()
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [showRegisterModal, setShowRegisterModal] = useState(false)
  const [showSupportDropdown, setShowSupportDropdown] = useState(false)
  const [showUserDropdown, setShowUserDropdown] = useState(false)

  const isActive = (path) => {
    return location.pathname === path ? 'active' : ''
  }

  const handleLogout = async () => {
    await signOut()
  }

  const handleLoginClick = () => {
    setShowLoginModal(true)
  }

  const handleRegisterClick = () => {
    setShowRegisterModal(true)
  }

  const switchToRegister = () => {
    setShowLoginModal(false)
    setShowRegisterModal(true)
  }

  const switchToLogin = () => {
    setShowRegisterModal(false)
    setShowLoginModal(true)
  }

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <Link className="navbar-brand d-flex align-items-center text-decoration-none" to="/" style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontWeight: '700',
            fontSize: '1.5rem',
            transition: 'all 0.3s ease',
            fontFamily: 'Georgia, serif'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.05)';
            e.target.style.filter = 'drop-shadow(0 4px 8px rgba(102, 126, 234, 0.3))';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)';
            e.target.style.filter = 'none';
          }}>
            <img 
              src="/logo-pet-memorial-park.png" 
              alt="Pet Memorial Park Logo" 
              height="100"
              className="me-2"
              style={{
                filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2))',
                transition: 'all 0.3s ease'
              }}
            />
           
          </Link>
          
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarSupportedContent" 
            aria-controls="navbarSupportedContent" 
            aria-expanded="false" 
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link 
                  className={`nav-link ${isActive('/')}`} 
                  aria-current="page" 
                  to="/"
                >
                  <FaHome className="me-1" />
                  Inicio
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  className={`nav-link ${isActive('/cemetery')}`} 
                  to="/cemetery"
                >
                  <FaMapMarkerAlt className="me-1" />
                  Memorial
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  className={`nav-link ${isActive('/create-memorial')}`} 
                  to="/create-memorial"
                >
                  <FaPlus className="me-1" />
                  Crear Memorial
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  className={`nav-link ${isActive('/shop')}`} 
                  to="/shop"
                >
                  <FaStore className="me-1" />
                  Tienda
                </Link>
              </li>
              <li className="nav-item dropdown">
                <a 
                  className="nav-link dropdown-toggle" 
                  href="#" 
                  role="button" 
                  onClick={(e) => {
                    e.preventDefault()
                    setShowSupportDropdown(!showSupportDropdown)
                  }}
                  onMouseEnter={() => setShowSupportDropdown(true)}
                  onMouseLeave={() => setShowSupportDropdown(false)}
                  aria-expanded={showSupportDropdown}
                >
                  <FaQuestionCircle className="me-1" />
                  Soporte
                </a>
                <ul 
                  className={`dropdown-menu ${showSupportDropdown ? 'show' : ''}`}
                  onMouseEnter={() => setShowSupportDropdown(true)}
                  onMouseLeave={() => setShowSupportDropdown(false)}
                >
                  <li>
                    <Link className="dropdown-item" to="/help-center">
                      <FaQuestionCircle className="me-2" />
                      Ayuda
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/contact">
                      Contacto
                    </Link>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <Link className="dropdown-item" to="/blog">
                      <FaBlog className="me-2" />
                      Blog
                    </Link>
                  </li>
                </ul>
              </li>
              <li className="nav-item">
                <Link 
                  className={`nav-link ${isActive('/cart')}`} 
                  to="/cart"
                >
                  <FaShoppingCart className="me-1" />
                  Carrito
                  {getCartItemsCount() > 0 && (
                    <span className="badge bg-danger ms-1">
                      {getCartItemsCount()}
                    </span>
                  )}
                </Link>
              </li>
            </ul>
            
            <div className="d-flex align-items-center">
              {user ? (
                <div className="dropdown">
                  <button 
                    className="btn btn-outline-primary dropdown-toggle me-2" 
                    type="button" 
                    onClick={(e) => {
                      e.preventDefault()
                      setShowUserDropdown(!showUserDropdown)
                    }}
                    onMouseEnter={() => setShowUserDropdown(true)}
                    onMouseLeave={() => setShowUserDropdown(false)}
                    aria-expanded={showUserDropdown}
                  >
                    <FaUser className="me-1" />
                    {user?.user_metadata?.full_name || user?.email || 'Usuario'}
                  </button>
                  <ul 
                    className={`dropdown-menu ${showUserDropdown ? 'show' : ''}`}
                    onMouseEnter={() => setShowUserDropdown(true)}
                    onMouseLeave={() => setShowUserDropdown(false)}
                  >
                    <li>
                      <Link className="dropdown-item" to="/profile">
                        <FaUser className="me-2" />
                        Perfil
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/settings">
                        <FaCog className="me-2" />
                        Configuración
                      </Link>
                    </li>
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      <button 
                        className="dropdown-item" 
                        onClick={handleLogout}
                      >
                        <FaSignOutAlt className="me-2" />
                        Cerrar Sesión
                      </button>
                    </li>
                  </ul>
                </div>
              ) : (
                <div className="d-flex gap-2">
                  <button 
                    className="btn btn-outline-primary"
                    onClick={handleLoginClick}
                  >
                    <FaSignInAlt className="me-1" />
                    Iniciar Sesión
                  </button>
                  <button 
                    className="btn btn-primary"
                    onClick={handleRegisterClick}
                  >
                    <FaUserPlus className="me-1" />
                    Registrarse
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Auth Modals */}
      <LoginModal 
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onSwitchToRegister={switchToRegister}
      />
      <RegisterModal 
        isOpen={showRegisterModal}
        onClose={() => setShowRegisterModal(false)}
        onSwitchToLogin={switchToLogin}
      />
    </>
  )
}

export default Header