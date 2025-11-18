import React, { useState, useEffect } from 'react';
import AnimatedAngelWings from './AnimatedAngelWings';
import AngelPuppy from './AngelPuppy';
import AngelKitten from './AngelKitten';
import AngelBunny from './AngelBunny';
import AngelBird from './AngelBird';
import './AngelPetMemorial.css';

const AngelPetMemorial = ({ 
  petType = 'puppy',
  petName = '',
  size = 'medium',
  layout = 'centered', // 'centered', 'wings-behind', 'wings-above'
  showName = true,
  showMessage = true,
  customMessage = '',
  glowColor = '#ffd700',
  petColor = '',
  className = '',
  style = {},
  interactive = true
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showSparkles, setShowSparkles] = useState(false);

  useEffect(() => {
    const sparkleInterval = setInterval(() => {
      setShowSparkles(true);
      setTimeout(() => setShowSparkles(false), 2000);
    }, 5000);

    return () => clearInterval(sparkleInterval);
  }, []);

  const getPetComponent = () => {
    const petProps = {
      size,
      glowColor,
      speed: isHovered ? 'fast' : 'medium',
      ...(petColor && { color: petColor })
    };

    switch (petType.toLowerCase()) {
      case 'puppy':
      case 'dog':
        return <AngelPuppy {...petProps} />;
      case 'kitten':
      case 'cat':
        return <AngelKitten {...petProps} />;
      case 'bunny':
      case 'rabbit':
        return <AngelBunny {...petProps} />;
      case 'bird':
        return <AngelBird {...petProps} />;
      default:
        return <AngelPuppy {...petProps} />;
    }
  };

  const getDefaultMessage = () => {
    const messages = {
      puppy: '🐕 Corriendo libre en el cielo 🌈',
      dog: '🐕 Corriendo libre en el cielo 🌈',
      kitten: '🐱 Jugando entre las nubes 🌤️',
      cat: '🐱 Jugando entre las nubes 🌤️',
      bunny: '🐰 Saltando en prados celestiales 🌸',
      rabbit: '🐰 Saltando en prados celestiales 🌸',
      bird: '🐦 Volando en libertad eterna 🕊️'
    };
    return messages[petType.toLowerCase()] || '💖 Siempre en nuestros corazones 💖';
  };

  const sizeClasses = {
    small: 'memorial-small',
    medium: 'memorial-medium',
    large: 'memorial-large',
    xlarge: 'memorial-xlarge'
  };

  const layoutClasses = {
    centered: 'layout-centered',
    'wings-behind': 'layout-wings-behind',
    'wings-above': 'layout-wings-above'
  };

  return (
    <div 
      className={`angel-pet-memorial ${sizeClasses[size]} ${layoutClasses[layout]} ${className} ${isHovered ? 'hovered' : ''} ${showSparkles ? 'sparkling' : ''}`}
      style={style}
      onMouseEnter={() => interactive && setIsHovered(true)}
      onMouseLeave={() => interactive && setIsHovered(false)}
    >
      <div className="memorial-container">
        {/* Alas de fondo (para layout wings-behind) */}
        {layout === 'wings-behind' && (
          <div className="wings-background">
            <AnimatedAngelWings 
              size={size === 'small' ? 'medium' : size === 'medium' ? 'large' : 'xlarge'}
              glowColor={glowColor}
              speed={isHovered ? 'fast' : 'medium'}
            />
          </div>
        )}

        {/* Alas superiores (para layout wings-above) */}
        {layout === 'wings-above' && (
          <div className="wings-above">
            <AnimatedAngelWings 
              size={size}
              glowColor={glowColor}
              speed={isHovered ? 'fast' : 'medium'}
            />
          </div>
        )}

        {/* Contenedor del animal */}
        <div className="pet-container">
          {getPetComponent()}
          
          {/* Alas laterales (para layout centered) */}
          {layout === 'centered' && (
            <div className="wings-lateral">
              <div className="wing-left-side">
                <AnimatedAngelWings 
                  size={size === 'small' ? 'small' : 'medium'}
                  glowColor={glowColor}
                  speed={isHovered ? 'fast' : 'medium'}
                />
              </div>
              <div className="wing-right-side">
                <AnimatedAngelWings 
                  size={size === 'small' ? 'small' : 'medium'}
                  glowColor={glowColor}
                  speed={isHovered ? 'fast' : 'medium'}
                />
              </div>
            </div>
          )}
        </div>

        {/* Información del memorial */}
        <div className="memorial-info">
          {showName && petName && (
            <h3 className="pet-name">{petName}</h3>
          )}
          
          {showMessage && (
            <p className="memorial-message">
              {customMessage || getDefaultMessage()}
            </p>
          )}
        </div>

        {/* Efectos de partículas especiales */}
        <div className="memorial-effects">
          {/* Partículas de luz */}
          <div className="light-particles">
            {[...Array(8)].map((_, i) => (
              <div 
                key={i} 
                className={`light-particle particle-${i + 1}`}
                style={{
                  '--delay': `${i * 0.3}s`,
                  '--color': glowColor
                }}
              />
            ))}
          </div>

          {/* Rayos de luz */}
          <div className="light-rays">
            {[...Array(6)].map((_, i) => (
              <div 
                key={i} 
                className={`light-ray ray-${i + 1}`}
                style={{
                  '--delay': `${i * 0.5}s`,
                  '--color': glowColor
                }}
              />
            ))}
          </div>

          {/* Corazones flotantes */}
          <div className="floating-hearts">
            {[...Array(4)].map((_, i) => (
              <div 
                key={i} 
                className={`floating-heart heart-${i + 1}`}
                style={{ '--delay': `${i * 0.8}s` }}
              >
                💖
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AngelPetMemorial;