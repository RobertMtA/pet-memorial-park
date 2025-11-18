import React, { useEffect, useRef, useState } from 'react'
import './FadeInUp.css'

const FadeInUp = ({ 
  children, 
  delay = 0, 
  duration = 0.6, 
  distance = 30,
  className = '',
  threshold = 0.1 
}) => {
  const [isVisible, setIsVisible] = useState(false)
  const elementRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold }
    )

    if (elementRef.current) {
      observer.observe(elementRef.current)
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current)
      }
    }
  }, [threshold])

  return (
    <div
      ref={elementRef}
      className={`fade-in-up ${isVisible ? 'visible' : ''} ${className}`}
      style={{
        '--delay': `${delay}s`,
        '--duration': `${duration}s`,
        '--distance': `${distance}px`
      }}
    >
      {children}
    </div>
  )
}

export default FadeInUp