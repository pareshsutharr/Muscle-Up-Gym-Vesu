import { FiFacebook, FiInstagram, FiLinkedin, FiYoutube } from 'react-icons/fi';
import { navLinks, site } from '../data/siteContent';
import Container from './ui/Container';

const Footer = () => {
  return (
    <footer className="border-t border-studio-line bg-white py-10">
      <Container>
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <h4 className="text-xl font-black text-studio-ink">{site.name}</h4>
            <p className="mt-3 text-sm text-studio-muted">Premium coaching for sustainable transformation.</p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-studio-ink">Links</p>
            <div className="mt-3 space-y-2 text-sm text-studio-muted">
              {navLinks.map((link) => (
                <a key={link.id} href={`#${link.id}`} className="block hover:text-studio-ink">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-studio-ink">Connect</p>
            <div className="mt-3 flex gap-2 text-studio-muted">
              {[FiInstagram, FiFacebook, FiYoutube, FiLinkedin].map((Icon, idx) => (
                <a key={idx} href="#" className="rounded-xl border border-studio-line p-2 hover:text-studio-ink">
                  <Icon />
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-studio-ink">Contact</p>
            <p className="mt-3 text-sm text-studio-muted">{site.location}</p>
            <p className="mt-2 text-sm text-studio-muted">{site.phone}</p>
          </div>
        </div>
        <div className="mt-8 border-t border-studio-line pt-5 text-xs text-studio-muted">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
