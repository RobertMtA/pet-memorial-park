import React from 'react'
import './AnimatedPaw.css'

const AnimatedPaw = ({ size = 32, color = '#667eea', className = '' }) => {
  return (
    <div className={`animated-paw ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Almohadilla principal */}
        <ellipse
          cx="16"
          cy="22"
          rx="6"
          ry="4"
          fill={color}
          className="paw-pad main-pad"
        />
        
        {/* Dedos de la pata */}
        <ellipse
          cx="10"
          cy="14"
          rx="2.5"
          ry="3.5"
          fill={color}
          className="paw-pad toe-1"
        />
        <ellipse
          cx="16"
          cy="12"
          rx="2.5"
          ry="3.5"
          fill={color}
          className="paw-pad toe-2"
        />
        <ellipse
          cx="22"
          cy="14"
          rx="2.5"
          ry="3.5"
          fill={color}
          className="paw-pad toe-3"
        />
        <ellipse
          cx="16"
          cy="8"
          rx="2"
          ry="3"
          fill={color}
          className="paw-pad toe-4"
        />
        
        {/* Efectos de brillo */}
        <ellipse
          cx="14"
          cy="20"
          rx="2"
          ry="1.5"
          fill="rgba(255,255,255,0.3)"
          className="paw-shine"
        />
      </svg>
    </div>
  )
}

export default AnimatedPaw