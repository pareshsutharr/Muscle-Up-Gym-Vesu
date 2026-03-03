import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiClock, FiStar, FiUsers } from 'react-icons/fi';
import { fallbackImage, heroImages } from '../data/images';
import { site, trustBadges } from '../data/siteContent';
import { getWhatsAppLink } from '../utils/whatsapp';
import Button from './ui/Button';
import Container from './ui/Container';

const HeroImage = ({ src, alt, className = '' }) => {
  const [loaded, setLoaded] = useState(false);
  const [imgSrc, setImgSrc] = useState(src);

  useEffect(() => {
    setImgSrc(src);
    setLoaded(false);
  }, [src]);

  return (
    <div className={`relative overflow-hidden rounded-2.5xl ${className}`}>
      {!loaded && <div className="absolute inset-0 skeleton-shimmer" />}
      <img
        src={imgSrc}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setImgSrc(fallbackImage)}
        className={`h-full w-full object-cover transition duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
};

const Hero = () => {
  const [active, setActive] = useState(0);
  const wa = getWhatsAppLink(site.whatsapp, `Hi, I want to book a free trial at ${site.name}.`);
  const displayRating = String(site.rating).includes('[') ? '4.9' : site.rating;
  const displayReviews = String(site.reviews).includes('[') ? '200+' : site.reviews;
  const displayHours = String(site.hours).includes('[') ? '10:30 PM' : site.hours;

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % heroImages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about" className="relative overflow-hidden pb-20 pt-32 sm:pt-36">
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" />
      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="mb-4 inline-flex rounded-full border border-studio-line bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wide text-studio-muted">
              Premium Fitness Studio
            </p>
            <h1 className="text-4xl font-black leading-tight tracking-tight text-studio-ink sm:text-5xl lg:text-6xl">
              {site.heroHeadline}
            </h1>
            <p className="mt-5 max-w-xl text-base text-studio-muted sm:text-lg">{site.heroSubtext}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button as="a" href={wa} target="_blank" rel="noreferrer" className="min-w-44">
                Book Free Trial <FiArrowRight />
              </Button>
              <Button as="a" href="#plans" variant="secondary" className="min-w-36">
                View Plans
              </Button>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {trustBadges.map((item) => (
                <div key={item.text} className="glass flex items-center gap-3 rounded-2xl px-4 py-3">
                  <item.icon className="text-studio-violet" />
                  <span className="text-sm font-medium text-studio-ink">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="relative grid gap-4 sm:grid-cols-5"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <HeroImage src={heroImages[active]} alt="Gym highlight" className="h-[420px] sm:col-span-3" />
            <div className="space-y-4 sm:col-span-2">
              <HeroImage src={heroImages[(active + 1) % 3]} alt="Training zone" className="h-48" />
              <HeroImage src={heroImages[(active + 2) % 3]} alt="Strength floor" className="h-48" />
            </div>
            <div className="glass absolute bottom-4 left-4 hidden rounded-2xl px-4 py-3 md:block">
              <p className="mb-1 flex items-center gap-2 text-sm font-semibold text-studio-ink">
                <FiStar className="text-amber-400" /> {displayRating} Rating
              </p>
              <p className="text-xs text-studio-muted">{displayReviews} reviews</p>
            </div>
            <div className="glass absolute right-4 top-6 hidden rounded-2xl px-4 py-3 md:block">
              <p className="mb-1 flex items-center gap-2 text-sm font-semibold text-studio-ink">
                <FiClock className="text-studio-cyan" /> Open till {displayHours}
              </p>
              <p className="text-xs text-studio-muted">All days availability</p>
            </div>
            <div className="glass absolute right-4 bottom-4 hidden rounded-2xl px-4 py-3 md:block">
              <p className="mb-1 flex items-center gap-2 text-sm font-semibold text-studio-ink">
                <FiUsers className="text-studio-violet" /> Expert Coaches
              </p>
              <p className="text-xs text-studio-muted">Personalized guidance</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 md:hidden sm:col-span-5">
              <div className="glass rounded-2xl px-4 py-3">
                <p className="mb-1 flex items-center gap-2 text-sm font-semibold text-studio-ink">
                  <FiStar className="text-amber-400" /> {displayRating} Rating
                </p>
                <p className="text-xs text-studio-muted">{displayReviews} reviews</p>
              </div>
              <div className="glass rounded-2xl px-4 py-3">
                <p className="mb-1 flex items-center gap-2 text-sm font-semibold text-studio-ink">
                  <FiClock className="text-studio-cyan" /> Open till {displayHours}
                </p>
                <p className="text-xs text-studio-muted">All days availability</p>
              </div>
              <div className="glass rounded-2xl px-4 py-3">
                <p className="mb-1 flex items-center gap-2 text-sm font-semibold text-studio-ink">
                  <FiUsers className="text-studio-violet" /> Expert Coaches
                </p>
                <p className="text-xs text-studio-muted">Personalized guidance</p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
