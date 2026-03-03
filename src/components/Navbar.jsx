import { useEffect, useState } from 'react';
import { FiMenu } from 'react-icons/fi';
import { navLinks, site } from '../data/siteContent';
import { getWhatsAppLink } from '../utils/whatsapp';
import MobileMenu from './MobileMenu';
import Button from './ui/Button';
import Container from './ui/Container';

const Navbar = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const bookLink = getWhatsAppLink(site.whatsapp, `Hi, I want to book a free trial at ${site.name}.`);

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-50 w-full transition ${
          scrolled ? 'border-b border-studio-line/60 bg-white/80 backdrop-blur-lg' : 'bg-transparent'
        }`}
      >
        <Container className="flex h-20 items-center justify-between">
          <a href="#top" className="text-xl font-black tracking-tight text-studio-ink">
            {site.name}
          </a>
          <nav className="hidden items-center gap-2 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`rounded-xl px-3 py-2 text-sm font-medium transition ${
                  activeSection === link.id ? 'bg-studio-soft text-studio-ink' : 'text-studio-muted hover:text-studio-ink'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="hidden lg:block">
            <Button as="a" href={bookLink} target="_blank" rel="noreferrer">
              Book Free Trial
            </Button>
          </div>
          <button className="rounded-xl border border-studio-line p-2.5 lg:hidden" onClick={() => setMenuOpen(true)}>
            <FiMenu size={18} />
          </button>
        </Container>
      </header>
      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        links={navLinks}
        activeSection={activeSection}
        onBook={() => window.open(bookLink, '_blank')}
      />
    </>
  );
};

export default Navbar;
