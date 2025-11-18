import React from 'react';
import './AngelPets.css';

const AngelBird = ({ 
  size = 'medium', 
  color = '#87CEEB',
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
      className={`angel-bird ${sizeClasses[size]} ${speedClasses[speed]} ${className}`}
      style={style}
    >
      <svg
        viewBox="0 0 120 100"
        className="angel-pet-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="birdGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          
          <radialGradient id="birdGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={color} stopOpacity="1"/>
            <stop offset="70%" stopColor="#6495ED" stopOpacity="0.9"/>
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
          cy="20" 
          rx="25" 
          ry="8" 
          fill="url(#haloGradient)"
          className="halo"
        />

        {/* Alas grandes del pájaro */}
        <g className="bird-wings">
          {/* Ala izquierda */}
          <path
            d="M30 45 Q15 35, 10 20 Q20 15, 35 25 Q45 35, 50 50 Q40 55, 30 45"
            fill="#ffffff"
            fillOpacity="0.95"
            filter="url(#birdGlow)"
            className="wing wing-left"
          />
          {/* Plumas del ala izquierda */}
          <path
            d="M25 40 Q15 30, 12 18 Q18 16, 28 26 Q35 32, 38 42"
            fill="#f0f8ff"
            fillOpacity="0.8"
            className="wing-feather wing-feather-left"
          />
          
          {/* Ala derecha */}
          <path
            d="M90 45 Q105 35, 110 20 Q100 15, 85 25 Q75 35, 70 50 Q80 55, 90 45"
            fill="#ffffff"
            fillOpacity="0.95"
            filter="url(#birdGlow)"
            className="wing wing-right"
          />
          {/* Plumas del ala derecha */}
          <path
            d="M95 40 Q105 30, 108 18 Q102 16, 92 26 Q85 32, 82 42"
            fill="#f0f8ff"
            fillOpacity="0.8"
            className="wing-feather wing-feather-right"
          />
        </g>

        {/* Cuerpo del pajarito */}
        <g className="bird-body">
          {/* Cabeza */}
          <circle cx="60" cy="40" r="12" fill="url(#birdGradient)" className="head"/>
          
          {/* Pico */}
          <path d="M60 45 L55 50 L65 50 Z" fill="#FFA500" className="beak"/>
          
          {/* Ojos */}
          <circle cx="56" cy="37" r="2.5" fill="#000" className="eye eye-left"/>
          <circle cx="64" cy="37" r="2.5" fill="#000" className="eye eye-right"/>
          <circle cx="56.5" cy="36" r="0.8" fill="#fff" className="eye-shine eye-shine-left"/>
          <circle cx="64.5" cy="36" r="0.8" fill="#fff" className="eye-shine eye-shine-right"/>
          
          {/* Cresta */}
          <path d="M55 28 L60 22 L65 28" fill={color} className="crest"/>
          
          {/* Cuerpo */}
          <ellipse cx="60" cy="65" rx="10" ry="15" fill="url(#birdGradient)" className="body"/>
          
          {/* Cola */}
          <path
            d="M70 70 Q85 65, 95 55 Q90 60, 80 68 Q75 72, 70 70"
            fill={color}
            className="tail"
          />
          
          {/* Patas */}
          <line x1="55" y1="78" x2="55" y2="85" stroke="#FFA500" strokeWidth="2" className="leg leg-left"/>
          <line x1="65" y1="78" x2="65" y2="85" stroke="#FFA500" strokeWidth="2" className="leg leg-right"/>
          
          {/* Garras */}
          <path d="M52 85 L50 87 M55 85 L55 87 M58 85 L60 87" stroke="#FFA500" strokeWidth="1.5" className="claw claw-left"/>
          <path d="M62 85 L60 87 M65 85 L65 87 M68 85 L70 87" stroke="#FFA500" strokeWidth="1.5" className="claw claw-right"/>
        </g>

        {/* Partículas celestiales */}
        <g className="celestial-particles">
          <circle cx="20" cy="25" r="1" fill={glowColor} className="particle particle-1">
            <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite"/>
          </circle>
          <circle cx="100" cy="30" r="0.8" fill={glowColor} className="particle particle-2">
            <animate attributeName="opacity" values="0;1;0" dur="2.5s" repeatCount="indefinite"/>
          </circle>
          <circle cx="35" cy="15" r="1.2" fill={glowColor} className="particle particle-3">
            <animate attributeName="opacity" values="0;1;0" dur="3s" repeatCount="indefinite"/>
          </circle>
          <circle cx="85" cy="20" r="0.9" fill={glowColor} className="particle particle-4">
            <animate attributeName="opacity" values="0;1;0" dur="2.2s" repeatCount="indefinite"/>
          </circle>
        </g>
      </svg>
    </div>
  );
};

export default AngelBird;