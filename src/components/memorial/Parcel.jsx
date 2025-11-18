import React, { useState } from 'react'
import Tombstone from './Tombstone'
import ParcelActions from './ParcelActions'
import './Parcel.css'

const Parcel = ({ memorial, onSelect, onAddTombstone, onAddFlowers, parcelIndex }) => {
  const [showActions, setShowActions] = useState(false)

  const handleClick = () => {
    if (memorial) {
      onSelect(memorial)
    } else {
      setShowActions(true)
    }
  }

  return (
    <div 
      className={`parcel ${memorial ? 'occupied' : ''} ${showActions ? 'show-actions' : ''}`}
      onClick={handleClick}
    >
      {memorial ? (
        <Tombstone memorial={memorial} />
      ) : (
        <>
          <div className="empty-parcel">
            <span>Parcela Disponible</span>
            <div className="parcel-hint">Haz clic para agregar</div>
          </div>
          {showActions && (
            <ParcelActions
              parcelIndex={parcelIndex}
              onAddTombstone={onAddTombstone}
              onAddFlowers={onAddFlowers}
              onClose={() => setShowActions(false)}
            />
          )}
        </>
      )}
    </div>
  )
}

export default Parcel