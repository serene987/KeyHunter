import PropTypes from 'prop-types';
import Card from './Card';

const FeatureCard = ({ icon, title, description, color = 'primary' }) => {
  const colorClasses = {
    primary: 'border-primary/10 text-primary',
    accent: 'border-accent/10 text-accent',
    success: 'border-success/10 text-success',
    secondary: 'border-secondary/10 text-secondary',
  };

  return (
    <Card 
      variant="glass" 
      hover 
      className={`p-6 text-center ${colorClasses[color]}`}
    >
      <div className="text-5xl mb-3">{icon}</div>
      <h3 className="font-heading text-xl mb-2">{title}</h3>
      <p className="text-light/70 text-sm">{description}</p>
    </Card>
  );
};

FeatureCard.propTypes = {
  icon: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  color: PropTypes.oneOf(['primary', 'accent', 'success', 'secondary']),
};

export default FeatureCard;
