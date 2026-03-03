import { useState } from 'react';
import { faq } from '../data/siteContent';
import Accordion from './ui/Accordion';
import Container from './ui/Container';
import SectionTitle from './ui/SectionTitle';

const FAQ = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="faq" className="section-pad">
      <Container>
        <SectionTitle
          badge="FAQ"
          title="Answers before you start"
          text="Everything you need to know before booking your first session."
        />
        <Accordion items={faq} active={active} onToggle={(idx) => setActive((prev) => (prev === idx ? -1 : idx))} />
      </Container>
    </section>
  );
};

export default FAQ;
