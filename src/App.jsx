import CTASection from './components/CTASection';
import Community from './components/Community';
import Contact from './components/Contact';
import FAQ from './components/FAQ';
import FloatingActions from './components/FloatingActions';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import Hero from './components/Hero';
import MobileBottomBar from './components/MobileBottomBar';
import Navbar from './components/Navbar';
import Plans from './components/Plans';
import Programs from './components/Programs';
import SocialProof from './components/SocialProof';
import Testimonials from './components/Testimonials';
import WhyJoin from './components/WhyJoin';
import { useActiveSection } from './hooks/useActiveSection';

const sectionIds = ['about', 'programs', 'plans', 'gallery', 'community', 'faq', 'contact'];

function App() {
  const activeSection = useActiveSection(sectionIds);

  return (
    <div id="top" className="min-h-screen overflow-x-hidden">
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <SocialProof />
        <WhyJoin />
        <Programs />
        <Plans />
        <Gallery />
        <Community />
        <Testimonials />
        <FAQ />
        <CTASection />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
      <MobileBottomBar />
    </div>
  );
}

export default App;
