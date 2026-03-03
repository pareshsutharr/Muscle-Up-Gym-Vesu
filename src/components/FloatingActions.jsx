import { RiWhatsappLine } from 'react-icons/ri';
import { site } from '../data/siteContent';
import { getWhatsAppLink } from '../utils/whatsapp';

const FloatingActions = () => {
  return (
    <a
      href={getWhatsAppLink(site.whatsapp, `Hi, I want details about joining ${site.name}.`)}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-24 right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition hover:scale-105 md:bottom-6"
      aria-label="WhatsApp"
    >
      <RiWhatsappLine size={26} />
    </a>
  );
};

export default FloatingActions;
