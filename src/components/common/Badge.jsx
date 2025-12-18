import './Badge.css';

export const Badge = ({ children, variant = 'default', size = 'medium' }) => {
  const className = `badge badge-${variant} badge-${size}`;
  
  return <span className={className}>{children}</span>;
};
