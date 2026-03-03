import { FiCheck } from 'react-icons/fi';
import { plans, site } from '../data/siteContent';
import { getWhatsAppLink } from '../utils/whatsapp';
import Button from './ui/Button';
import Container from './ui/Container';
import SectionTitle from './ui/SectionTitle';

const Plans = () => {
  return (
    <section id="plans" className="section-pad">
      <Container>
        <SectionTitle
          badge="Membership Plans"
          title="Simple pricing. Premium coaching value."
          text="Pick a membership tier based on your commitment horizon and support needs."
          align="center"
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => {
            const link = getWhatsAppLink(site.whatsapp, `Hi, I want an offer for the ${plan.name} plan at ${site.name}.`);
            return (
              <div
                key={plan.name}
                className={`relative rounded-2.5xl border bg-white p-6 shadow-card ${
                  plan.popular ? 'border-studio-cyan shadow-glow' : 'border-studio-line'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-6 rounded-full bg-studio-ink px-3 py-1 text-xs font-semibold text-white">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-studio-ink">{plan.name}</h3>
                <p className="mt-2 text-3xl font-black text-studio-ink">{plan.price}</p>
                <div className="mt-5 space-y-3">
                  {plan.benefits.map((benefit) => (
                    <p key={benefit} className="flex items-center gap-2 text-sm text-studio-muted">
                      <FiCheck className="text-studio-violet" /> {benefit}
                    </p>
                  ))}
                </div>
                <Button as="a" href={link} target="_blank" rel="noreferrer" className="mt-6 w-full">
                  Get Offer on WhatsApp
                </Button>
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-2.5xl border border-studio-line bg-gradient-to-r from-studio-ink to-slate-900 p-5 text-center text-white">
          Limited offer: Join this week and get a complimentary fitness assessment + nutrition kickoff.
        </div>

        <div className="mt-8 hidden overflow-hidden rounded-2.5xl border border-studio-line bg-white lg:block">
          <div className="grid grid-cols-4 border-b border-studio-line bg-studio-soft/50 p-4 text-sm font-semibold text-studio-ink">
            <p>Features</p>
            <p>Monthly</p>
            <p>Quarterly</p>
            <p>Annual</p>
          </div>
          {['Coach Reviews', 'Program Customization', 'Challenge Access', 'Best Monthly Value'].map((row, idx) => (
            <div key={row} className={`grid grid-cols-4 p-4 text-sm ${idx % 2 ? 'bg-studio-soft/20' : ''}`}>
              <p className="font-medium text-studio-ink">{row}</p>
              <p className="text-studio-muted">{idx > 0 ? 'Basic' : '2/mo'}</p>
              <p className="text-studio-muted">{idx > 0 ? 'Enhanced' : 'Bi-weekly'}</p>
              <p className="text-studio-muted">{idx > 0 ? 'Priority' : 'Weekly'}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Plans;
