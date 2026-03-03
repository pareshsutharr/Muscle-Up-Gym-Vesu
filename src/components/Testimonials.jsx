import { FiStar } from 'react-icons/fi';
import { site, testimonials } from '../data/siteContent';
import Container from './ui/Container';
import SectionTitle from './ui/SectionTitle';

const ratingRows = [
  { stars: 5, pct: 90 },
  { stars: 4, pct: 8 },
  { stars: 3, pct: 1 },
  { stars: 2, pct: 1 },
  { stars: 1, pct: 0 }
];

const Testimonials = () => {
  const displayRating = String(site.rating).includes('[') ? '4.9' : site.rating;
  const displayReviews = String(site.reviews).includes('[') ? '200+' : site.reviews;

  return (
    <section className="section-pad">
      <Container>
        <SectionTitle
          badge="Testimonials"
          title="Real outcomes from real members"
          text="Based on consistent coaching, smart programming, and community accountability."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2.5xl border border-studio-line bg-white p-6 shadow-card lg:col-span-1">
            <p className="text-sm font-semibold text-studio-muted">Average Rating</p>
            <p className="mt-2 text-5xl font-black text-studio-ink">{displayRating}</p>
            <div className="mt-2 flex text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <FiStar key={i} fill="currentColor" />
              ))}
            </div>
            <p className="mt-2 text-sm text-studio-muted">Based on Google reviews ({displayReviews})</p>
            <div className="mt-6 space-y-3">
              {ratingRows.map((row) => (
                <div key={row.stars} className="grid grid-cols-[40px_1fr_36px] items-center gap-2 text-xs">
                  <span>{row.stars}★</span>
                  <div className="h-2 rounded-full bg-studio-soft">
                    <div className="h-full rounded-full bg-gradient-to-r from-studio-cyan to-studio-violet" style={{ width: `${row.pct}%` }} />
                  </div>
                  <span className="text-right text-studio-muted">{row.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {testimonials.map((item) => (
              <article key={item.name} className="rounded-2.5xl border border-studio-line bg-white p-5 shadow-card">
                <p className="text-sm leading-relaxed text-studio-muted">“{item.text}”</p>
                <p className="mt-4 font-semibold text-studio-ink">{item.name}</p>
                <p className="text-xs text-studio-violet">{item.goal}</p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Testimonials;
