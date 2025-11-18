import React from 'react'
import './AnimatedHeart.css'

const AnimatedHeart = ({ size = 24, color = '#ff6b6b', className = '' }) => {
  return (
    <div className={`animated-heart ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill={color}
          className="heart-path"
        />
        {/* Partículas flotantes */}
        <g className="heart-particles">
          <circle cx="8" cy="6" r="1" fill={color} opacity="0.6" className="particle particle-1" />
          <circle cx="16" cy="8" r="0.8" fill={color} opacity="0.5" className="particle particle-2" />
          <circle cx="6" cy="12" r="0.6" fill={color} opacity="0.4" className="particle particle-3" />
          <circle cx="18" cy="14" r="0.7" fill={color} opacity="0.5" className="particle particle-4" />
        </g>
      </svg>
    </div>
  )
}

export default AnimatedHeart