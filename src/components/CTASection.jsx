import { FiMapPin, FiPhone } from 'react-icons/fi';
import { RiWhatsappLine } from 'react-icons/ri';
import { site } from '../data/siteContent';
import { getWhatsAppLink } from '../utils/whatsapp';
import Button from './ui/Button';
import Container from './ui/Container';

const CTASection = () => {
  const waLink = getWhatsAppLink(site.whatsapp, `Hi, I want to book a free trial at ${site.name}.`);
  return (
    <section className="section-pad">
      <Container>
        <div className="rounded-2.5xl bg-gradient-to-r from-slate-950 via-slate-900 to-studio-violet p-8 text-white sm:p-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-cyan-300">Free Trial Session</p>
          <h2 className="text-3xl font-black sm:text-4xl">Book a Free Trial Session</h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-200 sm:text-base">
            Talk to our team, get your assessment, and start with a tailored plan from day one.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button as="a" href={waLink} target="_blank" rel="noreferrer" variant="ghost">
              <RiWhatsappLine /> WhatsApp
            </Button>
            <Button as="a" href={`tel:${site.phone}`} variant="ghost">
              <FiPhone /> Call
            </Button>
            <Button as="a" href="#contact" variant="ghost">
              <FiMapPin /> Directions
            </Button>
          </div>
          <p className="mt-4 text-xs text-slate-300">Average response time: under 10 minutes during working hours.</p>
        </div>
      </Container>
    </section>
  );
};

export default CTASection;
