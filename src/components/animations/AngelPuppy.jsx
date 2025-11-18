import React from 'react';
import './AngelPets.css';

const AngelPuppy = ({ 
  size = 'medium', 
  color = '#8B4513',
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
      className={`angel-puppy ${sizeClasses[size]} ${speedClasses[speed]} ${className}`}
      style={style}
    >
      <svg
        viewBox="0 0 120 100"
        className="angel-pet-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="puppyGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          
          <radialGradient id="puppyGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={color} stopOpacity="1"/>
            <stop offset="70%" stopColor="#654321" stopOpacity="0.9"/>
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
        <g className="puppy-wings">
          {/* Ala izquierda */}
          <path
            d="M35 45 Q25 35, 20 25 Q25 20, 35 30 Q40 35, 45 45 Q40 50, 35 45"
            fill="#ffffff"
            fillOpacity="0.9"
            filter="url(#puppyGlow)"
            className="wing wing-left"
          />
          {/* Ala derecha */}
          <path
            d="M85 45 Q95 35, 100 25 Q95 20, 85 30 Q80 35, 75 45 Q80 50, 85 45"
            fill="#ffffff"
            fillOpacity="0.9"
            filter="url(#puppyGlow)"
            className="wing wing-right"
          />
        </g>

        {/* Cuerpo del perrito */}
        <g className="puppy-body">
          {/* Cabeza */}
          <ellipse cx="60" cy="45" rx="18" ry="15" fill="url(#puppyGradient)" className="head"/>
          
          {/* Orejas */}
          <ellipse cx="48" cy="35" rx="6" ry="10" fill={color} className="ear ear-left"/>
          <ellipse cx="72" cy="35" rx="6" ry="10" fill={color} className="ear ear-right"/>
          
          {/* Hocico */}
          <ellipse cx="60" cy="52" rx="8" ry="6" fill="#DEB887" className="snout"/>
          
          {/* Nariz */}
          <ellipse cx="60" cy="50" rx="2" ry="1.5" fill="#000" className="nose"/>
          
          {/* Ojos */}
          <circle cx="55" cy="42" r="2" fill="#000" className="eye eye-left"/>
          <circle cx="65" cy="42" r="2" fill="#000" className="eye eye-right"/>
          <circle cx="55.5" cy="41.5" r="0.5" fill="#fff" className="eye-shine eye-shine-left"/>
          <circle cx="65.5" cy="41.5" r="0.5" fill="#fff" className="eye-shine eye-shine-right"/>
          
          {/* Cuerpo */}
          <ellipse cx="60" cy="70" rx="12" ry="18" fill="url(#puppyGradient)" className="body"/>
          
          {/* Cola */}
          <path
            d="M72 75 Q85 70, 90 60 Q88 65, 80 70 Q75 75, 72 75"
            fill={color}
            className="tail"
          />
          
          {/* Patas */}
          <ellipse cx="52" cy="85" rx="3" ry="8" fill={color} className="paw paw-1"/>
          <ellipse cx="60" cy="87" rx="3" ry="8" fill={color} className="paw paw-2"/>
          <ellipse cx="68" cy="85" rx="3" ry="8" fill={color} className="paw paw-3"/>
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

export default AngelPuppy;