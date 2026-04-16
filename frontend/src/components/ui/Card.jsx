import PropTypes from 'prop-types';

const Card = ({ 
  children, 
  variant = 'default', 
  className = '',
  hover = false,
  glow = false 
}) => {
  const variants = {
    default: 'bg-dark/80 border-primary/20',
    glass: 'bg-dark/60 border-light/10',
    solid: 'bg-dark border-primary/30',
    accent: 'bg-darker/90 border-accent/20',
  };

  const hoverClass = hover ? 'hover:border-primary/50 hover:shadow-glow transition-all duration-300 cursor-pointer' : '';
  const glowClass = glow ? 'shadow-glow' : '';

  return (
    <div 
      className={`
        backdrop-blur-lg rounded-xl border
        ${variants[variant]}
        ${hoverClass}
        ${glowClass}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

Card.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['default', 'glass', 'solid', 'accent']),
  className: PropTypes.string,
  hover: PropTypes.bool,
  glow: PropTypes.bool,
};

export default Card;
