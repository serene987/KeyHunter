import PropTypes from 'prop-types';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className = '',
  onClick,
  disabled = false,
  fullWidth = false,
  icon = null
}) => {
  const variants = {
    primary: 'bg-gradient-to-r from-primary to-accent text-dark hover:shadow-glow hover:scale-105',
    secondary: 'bg-transparent border-2 border-light/30 text-light hover:border-primary hover:text-primary',
    outline: 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-dark',
    ghost: 'bg-transparent text-light hover:bg-light/10',
    danger: 'bg-danger text-light hover:bg-danger/80',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const widthClass = fullWidth ? 'w-full' : '';
  const disabledClass = disabled ? 'opacity-50 cursor-not-allowed' : '';

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        font-heading font-bold rounded-lg
        transition-all duration-300
        flex items-center justify-center gap-2
        ${variants[variant]}
        ${sizes[size]}
        ${widthClass}
        ${disabledClass}
        ${className}
      `}
    >
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );
};

Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'outline', 'ghost', 'danger']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  className: PropTypes.string,
  onClick: PropTypes.func,
  disabled: PropTypes.bool,
  fullWidth: PropTypes.bool,
  icon: PropTypes.node,
};

export default Button;
