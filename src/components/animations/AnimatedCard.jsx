import React, { useState, useRef } from 'react'
import './AnimatedCard.css'

const AnimatedCard = ({
  children,
  variant = 'default',
  hover = true,
  tilt = false,
  glow = false,
  className = '',
  onClick,
  ...props
}) => {
  const [isHovered, setIsHovered] = useState(false)
  const [tiltStyle, setTiltStyle] = useState({})
  const cardRef = useRef(null)

  const handleMouseEnter = () => {
    setIsHovered(true)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    if (tilt) {
      setTiltStyle({})
    }
  }

  const handleMouseMove = (e) => {
    if (!tilt || !cardRef.current) return

    const card = cardRef.current
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = (y - centerY) / 10
    const rotateY = (centerX - x) / 10

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`,
    })
  }

  const cardClass = `
    animated-card
    animated-card--${variant}
    ${hover ? 'animated-card--hoverable' : ''}
    ${tilt ? 'animated-card--tiltable' : ''}
    ${glow ? 'animated-card--glow' : ''}
    ${isHovered ? 'animated-card--hovered' : ''}
    ${onClick ? 'animated-card--clickable' : ''}
    ${className}
  `.trim()

  return (
    <div
      ref={cardRef}
      className={cardClass}
      style={tiltStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      {...props}
    >
      <div className="animated-card__content">
        {children}
      </div>
      {glow && <div className="animated-card__glow"></div>}
      <div className="animated-card__shine"></div>
    </div>
  )
}

export default AnimatedCard