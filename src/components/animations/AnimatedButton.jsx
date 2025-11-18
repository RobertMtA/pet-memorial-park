import React, { useState } from 'react'
import './AnimatedButton.css'

const AnimatedButton = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'medium',
  icon = null,
  disabled = false,
  className = '',
  ...props 
}) => {
  const [isClicked, setIsClicked] = useState(false)

  const handleClick = (e) => {
    if (disabled) return
    
    setIsClicked(true)
    setTimeout(() => setIsClicked(false), 300)
    
    if (onClick) {
      onClick(e)
    }
  }

  const buttonClass = `
    animated-button 
    animated-button--${variant} 
    animated-button--${size}
    ${isClicked ? 'animated-button--clicked' : ''}
    ${disabled ? 'animated-button--disabled' : ''}
    ${className}
  `.trim()

  return (
    <button 
      className={buttonClass}
      onClick={handleClick}
      disabled={disabled}
      {...props}
    >
      <span className="animated-button__content">
        {icon && <span className="animated-button__icon">{icon}</span>}
        <span className="animated-button__text">{children}</span>
      </span>
      <div className="animated-button__ripple"></div>
      <div className="animated-button__shine"></div>
    </button>
  )
}

export default AnimatedButton