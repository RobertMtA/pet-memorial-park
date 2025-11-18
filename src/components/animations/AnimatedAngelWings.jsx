import React from 'react';
import './AnimatedAngelWings.css';

const AnimatedAngelWings = ({ 
  size = 'medium', 
  color = '#ffffff', 
  glowColor = '#ffd700',
  speed = 'medium',
  className = '',
  style = {}
}) => {
  const sizeClasses = {
    small: 'wings-small',
    medium: 'wings-medium',
    large: 'wings-large',
    xlarge: 'wings-xlarge'
  };

  const speedClasses = {
    slow: 'wings-slow',
    medium: 'wings-medium-speed',
    fast: 'wings-fast'
  };

  return (
    <div 
      className={`animated-angel-wings ${sizeClasses[size]} ${speedClasses[speed]} ${className}`}
      style={style}
    >
      <svg
        viewBox="0 0 200 120"
        className="wings-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          
          <linearGradient id="wingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.9"/>
            <stop offset="50%" stopColor={glowColor} stopOpacity="0.7"/>
            <stop offset="100%" stopColor={color} stopOpacity="0.9"/>
          </linearGradient>
          
          <radialGradient id="featherGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={color} stopOpacity="1"/>
            <stop offset="70%" stopColor={glowColor} stopOpacity="0.8"/>
            <stop offset="100%" stopColor={color} stopOpacity="0.6"/>
          </radialGradient>
        </defs>

        {/* Ala Izquierda */}
        <g className="wing-left">
          {/* Plumas principales */}
          <path
            d="M20 60 Q10 40, 5 20 Q15 15, 25 25 Q30 35, 35 50 Q40 55, 45 60 Q35 65, 20 60"
            fill="url(#wingGradient)"
            filter="url(#glow)"
            className="feather feather-1"
          />
          <path
            d="M35 65 Q25 45, 20 25 Q30 20, 40 30 Q45 40, 50 55 Q55 60, 60 65 Q50 70, 35 65"
            fill="url(#featherGradient)"
            filter="url(#glow)"
            className="feather feather-2"
          />
          <path
            d="M50 70 Q40 50, 35 30 Q45 25, 55 35 Q60 45, 65 60 Q70 65, 75 70 Q65 75, 50 70"
            fill="url(#wingGradient)"
            filter="url(#glow)"
            className="feather feather-3"
          />
          <path
            d="M65 75 Q55 55, 50 35 Q60 30, 70 40 Q75 50, 80 65 Q85 70, 90 75 Q80 80, 65 75"
            fill="url(#featherGradient)"
            filter="url(#glow)"
            className="feather feather-4"
          />
        </g>

        {/* Ala Derecha */}
        <g className="wing-right">
          {/* Plumas principales */}
          <path
            d="M180 60 Q190 40, 195 20 Q185 15, 175 25 Q170 35, 165 50 Q160 55, 155 60 Q165 65, 180 60"
            fill="url(#wingGradient)"
            filter="url(#glow)"
            className="feather feather-1"
          />
          <path
            d="M165 65 Q175 45, 180 25 Q170 20, 160 30 Q155 40, 150 55 Q145 60, 140 65 Q150 70, 165 65"
            fill="url(#featherGradient)"
            filter="url(#glow)"
            className="feather feather-2"
          />
          <path
            d="M150 70 Q160 50, 165 30 Q155 25, 145 35 Q140 45, 135 60 Q130 65, 125 70 Q135 75, 150 70"
            fill="url(#wingGradient)"
            filter="url(#glow)"
            className="feather feather-3"
          />
          <path
            d="M135 75 Q145 55, 150 35 Q140 30, 130 40 Q125 50, 120 65 Q115 70, 110 75 Q120 80, 135 75"
            fill="url(#featherGradient)"
            filter="url(#glow)"
            className="feather feather-4"
          />
        </g>

        {/* Partículas de luz */}
        <g className="light-particles">
          <circle cx="30" cy="30" r="1.5" fill={glowColor} className="particle particle-1">
            <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite"/>
          </circle>
          <circle cx="170" cy="35" r="1" fill={glowColor} className="particle particle-2">
            <animate attributeName="opacity" values="0;1;0" dur="2.5s" repeatCount="indefinite"/>
          </circle>
          <circle cx="100" cy="25" r="1.2" fill={glowColor} className="particle particle-3">
            <animate attributeName="opacity" values="0;1;0" dur="3s" repeatCount="indefinite"/>
          </circle>
          <circle cx="60" cy="40" r="0.8" fill={glowColor} className="particle particle-4">
            <animate attributeName="opacity" values="0;1;0" dur="2.2s" repeatCount="indefinite"/>
          </circle>
          <circle cx="140" cy="45" r="1.3" fill={glowColor} className="particle particle-5">
            <animate attributeName="opacity" values="0;1;0" dur="2.8s" repeatCount="indefinite"/>
          </circle>
        </g>
      </svg>
    </div>
  );
};

export default AnimatedAngelWings;