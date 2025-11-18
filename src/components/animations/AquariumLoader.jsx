import React from 'react';
import './AquariumLoader.css';

const AquariumLoader = () => {
  return (
    <div className="aquarium-container">
      <svg
        width="600"
        height="350"
        viewBox="0 0 600 350"
        xmlns="http://www.w3.org/2000/svg"
        className="aquarium-svg"
      >
        {/* Pecera - Fondo del agua */}
        <defs>
          <linearGradient id="waterGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#87CEEB" />
            <stop offset="50%" stopColor="#4682B4" />
            <stop offset="100%" stopColor="#1E90FF" />
          </linearGradient>
          
          <radialGradient id="bubbleGradient" cx="30%" cy="30%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.8)" />
            <stop offset="70%" stopColor="rgba(255,255,255,0.4)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
          </radialGradient>
        </defs>

        {/* Fondo de la pecera */}
        <rect 
          x="50" 
          y="50" 
          width="500" 
          height="250" 
          rx="20" 
          fill="url(#waterGradient)" 
          stroke="#2563eb" 
          strokeWidth="4"
        />
        
        {/* Arena del fondo */}
        <ellipse 
          cx="300" 
          cy="280" 
          rx="220" 
          ry="25" 
          fill="#d4a574"
        />

        {/* Plantas acuáticas */}
        <path 
          d="M100 280 Q105 250 110 220 Q115 190 120 160" 
          stroke="#22c55e" 
          strokeWidth="4" 
          fill="none"
        />
        <path 
          d="M480 280 Q475 250 470 220 Q465 190 460 160" 
          stroke="#16a34a" 
          strokeWidth="4" 
          fill="none"
        />
        <path 
          d="M150 280 Q155 260 160 240 Q165 220 170 200" 
          stroke="#15803d" 
          strokeWidth="3" 
          fill="none"
        />

        {/* Pez 1 - Pez dorado */}
        <g className="fish fish-1">
          <ellipse cx="180" cy="150" rx="25" ry="15" fill="#fbbf24"/>
          <path d="M155 150 L140 140 L140 160 Z" fill="#f59e0b"/>
          <circle cx="190" cy="145" r="3" fill="#000"/>
        </g>
        
        {/* Pez 2 - Pez azul */}
        <g className="fish fish-2">
          <ellipse cx="350" cy="200" rx="20" ry="12" fill="#3b82f6"/>
          <path d="M330 200 L315 190 L315 210 Z" fill="#1d4ed8"/>
          <circle cx="360" cy="195" r="2" fill="#000"/>
        </g>
        
        {/* Pez 3 - Pez rosa */}
        <g className="fish fish-3">
          <ellipse cx="450" cy="120" rx="18" ry="10" fill="#ec4899"/>
          <path d="M432 120 L420 112 L420 128 Z" fill="#be185d"/>
          <circle cx="458" cy="117" r="2" fill="#000"/>
        </g>
        
        {/* Pez 4 - Pez verde */}
        <g className="fish fish-4">
          <ellipse cx="250" cy="240" rx="22" ry="13" fill="#10b981"/>
          <path d="M228 240 L213 230 L213 250 Z" fill="#047857"/>
          <circle cx="260" cy="235" r="2" fill="#000"/>
        </g>

        {/* Burbujas */}
        <g className="bubbles">
          <circle cx="400" cy="250" r="4" fill="#ffffff" opacity="0.7" className="bubble bubble-1"/>
          <circle cx="200" cy="200" r="3" fill="#ffffff" opacity="0.6" className="bubble bubble-2"/>
          <circle cx="500" cy="180" r="5" fill="#ffffff" opacity="0.8" className="bubble bubble-3"/>
          <circle cx="150" cy="120" r="2" fill="#ffffff" opacity="0.5" className="bubble bubble-4"/>
          <circle cx="450" cy="220" r="3" fill="#ffffff" opacity="0.7" className="bubble bubble-5"/>
        </g>
        
        {/* Decoración - Castillo */}
        <g className="castle">
          <rect x="380" y="240" width="40" height="40" fill="#8b5a3c"/>
          <rect x="385" y="235" width="8" height="10" fill="#654321"/>
          <rect x="407" y="235" width="8" height="10" fill="#654321"/>
          <polygon points="380,240 400,220 420,240" fill="#a0522d"/>
        </g>
      </svg>
    </div>
  );
};

export default AquariumLoader;