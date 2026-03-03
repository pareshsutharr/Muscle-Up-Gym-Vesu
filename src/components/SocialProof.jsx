import { motion } from 'framer-motion';
import { socialProof } from '../data/siteContent';
import Container from './ui/Container';

const SocialProof = () => {
  return (
    <section className="pb-10" aria-label="Social proof stats">
      <Container>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {socialProof.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.04 }}
              className="rounded-2.5xl border border-studio-line bg-white p-5 shadow-card"
            >
              <p className="text-3xl font-black text-studio-ink">{item.value}</p>
              <p className="mt-1 text-sm text-studio-muted">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default SocialProof;
