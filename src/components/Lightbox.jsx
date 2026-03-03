import { useEffect, useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';
import { fallbackImage } from '../data/images';
import Modal from './ui/Modal';

const Lightbox = ({ open, onClose, images, currentIndex, onPrev, onNext }) => {
  const [imgSrc, setImgSrc] = useState(images[currentIndex]);

  useEffect(() => {
    if (!open) return undefined;

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, onPrev, onNext]);

  useEffect(() => {
    setImgSrc(images[currentIndex]);
  }, [images, currentIndex]);

  return (
    <Modal open={open} onClose={onClose}>
      <div className="relative bg-slate-950">
        <img
          src={imgSrc}
          alt={`Gallery ${currentIndex + 1}`}
          onError={() => setImgSrc(fallbackImage)}
          className="max-h-[84vh] w-full object-contain"
        />
        <button
          className="absolute right-4 top-4 rounded-xl bg-black/50 p-2 text-white"
          onClick={onClose}
          aria-label="Close"
        >
          <FiX size={20} />
        </button>
        <button
          className="absolute left-4 top-1/2 -translate-y-1/2 rounded-xl bg-black/50 p-2 text-white"
          onClick={onPrev}
          aria-label="Previous"
        >
          <FiChevronLeft size={20} />
        </button>
        <button
          className="absolute right-4 top-1/2 -translate-y-1/2 rounded-xl bg-black/50 p-2 text-white"
          onClick={onNext}
          aria-label="Next"
        >
          <FiChevronRight size={20} />
        </button>
        <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
          {currentIndex + 1} / {images.length}
        </p>
      </div>
    </Modal>
  );
};

export default Lightbox;
