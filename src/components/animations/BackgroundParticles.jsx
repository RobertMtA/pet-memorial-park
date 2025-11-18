import React, { useEffect, useRef } from 'react'
import './BackgroundParticles.css'

const BackgroundParticles = ({ 
  count = 20, 
  color = '#667eea', 
  size = 'small',
  speed = 'slow',
  opacity = 0.1,
  shape = 'circle',
  className = ''
}) => {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Clear existing particles
    container.innerHTML = ''

    // Create particles
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div')
      particle.className = `particle particle--${shape} particle--${size} particle--${speed}`
      
      // Random positioning
      particle.style.left = Math.random() * 100 + '%'
      particle.style.top = Math.random() * 100 + '%'
      
      // Random animation delay
      particle.style.animationDelay = Math.random() * 20 + 's'
      
      // Random animation duration based on speed
      const baseDuration = speed === 'slow' ? 20 : speed === 'medium' ? 15 : 10
      particle.style.animationDuration = (baseDuration + Math.random() * 10) + 's'
      
      // Set color and opacity
      particle.style.backgroundColor = color
      particle.style.opacity = opacity
      
      container.appendChild(particle)
    }
  }, [count, color, size, speed, opacity, shape])

  return (
    <div 
      ref={containerRef}
      className={`background-particles ${className}`}
    />
  )
}

export default BackgroundParticles