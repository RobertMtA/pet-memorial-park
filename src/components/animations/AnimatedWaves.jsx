import React from 'react'
import './AnimatedWaves.css'

const AnimatedWaves = ({ 
  color = '#667eea', 
  opacity = 0.1, 
  speed = 'medium',
  height = '200px',
  position = 'bottom',
  className = ''
}) => {
  const waveClass = `animated-waves animated-waves--${position} animated-waves--${speed} ${className}`

  return (
    <div className={waveClass} style={{ height }}>
      <svg
        className="animated-waves__svg"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={color} stopOpacity={opacity} />
            <stop offset="50%" stopColor={color} stopOpacity={opacity * 1.5} />
            <stop offset="100%" stopColor={color} stopOpacity={opacity} />
          </linearGradient>
        </defs>
        
        {/* Wave 1 */}
        <path
          className="animated-waves__path animated-waves__path--1"
          d="M0,60 C300,120 600,0 900,60 C1050,90 1150,30 1200,60 L1200,120 L0,120 Z"
          fill="url(#waveGradient)"
        />
        
        {/* Wave 2 */}
        <path
          className="animated-waves__path animated-waves__path--2"
          d="M0,80 C300,20 600,100 900,40 C1050,10 1150,70 1200,40 L1200,120 L0,120 Z"
          fill={color}
          fillOpacity={opacity * 0.7}
        />
        
        {/* Wave 3 */}
        <path
          className="animated-waves__path animated-waves__path--3"
          d="M0,100 C300,140 600,60 900,100 C1050,130 1150,90 1200,100 L1200,120 L0,120 Z"
          fill={color}
          fillOpacity={opacity * 0.5}
        />
      </svg>
    </div>
  )
}

export default AnimatedWaves