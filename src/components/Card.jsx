import './Card.css';

export default function Card({
  children,
  className = '',
  glow = false,
  padding = 'md',
  onClick,
  style,
}) {
  return (
    <div
      className={`card ${glow ? 'card-glow' : ''} card-pad-${padding} ${className}`}
      onClick={onClick}
      style={style}
    >
      {children}
    </div>
  );
}
