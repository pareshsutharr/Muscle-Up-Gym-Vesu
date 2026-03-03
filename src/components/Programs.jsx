import { programs, site } from '../data/siteContent';
import { getWhatsAppLink } from '../utils/whatsapp';
import Container from './ui/Container';
import SectionTitle from './ui/SectionTitle';

const Programs = () => {
  return (
    <section id="programs" className="section-pad">
      <Container>
        <SectionTitle
          badge="Programs"
          title="Outcome-based training tracks for every goal"
          text="Choose a track and get a clear progression path with coach support."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((program) => {
            const enquireLink = getWhatsAppLink(
              site.whatsapp,
              `Hi, I want details about the ${program.title} program at ${site.name}.`
            );
            return (
              <article
                key={program.title}
                className="group rounded-2.5xl border border-studio-line bg-white p-6 shadow-card transition hover:-translate-y-1"
              >
                <div className="mb-4 inline-flex rounded-xl bg-studio-soft p-3 text-studio-violet">
                  <program.icon size={22} />
                </div>
                <h3 className="text-lg font-bold text-studio-ink">{program.title}</h3>
                <p className="mt-3 text-sm text-studio-muted">{program.copy}</p>
                <a
                  href={enquireLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-block text-sm font-semibold text-studio-violet"
                >
                  Enquire on WhatsApp
                </a>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default Programs;
