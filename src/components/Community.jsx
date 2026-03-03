import { highlights, stories } from '../data/siteContent';
import Button from './ui/Button';
import Container from './ui/Container';
import SectionTitle from './ui/SectionTitle';

const Community = () => {
  return (
    <section id="community" className="section-pad">
      <Container>
        <SectionTitle
          badge="Community"
          title="More than workouts: stories, events, and member momentum"
          text="A culture that helps you show up consistently and stay inspired."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2.5xl border border-studio-line bg-white p-6 shadow-card">
            <h3 className="mb-4 text-xl font-bold text-studio-ink">Stories</h3>
            <div className="space-y-4">
              {stories.map((story) => (
                <article key={story.title} className="rounded-2xl border border-studio-line p-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-studio-violet">{story.type}</p>
                  <h4 className="font-semibold text-studio-ink">{story.title}</h4>
                  <p className="mt-2 text-sm text-studio-muted">{story.copy}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="rounded-2.5xl border border-studio-line bg-white p-6 shadow-card">
            <h3 className="mb-4 text-xl font-bold text-studio-ink">Community Highlights</h3>
            <div className="space-y-4">
              {highlights.map((item) => (
                <article key={item.title} className="rounded-2xl border border-studio-line p-4">
                  <h4 className="font-semibold text-studio-ink">{item.title}</h4>
                  <p className="mt-2 text-sm text-studio-muted">{item.copy}</p>
                </article>
              ))}
            </div>
            <Button as="a" href="#contact" className="mt-6">
              Join the community
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Community;
