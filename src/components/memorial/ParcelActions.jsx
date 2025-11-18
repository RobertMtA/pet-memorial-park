import React from 'react'
import { Link } from 'react-router-dom'
import { FaPlus, FaSeedling, FaShoppingCart, FaTimes } from 'react-icons/fa'
import './ParcelActions.css'

const ParcelActions = ({ parcelIndex, onAddTombstone, onAddFlowers, onClose }) => {
  const handleAddTombstone = () => {
    onAddTombstone(parcelIndex)
    onClose()
  }

  const handleAddFlowers = () => {
    onAddFlowers(parcelIndex)
    onClose()
  }

  return (
    <div className="parcel-actions-overlay" onClick={onClose}>
      <div className="parcel-actions" onClick={(e) => e.stopPropagation()}>
        <div className="actions-header">
          <h3>¿Qué deseas agregar?</h3>
          <button className="close-btn" onClick={onClose}><FaTimes /></button>
        </div>
        
        <div className="actions-grid">
          <Link to="/create-memorial" className="action-card tombstone-action">
            <div className="action-icon"><FaPlus /></div>
            <div className="action-content">
              <h4>Crear Memorial</h4>
              <p>Crea un memorial completo para tu mascota</p>
            </div>
          </Link>
          
          <div className="action-card flowers-action" onClick={handleAddFlowers}>
            <div className="action-icon"><FaSeedling /></div>
            <div className="action-content">
              <h4>Agregar Flores</h4>
              <p>Deja flores virtuales en esta parcela</p>
            </div>
          </div>
          
          <Link to="/shop" className="action-card shop-action">
            <div className="action-icon"><FaShoppingCart /></div>
            <div className="action-content">
              <h4>Ir a la Tienda</h4>
              <p>Compra lápidas y decoraciones</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ParcelActions