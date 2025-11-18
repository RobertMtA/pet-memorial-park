import React from 'react'
import LikeButton from './LikeButton'
import ShareButton from './ShareButton'
import './Tombstone.css'

const Tombstone = ({ memorial }) => {
  const getTypeClass = (type) => {
    if (!type) return '';
    return type.toLowerCase();
  }

  const handleActionClick = (e) => {
    e.stopPropagation(); // Evitar que se active el click del parcel
  }

  return (
    <div className={`tombstone ${getTypeClass(memorial.type)}`}>
      <div className="tombstone-image">
        {memorial.image && memorial.image !== '/images/default-avatar.png' ? (
          <img src={memorial.image} alt={memorial.name} />
        ) : null}
      </div>
      <div className="tombstone-info">
        <h3>{memorial.name}</h3>
        <p>{memorial.dates}</p>
        <p className="epitaph">{memorial.epitaph}</p>
      </div>
      <div className="tombstone-stats">
        <div className="flowers-count">
          {memorial.flowers.length} 💐
        </div>
        <div className="tombstone-actions" onClick={handleActionClick}>
          <LikeButton 
            memorialId={memorial.id}
            initialLikes={memorial.likes || []}
            compact={true}
          />
          <ShareButton 
            memorialId={memorial.id}
            petName={memorial.name}
            epitaph={memorial.epitaph || memorial.description}
            compact={true}
          />
        </div>
      </div>
    </div>
  )
}

export default Tombstone