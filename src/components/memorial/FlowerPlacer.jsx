import React, { useState } from 'react'
import { useMemorials } from '../context/MemorialContext'
import './FlowerPlacer.css'

const FlowerPlacer = ({ parcelIndex, onClose, onFlowerPlaced }) => {
  const { addFlower } = useMemorials()
  const [selectedFlower, setSelectedFlower] = useState('')
  const [message, setMessage] = useState('')
  const [senderName, setSenderName] = useState('')

  const flowerTypes = [
    { id: 'rose', name: 'Rosa Roja', emoji: '🌹', color: '#dc3545' },
    { id: 'tulip', name: 'Tulipán', emoji: '🌷', color: '#e83e8c' },
    { id: 'sunflower', name: 'Girasol', emoji: '🌻', color: '#ffc107' },
    { id: 'lily', name: 'Lirio', emoji: '🌺', color: '#fd7e14' },
    { id: 'daisy', name: 'Margarita', emoji: '🌼', color: '#fff3cd' },
    { id: 'bouquet', name: 'Ramo', emoji: '💐', color: '#28a745' }
  ]

  const handlePlaceFlower = () => {
    if (!selectedFlower || !senderName.trim()) {
      alert('Por favor selecciona una flor y escribe tu nombre')
      return
    }

    const flower = {
      id: Date.now().toString(),
      type: selectedFlower,
      message: message.trim(),
      senderName: senderName.trim(),
      placedAt: new Date().toISOString(),
      parcelIndex
    }

    // Crear un memorial temporal para la parcela si no existe
    const tempMemorial = {
      id: `temp-${parcelIndex}`,
      name: 'Parcela con Flores',
      type: 'Flores',
      flowers: [flower],
      isFlowerOnly: true,
      parcelIndex
    }

    onFlowerPlaced(tempMemorial)
    onClose()
  }

  return (
    <div className="flower-placer-overlay" onClick={onClose}>
      <div className="flower-placer" onClick={(e) => e.stopPropagation()}>
        <div className="flower-placer-header">
          <h3>💐 Agregar Flores Virtuales</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="flower-placer-content">
          <div className="flower-selection">
            <h4>Selecciona una flor:</h4>
            <div className="flower-grid">
              {flowerTypes.map(flower => (
                <div
                  key={flower.id}
                  className={`flower-option ${selectedFlower === flower.id ? 'selected' : ''}`}
                  onClick={() => setSelectedFlower(flower.id)}
                  style={{ borderColor: selectedFlower === flower.id ? flower.color : '#e9ecef' }}
                >
                  <span className="flower-emoji">{flower.emoji}</span>
                  <span className="flower-name">{flower.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flower-form">
            <div className="form-group">
              <label htmlFor="flowerSenderName">Tu nombre:</label>
              <input
                type="text"
                id="flowerSenderName"
                name="flowerSenderName"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Escribe tu nombre..."
                maxLength={50}
                autocomplete="name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="flowerMessage">Mensaje (opcional):</label>
              <textarea
                id="flowerMessage"
                name="flowerMessage"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Deja un mensaje de amor y recuerdo..."
                maxLength={200}
                rows={3}
                autocomplete="off"
              />
            </div>
          </div>

          <div className="flower-placer-actions">
            <button className="btn-cancel" onClick={onClose}>
              Cancelar
            </button>
            <button 
              className="btn-place-flower" 
              onClick={handlePlaceFlower}
              disabled={!selectedFlower || !senderName.trim()}
            >
              Colocar Flor 🌸
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FlowerPlacer