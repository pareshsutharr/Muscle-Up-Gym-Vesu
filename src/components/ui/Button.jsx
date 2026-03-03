const variants = {
  primary:
    'bg-gradient-to-r from-studio-cyan to-studio-violet text-white shadow-glow hover:opacity-95',
  secondary: 'bg-white text-studio-ink border border-studio-line hover:bg-studio-soft',
  ghost: 'bg-white/70 text-studio-ink border border-white/80 hover:bg-white'
};

const sizes = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-11 px-5 text-sm sm:text-base',
  lg: 'h-12 px-6 text-base'
};

const Button = ({
  as = 'button',
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const Comp = as;
  const base = `inline-flex items-center justify-center gap-2 rounded-2xl font-semibold transition ${sizes[size]} ${variants[variant]} ${className}`;

  if (Comp === 'a') {
    return (
      <a href={href} className={base} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Comp className={base} {...props}>
      {children}
    </Comp>
  );
};

export default Button;
