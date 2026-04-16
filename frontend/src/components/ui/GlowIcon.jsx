import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

const GlowIcon = ({ color = '#F7B801', size = 96 }) => {
  const [glowIntensity, setGlowIntensity] = useState(0.5);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlowIntensity(prev => (prev === 0.5 ? 1 : 0.5));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <svg 
      className="animate-float" 
      width={size}
      height={size}
      fill={color}
      viewBox="0 0 24 24"
      style={{ 
        filter: `drop-shadow(0 0 ${glowIntensity * 30}px ${color})`,
        transition: 'filter 2s ease-in-out'
      }}
    >
      <path d="M7 14c-1.66 0-3 1.34-3 3 0 1.31-1.16 2-2 2 .92 1.22 2.49 2 4 2 2.21 0 4-1.79 4-4 0-1.66-1.34-3-3-3zm13.71-9.37l-1.34-1.34c-.39-.39-1.02-.39-1.41 0L9 12.25 11.75 15l8.96-8.96c.39-.39.39-1.02 0-1.41z"/>
    </svg>
  );
};

GlowIcon.propTypes = {
  color: PropTypes.string,
  size: PropTypes.number,
};

export default GlowIcon;
