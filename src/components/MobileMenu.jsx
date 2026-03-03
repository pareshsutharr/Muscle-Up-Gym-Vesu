import { AnimatePresence, motion } from 'framer-motion';
import { FiX } from 'react-icons/fi';
import { site } from '../data/siteContent';
import Button from './ui/Button';

const MobileMenu = ({ open, onClose, links, activeSection, onBook }) => {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[60] bg-slate-900/45 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed right-0 top-0 z-[70] h-full w-[84%] max-w-sm bg-white p-6 shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          >
            <div className="mb-8 flex items-center justify-between">
              <p className="text-lg font-bold text-studio-ink">{site.name}</p>
              <button onClick={onClose} className="rounded-xl border border-studio-line p-2">
                <FiX size={18} />
              </button>
            </div>
            <nav className="space-y-1">
              {links.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={onClose}
                  className={`block rounded-xl px-4 py-3 text-sm font-medium transition ${
                    activeSection === link.id ? 'bg-studio-soft text-studio-ink' : 'text-studio-muted hover:bg-studio-soft'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <Button className="mt-8 w-full" onClick={onBook}>
              Book Free Trial
            </Button>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
