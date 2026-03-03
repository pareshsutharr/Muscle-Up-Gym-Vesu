import { FiPhone } from 'react-icons/fi';
import { RiWhatsappLine } from 'react-icons/ri';
import { site } from '../data/siteContent';
import { getWhatsAppLink } from '../utils/whatsapp';

const MobileBottomBar = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-studio-line bg-white p-3 md:hidden">
      <div className="mx-auto grid max-w-content grid-cols-2 gap-3 px-1">
        <a
          href={`tel:${site.phone}`}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-studio-line bg-studio-soft text-sm font-semibold text-studio-ink"
        >
          <FiPhone /> Call
        </a>
        <a
          href={getWhatsAppLink(site.whatsapp, `Hi, I want to join ${site.name}.`)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-studio-cyan to-studio-violet text-sm font-semibold text-white"
        >
          <RiWhatsappLine /> WhatsApp
        </a>
      </div>
    </div>
  );
};

export default MobileBottomBar;
