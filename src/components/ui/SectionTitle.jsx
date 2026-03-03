import Badge from './Badge';

const SectionTitle = ({ badge, title, text, align = 'left' }) => {
  const centered = align === 'center';

  return (
    <div className={`${centered ? 'mx-auto text-center' : ''} mb-10 max-w-2xl`}>
      {badge && <Badge className="mb-4">{badge}</Badge>}
      <h2 className="text-3xl font-extrabold tracking-tight text-studio-ink sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-base text-studio-muted sm:text-lg">{text}</p>}
    </div>
  );
};

export default SectionTitle;
