import { useMemo, useState } from 'react';
import { FiClock, FiMapPin, FiPhone } from 'react-icons/fi';
import { RiWhatsappLine } from 'react-icons/ri';
import { site } from '../data/siteContent';
import { getWhatsAppLink } from '../utils/whatsapp';
import Button from './ui/Button';
import Container from './ui/Container';
import Input from './ui/Input';
import Select from './ui/Select';
import Toast from './ui/Toast';

const initialForm = {
  name: '',
  phone: '',
  goal: 'Fat Loss',
  time: 'Morning',
  message: ''
};

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [showToast, setShowToast] = useState(false);

  const waFromForm = useMemo(() => {
    const text = `Hi, I am ${form.name || 'interested'}.
Phone: ${form.phone || '-'}
Goal: ${form.goal}
Preferred Time: ${form.time}
Message: ${form.message || '-'}
I want details for ${site.name}.`;
    return getWhatsAppLink(site.whatsapp, text);
  }, [form]);

  const onChange = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const onSubmit = (e) => {
    e.preventDefault();
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2400);
    setForm(initialForm);
  };

  return (
    <section id="contact" className="section-pad pb-28 md:pb-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2.5xl border border-studio-line bg-white p-6 shadow-card sm:p-8">
            <h3 className="text-2xl font-black text-studio-ink">Talk to our team</h3>
            <p className="mt-2 text-sm text-studio-muted">Tell us your goal and preferred schedule. We will get back quickly.</p>
            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <Input label="Name" placeholder="Your full name" value={form.name} onChange={(e) => onChange('name', e.target.value)} required />
              <Input
                label="Phone"
                placeholder="Your phone number"
                value={form.phone}
                onChange={(e) => onChange('phone', e.target.value)}
                required
              />
              <Select
                label="Goal"
                value={form.goal}
                onChange={(e) => onChange('goal', e.target.value)}
                options={[
                  { label: 'Fat Loss', value: 'Fat Loss' },
                  { label: 'Strength', value: 'Strength' },
                  { label: 'Muscle Gain', value: 'Muscle Gain' },
                  { label: 'General Fitness', value: 'General Fitness' }
                ]}
              />
              <Select
                label="Preferred Time"
                value={form.time}
                onChange={(e) => onChange('time', e.target.value)}
                options={[
                  { label: 'Morning', value: 'Morning' },
                  { label: 'Afternoon', value: 'Afternoon' },
                  { label: 'Evening', value: 'Evening' }
                ]}
              />
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-studio-ink">Message</span>
                <textarea
                  rows="4"
                  value={form.message}
                  onChange={(e) => onChange('message', e.target.value)}
                  className="w-full rounded-xl border border-studio-line bg-white px-3 py-2 text-sm text-studio-ink outline-none ring-studio-cyan/40 transition focus:ring"
                  placeholder="Anything specific you want us to know?"
                />
              </label>
              <div className="flex flex-wrap gap-3">
                <Button type="submit">Submit</Button>
                <Button as="a" href={waFromForm} target="_blank" rel="noreferrer" variant="secondary">
                  <RiWhatsappLine /> Send on WhatsApp
                </Button>
              </div>
            </form>
          </div>

          <div className="space-y-6">
            <div className="rounded-2.5xl border border-studio-line bg-white p-6 shadow-card sm:p-8">
              <h3 className="text-2xl font-black text-studio-ink">Visit {site.name}</h3>
              <div className="mt-5 space-y-4 text-sm text-studio-muted">
                <p className="flex items-start gap-3">
                  <FiMapPin className="mt-0.5 text-studio-violet" /> {site.location}
                </p>
                <p className="flex items-start gap-3">
                  <FiClock className="mt-0.5 text-studio-violet" /> {site.hours}
                </p>
                <p className="flex items-start gap-3">
                  <FiPhone className="mt-0.5 text-studio-violet" /> {site.phone}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button as="a" href={`tel:${site.phone}`} variant="secondary">
                  Call Now
                </Button>
                <Button as="a" href={getWhatsAppLink(site.whatsapp, `Hi, I need directions to ${site.name}.`)} target="_blank" rel="noreferrer">
                  WhatsApp
                </Button>
              </div>
            </div>

            <div className="rounded-2.5xl border border-dashed border-studio-line bg-studio-soft/45 p-6 text-sm text-studio-muted shadow-card sm:p-8">
              <p className="font-semibold text-studio-ink">Map Placeholder</p>
              <p className="mt-2">
                Replace this block with a Google Maps iframe embed for your exact location.
              </p>
              <div className="mt-4 h-56 rounded-2xl bg-white p-2">
                <iframe
                  title="Gym location map"
                  loading="lazy"
                  className="h-full w-full rounded-xl border-0"
                  src="https://www.google.com/maps?q=Surat&output=embed"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
      <Toast show={showToast} message="Thanks. Our team will contact you shortly." />
    </section>
  );
};

export default Contact;
