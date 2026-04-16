import PropTypes from 'prop-types';

export const Heading = ({ children, level = 1, gradient = false, className = '' }) => {
  const Tag = `h${level}`;
  const sizes = {
    1: 'text-5xl md:text-7xl',
    2: 'text-4xl md:text-5xl',
    3: 'text-3xl md:text-4xl',
    4: 'text-2xl md:text-3xl',
    5: 'text-xl md:text-2xl',
    6: 'text-lg md:text-xl',
  };

  const gradientClass = gradient 
    ? 'text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-glow'
    : 'text-light';

  return (
    <Tag className={`font-heading font-bold ${sizes[level]} ${gradientClass} ${className}`}>
      {children}
    </Tag>
  );
};

Heading.propTypes = {
  children: PropTypes.node.isRequired,
  level: PropTypes.oneOf([1, 2, 3, 4, 5, 6]),
  gradient: PropTypes.bool,
  className: PropTypes.string,
};

export const Text = ({ children, variant = 'body', className = '' }) => {
  const variants = {
    body: 'text-light/80 text-base',
    small: 'text-light/70 text-sm',
    large: 'text-light/90 text-lg',
    mono: 'font-mono text-light/60 text-sm',
    accent: 'text-accent font-mono tracking-wider',
  };

  return (
    <p className={`${variants[variant]} ${className}`}>
      {children}
    </p>
  );
};

Text.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['body', 'small', 'large', 'mono', 'accent']),
  className: PropTypes.string,
};
