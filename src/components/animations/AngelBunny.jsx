import React from 'react';
import './AngelPets.css';

const AngelBunny = ({ 
  size = 'medium', 
  color = '#F5F5DC',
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
      className={`angel-bunny ${sizeClasses[size]} ${speedClasses[speed]} ${className}`}
      style={style}
    >
      <svg
        viewBox="0 0 120 110"
        className="angel-pet-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="bunnyGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          
          <radialGradient id="bunnyGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={color} stopOpacity="1"/>
            <stop offset="70%" stopColor="#E6E6FA" stopOpacity="0.9"/>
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
        <g className="bunny-wings">
          {/* Ala izquierda */}
          <path
            d="M35 50 Q25 40, 20 30 Q25 25, 35 35 Q40 40, 45 50 Q40 55, 35 50"
            fill="#ffffff"
            fillOpacity="0.9"
            filter="url(#bunnyGlow)"
            className="wing wing-left"
          />
          {/* Ala derecha */}
          <path
            d="M85 50 Q95 40, 100 30 Q95 25, 85 35 Q80 40, 75 50 Q80 55, 85 50"
            fill="#ffffff"
            fillOpacity="0.9"
            filter="url(#bunnyGlow)"
            className="wing wing-right"
          />
        </g>

        {/* Cuerpo del conejito */}
        <g className="bunny-body">
          {/* Orejas largas */}
          <ellipse cx="52" cy="35" rx="4" ry="18" fill={color} className="ear ear-left"/>
          <ellipse cx="68" cy="35" rx="4" ry="18" fill={color} className="ear ear-right"/>
          <ellipse cx="52" cy="35" rx="2" ry="12" fill="#FFB6C1" className="ear-inner ear-inner-left"/>
          <ellipse cx="68" cy="35" rx="2" ry="12" fill="#FFB6C1" className="ear-inner ear-inner-right"/>
          
          {/* Cabeza */}
          <ellipse cx="60" cy="50" rx="15" ry="12" fill="url(#bunnyGradient)" className="head"/>
          
          {/* Hocico */}
          <ellipse cx="60" cy="55" rx="6" ry="4" fill="#FFB6C1" className="snout"/>
          
          {/* Nariz */}
          <ellipse cx="60" cy="53" rx="1.5" ry="1" fill="#FF69B4" className="nose"/>
          
          {/* Ojos grandes */}
          <circle cx="55" cy="47" r="3" fill="#000" className="eye eye-left"/>
          <circle cx="65" cy="47" r="3" fill="#000" className="eye eye-right"/>
          <circle cx="55.5" cy="46" r="1" fill="#fff" className="eye-shine eye-shine-left"/>
          <circle cx="65.5" cy="46" r="1" fill="#fff" className="eye-shine eye-shine-right"/>
          
          {/* Bigotes */}
          <line x1="45" y1="53" x2="52" y2="52" stroke="#000" strokeWidth="1" className="whisker whisker-1"/>
          <line x1="45" y1="57" x2="52" y2="55" stroke="#000" strokeWidth="1" className="whisker whisker-2"/>
          <line x1="68" y1="52" x2="75" y2="53" stroke="#000" strokeWidth="1" className="whisker whisker-3"/>
          <line x1="68" y1="55" x2="75" y2="57" stroke="#000" strokeWidth="1" className="whisker whisker-4"/>
          
          {/* Cuerpo redondo */}
          <ellipse cx="60" cy="75" rx="14" ry="18" fill="url(#bunnyGradient)" className="body"/>
          
          {/* Cola esponjosa */}
          <circle cx="75" cy="80" r="6" fill={color} className="tail"/>
          
          {/* Patas traseras */}
          <ellipse cx="50" cy="90" rx="4" ry="8" fill={color} className="paw paw-1"/>
          <ellipse cx="70" cy="90" rx="4" ry="8" fill={color} className="paw paw-2"/>
          
          {/* Patas delanteras */}
          <ellipse cx="55" cy="85" rx="2.5" ry="6" fill={color} className="paw paw-3"/>
          <ellipse cx="65" cy="85" rx="2.5" ry="6" fill={color} className="paw paw-4"/>
        </g>

        {/* Partículas celestiales */}
        <g className="celestial-particles">
          <circle cx="25" cy="35" r="1" fill={glowColor} className="particle particle-1">
            <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite"/>
          </circle>
          <circle cx="95" cy="40" r="0.8" fill={glowColor} className="particle particle-2">
            <animate attributeName="opacity" values="0;1;0" dur="2.5s" repeatCount="indefinite"/>
          </circle>
          <circle cx="40" cy="25" r="1.2" fill={glowColor} className="particle particle-3">
            <animate attributeName="opacity" values="0;1;0" dur="3s" repeatCount="indefinite"/>
          </circle>
          <circle cx="80" cy="30" r="0.9" fill={glowColor} className="particle particle-4">
            <animate attributeName="opacity" values="0;1;0" dur="2.2s" repeatCount="indefinite"/>
          </circle>
        </g>
      </svg>
    </div>
  );
};

export default AngelBunny;