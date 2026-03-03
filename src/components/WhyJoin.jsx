import { useState } from 'react';
import { FiCheckCircle } from 'react-icons/fi';
import { fallbackImage, trainerImages } from '../data/images';
import { checklist, whyJoin } from '../data/siteContent';
import Container from './ui/Container';
import SectionTitle from './ui/SectionTitle';

const WhyJoin = () => {
  const [loaded, setLoaded] = useState(false);
  const [imgSrc, setImgSrc] = useState(trainerImages[2]);

  return (
    <section id="why" className="section-pad">
      <Container>
        <SectionTitle
          badge="Why Join"
          title="A coaching system designed for long-term results, not random workouts."
          text="Get a premium training environment with structure, accountability, and measurable progress."
        />
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <div className="rounded-2.5xl border border-studio-line bg-white p-6 shadow-card sm:p-8">
            <p className="mb-6 text-base text-studio-muted">
              We combine personalized programming, expert supervision, and a high-performance community so your routine sticks and your outcomes improve month after month.
            </p>
            <div className="space-y-4">
              {whyJoin.map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <FiCheckCircle className="mt-0.5 shrink-0 text-studio-violet" />
                  <p className="text-sm text-studio-ink sm:text-base">{point}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl border border-studio-line bg-studio-soft/55 p-5">
              <p className="text-sm font-bold uppercase tracking-wide text-studio-ink">What You Get</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {checklist.map((item) => (
                  <p key={item} className="text-sm text-studio-muted">
                    • {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2.5xl border border-studio-line bg-white p-3 shadow-card">
            {!loaded && <div className="h-[460px] w-full rounded-2xl skeleton-shimmer" />}
            <img
              src={imgSrc}
              alt="Coach guiding member"
              loading="lazy"
              onLoad={() => setLoaded(true)}
              onError={() => setImgSrc(fallbackImage)}
              className={`h-[460px] w-full rounded-2xl object-cover transition ${loaded ? 'opacity-100' : 'opacity-0'}`}
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default WhyJoin;
