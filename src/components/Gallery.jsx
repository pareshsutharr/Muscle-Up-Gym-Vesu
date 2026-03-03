import { useState } from 'react';
import { motion } from 'framer-motion';
import { fallbackImage, galleryImages } from '../data/images';
import Container from './ui/Container';
import SectionTitle from './ui/SectionTitle';
import Lightbox from './Lightbox';

const GalleryImage = ({ src, idx, onClick }) => {
  const [loaded, setLoaded] = useState(false);
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      className="relative w-full overflow-hidden rounded-2xl"
    >
      {!loaded && <div className="h-64 w-full skeleton-shimmer" />}
      <img
        src={imgSrc}
        alt={`Gym gallery ${idx + 1}`}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setImgSrc(fallbackImage)}
        className={`h-full w-full object-cover transition duration-500 hover:scale-105 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </motion.button>
  );
};

const Gallery = () => {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);

  return (
    <section id="gallery" className="section-pad">
      <Container>
        <SectionTitle
          badge="Gallery"
          title="A premium training space built to keep you motivated"
          text="Explore our floor, equipment zones, and coaching environment."
        />
        <div className="columns-2 gap-4 space-y-4 md:columns-3 lg:columns-4">
          {galleryImages.map((img, idx) => (
            <GalleryImage
              key={img}
              src={img}
              idx={idx}
              onClick={() => {
                setCurrent(idx);
                setOpen(true);
              }}
            />
          ))}
        </div>
      </Container>
      <Lightbox
        open={open}
        onClose={() => setOpen(false)}
        images={galleryImages}
        currentIndex={current}
        onPrev={() => setCurrent((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1))}
        onNext={() => setCurrent((prev) => (prev + 1) % galleryImages.length)}
      />
    </section>
  );
};

export default Gallery;
