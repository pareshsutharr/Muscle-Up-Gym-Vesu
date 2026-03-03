const Badge = ({ children, className = '' }) => {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-studio-line bg-white px-3 py-1 text-xs font-semibold text-studio-muted ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;
