import {
  FiActivity,
  FiAward,
  FiBarChart2,
  FiHeart,
  FiLayers,
  FiTarget,
  FiUsers,
  FiZap
} from 'react-icons/fi';

export const site = {
  name: 'Muscle Up Gym Vesu',
  location: '[ADDRESS]',
  phone: '[PHONE]',
  whatsapp: '[WA_NUMBER_E164]',
  rating: '[RATING]',
  reviews: '[REVIEWS_COUNT]',
  hours: '[HOURS]',
  heroHeadline: 'Build Strength, Confidence, and a Body That Performs.',
  heroSubtext:
    'Premium coaching, elite equipment, and a results-first environment designed for busy professionals and serious transformations.'
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'programs', label: 'Programs' },
  { id: 'plans', label: 'Plans' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'community', label: 'Community' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' }
];

export const trustBadges = [
  { icon: FiAward, text: 'Certified Coaches' },
  { icon: FiUsers, text: 'Goal-Based Training' },
  { icon: FiHeart, text: 'Supportive Community' },
  { icon: FiZap, text: 'High-End Equipment' }
];

export const socialProof = [
  { value: '4.9★', label: 'Average Rating' },
  { value: '200+', label: 'Google Reviews' },
  { value: '95+', label: 'Transformation Photos' },
  { value: '12+', label: 'Certified Coaches' },
  { value: '8k+', label: 'Sessions Monthly' },
  { value: '7 Days', label: 'Open Every Week' }
];

export const whyJoin = [
  'Structured training plans matched to your level.',
  'Coaches who track your progress weekly.',
  'Hygienic, premium space with modern machines.',
  'Flexible timings for work and family schedules.'
];

export const checklist = [
  'Personal onboarding assessment',
  'Workout + nutrition guidance',
  'Progress tracking dashboard',
  'Weekly accountability check-ins',
  'Access to group challenges',
  'Community events and workshops'
];

export const programs = [
  {
    icon: FiTarget,
    title: 'Fat Loss Accelerator',
    copy: 'Data-backed training and calorie strategy for sustainable fat loss.'
  },
  {
    icon: FiBarChart2,
    title: 'Strength & Muscle',
    copy: 'Progressive overload coaching to build visible strength and size.'
  },
  {
    icon: FiActivity,
    title: 'Functional Fitness',
    copy: 'Improve endurance, mobility, and daily-life performance.'
  },
  {
    icon: FiUsers,
    title: 'Personal Training',
    copy: '1:1 dedicated sessions with full-form correction and tracking.'
  },
  {
    icon: FiLayers,
    title: 'Group Classes',
    copy: 'High-energy sessions that keep you consistent and accountable.'
  },
  {
    icon: FiHeart,
    title: 'Mobility & Recovery',
    copy: 'Reduce stiffness and move better with guided mobility protocols.'
  },
  {
    icon: FiZap,
    title: 'Athletic Conditioning',
    copy: 'Explosive power and conditioning for sport-ready performance.'
  },
  {
    icon: FiAward,
    title: 'Transformation Coaching',
    copy: 'Long-term habit design for complete body and lifestyle change.'
  }
];

export const plans = [
  {
    name: 'Monthly',
    price: '₹ [PRICE]/mo',
    popular: false,
    benefits: [
      'Full gym access',
      'Basic fitness assessment',
      'Group classes access',
      'Locker facility',
      '2 trainer consults/month',
      'Diet starter guide'
    ]
  },
  {
    name: 'Quarterly',
    price: '₹ [PRICE]/3 mo',
    popular: true,
    benefits: [
      'Everything in Monthly',
      'Priority coaching slots',
      'Bi-weekly progress review',
      'Custom workout split',
      'Nutrition correction calls',
      'Community challenge access'
    ]
  },
  {
    name: 'Annual',
    price: '₹ [PRICE]/yr',
    popular: false,
    benefits: [
      'Everything in Quarterly',
      'Body composition tracking',
      'Premium onboarding session',
      'Guest pass each quarter',
      'Goal-reset consultations',
      'Best per-month pricing'
    ]
  }
];

export const stories = [
  {
    title: 'How Busy Professionals Stay Consistent',
    copy: 'A practical framework to train 4x weekly without disrupting your workday.',
    type: 'Story'
  },
  {
    title: '90-Day Strength Blueprint',
    copy: 'The exact progression model our coaches use for measurable strength gains.',
    type: 'Guide'
  },
  {
    title: 'Nutrition Habits That Actually Stick',
    copy: 'Simple routines members use to improve body composition year-round.',
    type: 'Insights'
  }
];

export const highlights = [
  {
    title: '8-Week Transformation Challenge',
    copy: 'Join accountability squads and compete with your personal best.'
  },
  {
    title: 'Member Spotlight Sessions',
    copy: 'Celebrate inspiring progress stories from our training community.'
  },
  {
    title: 'Monthly Fitness Events',
    copy: 'Workshops and partner workouts that build consistency and momentum.'
  }
];

export const testimonials = [
  {
    name: 'Riya M.',
    text: 'I lost 8 kg in four months without crash dieting. Coaching quality is unmatched.',
    goal: 'Fat Loss'
  },
  {
    name: 'Harsh P.',
    text: 'The trainers are precise with form and progression. My strength doubled in 6 months.',
    goal: 'Strength'
  },
  {
    name: 'Sneha R.',
    text: 'It feels premium, clean, and motivating. I actually look forward to sessions.',
    goal: 'Consistency'
  },
  {
    name: 'Nikhil S.',
    text: 'Excellent personal attention and real accountability every week.',
    goal: 'Lifestyle Upgrade'
  },
  {
    name: 'Priya D.',
    text: 'Great class energy and structured programs. Visible change in body and stamina.',
    goal: 'Functional Fitness'
  },
  {
    name: 'Aditya K.',
    text: 'The annual plan was worth it. Better routine, better sleep, better confidence.',
    goal: 'Transformation'
  }
];

export const faq = [
  {
    q: 'Do I need to be fit before joining?',
    a: 'No. We start from your current level and build a plan that is safe and progressive.'
  },
  {
    q: 'Do you offer a free trial session?',
    a: 'Yes. You can book one guided trial session to experience the facility and coaching style.'
  },
  {
    q: 'What is the best time to work out?',
    a: 'The best time is the slot you can stay consistent with. We help you choose based on your schedule.'
  },
  {
    q: 'Is personal training available?',
    a: 'Yes. We offer 1:1 coaching plans with focused goal tracking and technique correction.'
  },
  {
    q: 'Can beginners join group classes?',
    a: 'Absolutely. Coaches provide regressions and progressions for every movement.'
  },
  {
    q: 'Do you provide diet plans?',
    a: 'We provide practical nutrition guidance and habit coaching suited to your lifestyle.'
  },
  {
    q: 'Is there parking and locker facility?',
    a: 'Yes, both are available. Ask at the front desk for details during your visit.'
  },
  {
    q: 'How quickly will I see results?',
    a: 'Most members notice measurable progress in 4-8 weeks with consistent training and recovery.'
  },
  {
    q: 'Can I pause my membership?',
    a: 'Membership freeze options are available on selected plans. Terms apply.'
  }
];
