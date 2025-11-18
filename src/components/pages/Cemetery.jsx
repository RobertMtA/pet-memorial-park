import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMemorials } from '../context/MemorialContext'
import Parcel from '../memorial/Parcel'
import FlowerPlacer from '../memorial/FlowerPlacer'
import AngelPetMemorial from '../animations/AngelPetMemorial'
import { FaHeart, FaFeatherAlt } from 'react-icons/fa'
import './Cemetery.css'

const Cemetery = () => {
  const { memorials, setSelectedMemorial, addMemorial } = useMemorials()
  const [showFlowerPlacer, setShowFlowerPlacer] = useState(false)
  const [selectedParcelIndex, setSelectedParcelIndex] = useState(null)
  const navigate = useNavigate()

  const handleSelectMemorial = (memorial) => {
    if (memorial) {
      setSelectedMemorial(memorial)
      navigate(`/memorial/${memorial.id}`)
    }
  }

  const handleAddTombstone = (parcelIndex) => {
    // Redirigir a crear memorial con información de la parcela
    window.location.href = `/create-memorial?parcel=${parcelIndex}`
  }

  const handleAddFlowers = (parcelIndex) => {
    setSelectedParcelIndex(parcelIndex)
    setShowFlowerPlacer(true)
  }

  const handleFlowerPlaced = (flowerMemorial) => {
    addMemorial(flowerMemorial)
    setShowFlowerPlacer(false)
    setSelectedParcelIndex(null)
  }

  // Crear una cuadrícula de parcelas de 4x4 para mejor visualización
  const gridSize = 4
  const parcels = Array(gridSize * gridSize).fill(null).map((_, index) => {
    return memorials[index] || null
  })

  return (
    <div className="cemetery-page">
      {/* Sección de Memoriales Angelicales */}
      <div className="angel-memorials-section">
        <div className="angel-header">
          <h2><FaFeatherAlt /> Memoriales Angelicales <FaFeatherAlt /></h2>
          <p>Nuestras mascotas se convierten en ángeles guardianes que nos protegen desde el cielo</p>
        </div>
        
        <div className="angel-memorials-grid">
          <AngelPetMemorial
            petType="dog"
            petName="Max"
            customMessage="Siempre corriendo libre en los campos celestiales"
            glowColor="#FFD700"
            petColor="#8B4513"
            size="medium"
          />
          <AngelPetMemorial
            petType="cat"
            petName="Luna"
            customMessage="Cazando mariposas de luz en el paraíso"
            glowColor="#E6E6FA"
            petColor="#696969"
            size="medium"
          />
          <AngelPetMemorial
            petType="rabbit"
            petName="Copo"
            customMessage="Saltando entre nubes de algodón"
            glowColor="#FFB6C1"
            petColor="#FFFFFF"
            size="medium"
          />
          <AngelPetMemorial
            petType="bird"
            petName="Pío"
            customMessage="Cantando melodías celestiales"
            glowColor="#87CEEB"
            petColor="#FFD700"
            size="medium"
          />
        </div>
        
        <div className="angel-message">
          <p><FaHeart /> Cada mascota que amamos se convierte en un ángel guardián que nos acompaña para siempre <FaHeart /></p>
        </div>
      </div>
      
      <div className="cemetery-stats">
        <div className="stat-card">
          <span className="stat-number">{memorials.length}</span>
          <span className="stat-label">Memoriales</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{gridSize * gridSize - memorials.length}</span>
          <span className="stat-label">Parcelas Disponibles</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{memorials.reduce((total, m) => total + m.flowers.length, 0)}</span>
          <span className="stat-label">Flores Dejadas</span>
        </div>
      </div>
      
      <div 
        className="cemetery-grid"
        style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}
      >
        {parcels.map((memorial, index) => (
          <Parcel
            key={index}
            memorial={memorial}
            onSelect={handleSelectMemorial}
            onAddTombstone={handleAddTombstone}
            onAddFlowers={handleAddFlowers}
            parcelIndex={index}
          />
        ))}
      </div>

      <div className="cemetery-legend">
        <h3>Leyenda del Cementerio</h3>
        <div className="legend-items">
          <div className="legend-item">
            <span className="legend-icon">🌱</span>
            <span>Parcela Disponible</span>
          </div>
          <div className="legend-item">
            <span className="legend-icon">🪦</span>
            <span>Memorial Ocupado</span>
          </div>
          <div className="legend-item">
            <span className="legend-icon">💐</span>
            <span>Flores Virtuales</span>
          </div>
          <div className="legend-item">
            <span className="legend-icon">🐕</span>
            <span>Perro</span>
          </div>
          <div className="legend-item">
            <span className="legend-icon">🐱</span>
            <span>Gato</span>
          </div>
        </div>
      </div>

      {showFlowerPlacer && (
        <FlowerPlacer
          parcelIndex={selectedParcelIndex}
          onClose={() => {
            setShowFlowerPlacer(false)
            setSelectedParcelIndex(null)
          }}
          onFlowerPlaced={handleFlowerPlaced}
        />
      )}
    </div>
  )
}

export default Cemetery