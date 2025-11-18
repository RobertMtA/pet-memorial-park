import React from 'react'
import './FloatingElements.css'

const FloatingElements = ({ count = 6, className = '' }) => {
  const elements = Array.from({ length: count }, (_, index) => (
    <div key={index} className={`floating-element element-${index + 1}`}>
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        {/* Diferentes formas para cada elemento */}
        {index % 4 === 0 && (
          // Corazón pequeño
          <path
            d="M10 17.5l-1.2-1.1C4.4 12.36 2 9.28 2 6.5 2 4.42 3.42 3 5.5 3c1.04 0 2.04.52 2.5 1.09C8.46 3.52 9.46 3 10.5 3 12.58 3 14 4.42 14 6.5c0 2.78-2.4 5.86-6.8 9.9L10 17.5z"
            fill="rgba(255, 107, 107, 0.6)"
          />
        )}
        {index % 4 === 1 && (
          // Estrella
          <path
            d="M10 2l2.09 6.26L18 8.27l-4.91 4.26L15.18 18 10 15.27 4.82 18l2.09-5.47L2 8.27l5.91-.01L10 2z"
            fill="rgba(255, 206, 84, 0.6)"
          />
        )}
        {index % 4 === 2 && (
          // Círculo
          <circle cx="10" cy="10" r="6" fill="rgba(102, 126, 234, 0.6)" />
        )}
        {index % 4 === 3 && (
          // Huella pequeña
          <g>
            <ellipse cx="10" cy="14" rx="3" ry="2" fill="rgba(118, 75, 162, 0.6)" />
            <ellipse cx="7" cy="9" rx="1.5" ry="2" fill="rgba(118, 75, 162, 0.6)" />
            <ellipse cx="10" cy="8" rx="1.5" ry="2" fill="rgba(118, 75, 162, 0.6)" />
            <ellipse cx="13" cy="9" rx="1.5" ry="2" fill="rgba(118, 75, 162, 0.6)" />
          </g>
        )}
      </svg>
    </div>
  ))

  return (
    <div className={`floating-elements-container ${className}`}>
      {elements}
    </div>
  )
}

export default FloatingElements