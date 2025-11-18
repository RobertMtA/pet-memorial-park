import React from 'react';
import './AngelPets.css';

const AngelKitten = ({ 
  size = 'medium', 
  color = '#FF6B35',
  glowColor = '#ffd700',
  speed = 'medium',
  className = '',
  style = {}
}) => {
  const sizeClasses = {
    small: 'angel-pet-small',
    medium: 'angel-pet-medium',
    large: 'angel-pet-large'
  };

  const speedClasses = {
    slow: 'angel-pet-slow',
    medium: 'angel-pet-medium-speed',
    fast: 'angel-pet-fast'
  };

  return (
    <div 
      className={`angel-kitten ${sizeClasses[size]} ${speedClasses[speed]} ${className}`}
      style={style}
    >
      <svg
        viewBox="0 0 120 100"
        className="angel-pet-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="kittenGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          
          <radialGradient id="kittenGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={color} stopOpacity="1"/>
            <stop offset="70%" stopColor="#E55A2B" stopOpacity="0.9"/>
            <stop offset="100%" stopColor={color} stopOpacity="0.8"/>
          </radialGradient>

          <radialGradient id="haloGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={glowColor} stopOpacity="0.8"/>
            <stop offset="70%" stopColor={glowColor} stopOpacity="0.4"/>
            <stop offset="100%" stopColor={glowColor} stopOpacity="0.1"/>
          </radialGradient>
        </defs>

        {/* Halo angelical */}
        <ellipse 
          cx="60" 
          cy="25" 
          rx="25" 
          ry="8" 
          fill="url(#haloGradient)"
          className="halo"
        />

        {/* Alas pequeñas */}
        <g className="kitten-wings">
          {/* Ala izquierda */}
          <path
            d="M35 45 Q25 35, 20 25 Q25 20, 35 30 Q40 35, 45 45 Q40 50, 35 45"
            fill="#ffffff"
            fillOpacity="0.9"
            filter="url(#kittenGlow)"
            className="wing wing-left"
          />
          {/* Ala derecha */}
          <path
            d="M85 45 Q95 35, 100 25 Q95 20, 85 30 Q80 35, 75 45 Q80 50, 85 45"
            fill="#ffffff"
            fillOpacity="0.9"
            filter="url(#kittenGlow)"
            className="wing wing-right"
          />
        </g>

        {/* Cuerpo del gatito */}
        <g className="kitten-body">
          {/* Cabeza */}
          <circle cx="60" cy="45" r="16" fill="url(#kittenGradient)" className="head"/>
          
          {/* Orejas puntiagudas */}
          <path d="M48 32 L52 20 L56 32 Z" fill={color} className="ear ear-left"/>
          <path d="M64 32 L68 20 L72 32 Z" fill={color} className="ear ear-right"/>
          <path d="M50 30 L52 22 L54 30 Z" fill="#FFB6C1" className="ear-inner ear-inner-left"/>
          <path d="M66 30 L68 22 L70 30 Z" fill="#FFB6C1" className="ear-inner ear-inner-right"/>
          
          {/* Hocico triangular */}
          <path d="M60 50 L55 55 L65 55 Z" fill="#FFB6C1" className="snout"/>
          
          {/* Nariz */}
          <path d="M60 52 L58 54 L62 54 Z" fill="#FF69B4" className="nose"/>
          
          {/* Ojos almendrados */}
          <ellipse cx="54" cy="42" rx="3" ry="2" fill="#32CD32" className="eye eye-left"/>
          <ellipse cx="66" cy="42" rx="3" ry="2" fill="#32CD32" className="eye eye-right"/>
          <ellipse cx="54" cy="42" rx="1" ry="2" fill="#000" className="pupil pupil-left"/>
          <ellipse cx="66" cy="42" rx="1" ry="2" fill="#000" className="pupil pupil-right"/>
          <circle cx="54.5" cy="41" r="0.5" fill="#fff" className="eye-shine eye-shine-left"/>
          <circle cx="66.5" cy="41" r="0.5" fill="#fff" className="eye-shine eye-shine-right"/>
          
          {/* Bigotes */}
          <line x1="40" y1="48" x2="50" y2="47" stroke="#000" strokeWidth="1" className="whisker whisker-1"/>
          <line x1="40" y1="52" x2="50" y2="50" stroke="#000" strokeWidth="1" className="whisker whisker-2"/>
          <line x1="70" y1="47" x2="80" y2="48" stroke="#000" strokeWidth="1" className="whisker whisker-3"/>
          <line x1="70" y1="50" x2="80" y2="52" stroke="#000" strokeWidth="1" className="whisker whisker-4"/>
          
          {/* Cuerpo */}
          <ellipse cx="60" cy="70" rx="12" ry="16" fill="url(#kittenGradient)" className="body"/>
          
          {/* Cola curvada */}
          <path
            d="M72 75 Q85 70, 90 55 Q92 60, 88 65 Q80 75, 72 75"
            fill={color}
            className="tail"
          />
          
          {/* Patas */}
          <ellipse cx="52" cy="83" rx="2.5" ry="6" fill={color} className="paw paw-1"/>
          <ellipse cx="60" cy="85" rx="2.5" ry="6" fill={color} className="paw paw-2"/>
          <ellipse cx="68" cy="83" rx="2.5" ry="6" fill={color} className="paw paw-3"/>
        </g>

        {/* Partículas celestiales */}
        <g className="celestial-particles">
          <circle cx="25" cy="30" r="1" fill={glowColor} className="particle particle-1">
            <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite"/>
          </circle>
          <circle cx="95" cy="35" r="0.8" fill={glowColor} className="particle particle-2">
            <animate attributeName="opacity" values="0;1;0" dur="2.5s" repeatCount="indefinite"/>
          </circle>
          <circle cx="40" cy="20" r="1.2" fill={glowColor} className="particle particle-3">
            <animate attributeName="opacity" values="0;1;0" dur="3s" repeatCount="indefinite"/>
          </circle>
          <circle cx="80" cy="25" r="0.9" fill={glowColor} className="particle particle-4">
            <animate attributeName="opacity" values="0;1;0" dur="2.2s" repeatCount="indefinite"/>
          </circle>
        </g>
      </svg>
    </div>
  );
};

export default AngelKitten;