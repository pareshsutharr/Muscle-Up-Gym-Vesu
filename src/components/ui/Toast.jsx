import { AnimatePresence, motion } from 'framer-motion';

const Toast = ({ show, message }) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="fixed bottom-24 left-1/2 z-[120] w-[92%] max-w-md -translate-x-1/2 rounded-2xl border border-studio-line bg-white px-4 py-3 text-sm font-medium text-studio-ink shadow-card"
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
