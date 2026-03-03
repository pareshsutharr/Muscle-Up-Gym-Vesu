const Card = ({ className = '', children }) => {
  return <div className={`rounded-2.5xl border border-white/60 bg-white/75 p-6 shadow-card ${className}`}>{children}</div>;
};

export default Card;
