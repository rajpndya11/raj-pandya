import { ProfileContent } from '../types';

export const INITIAL_PROFILE: ProfileContent = {
  name: 'Raj Pandya',
  eyebrow: 'Certified in AI-First Product Management',
  headline: 'I turn messy product problems into decisions that move the metric.',
  bio: 'Product manager with 4+ years across real estate, luxury e-commerce, SaaS and EdTech. At Godrej Properties I own the digital funnel for residential launches, where RICE-led fixes lifted lead-to-site-visit conversion by 15%. I build AI products the same way: start with the user problem, show the reasoning, measure the result.',
  proofPoints: [
    '+15% lead-to-site-visit conversion, Godrej Properties',
    '+18% enrolment conversion, Moksh Academy and Xera EdTech',
    '−20% cost per lead, Moksh Academy and Xera EdTech',
    'Fireflies.ai capstone: 14-day closure from 28% to a 45% target, with a live prototype'
  ],
  quote: '“A great product manager has the brain of an engineer, the heart of a designer, and the speech of a diplomat.”',
  quoteAuthor: 'Deep Nishar',
  quoteAuthorRole: 'Managing Director at General Catalyst & Former VP Product at LinkedIn',
  photoUrl: '/raj_pandya_headshot.jpg',
  photoTagline: 'Better Products.\nBigger Impact.',
  primaryCtaText: 'Read my case studies',
  primaryCtaLink: '/projects',
  secondaryCtaText: 'Download resume',
  secondaryCtaLink: '',
  resumeUrl: '/Raj_Pandya_Product_Manager_Resume.pdf',
  lastUpdatedLabel: 'Updated November 2026',
  aboutEyebrow: 'About & How I Think',
  aboutHeading: 'Start with the user problem, show the reasoning, measure the result.',
  aboutParagraph1: 'Across quick commerce, automotive lending, urban mobility, marketplaces, and consumer health, good product work begins by separating verified evidence from unvalidated assumptions.',
  aboutParagraph2: 'Whether diagnosing why Zepto wins the 15-minute rescue basket while losing the weekly provision trip, designing offline-tolerant verification for Cars24 borrowers, or shipping deterministic beginner guidance on GymBuddy, every recommendation names what was tested, what was cut, and what would invalidate it.',
  metrics: [
    { value: '+15%', label: 'Site-Visit Conversion', sub: 'Godrej Properties' },
    { value: '+18%', label: 'Enrolment Conversion', sub: 'Moksh Academy & Xera' },
    { value: '−20%', label: 'Cost Per Lead', sub: 'Moksh Academy & Xera' },
    { value: '8', label: 'Proof-of-Work Studies', sub: '6 Featured · 2 More Work' }
  ],
  pillars: [
    {
      id: 'p1',
      title: 'Problem Framing & Research',
      category: 'User Discovery',
      description: 'Surveys, interviews, app review mining, and explicit separation of primary evidence vs. product hypotheses.',
      tag: 'Evidence First'
    },
    {
      id: 'p2',
      title: 'Funnel & Cohort Economics',
      category: 'Growth & Conversion',
      description: 'Unit-economic diagnosis, AOV & contribution margin levers, Recency × Frequency cohorts, and North Star metric trees.',
      tag: 'Metrics & CRO'
    },
    {
      id: 'p3',
      title: 'PRD Scope & Trade-offs',
      category: 'Product Execution',
      description: 'RICE prioritisation with deliberate overrides, functional/non-functional specs, SLAs, kill criteria, and phased rollouts.',
      tag: 'Scope & Cut'
    },
    {
      id: 'p4',
      title: 'AI & Practical System Design',
      category: 'AI-First Products',
      description: 'Knowing when deterministic rules beat live LLMs, multi-signal confidence thresholds, fail-safes, and interactive prototypes.',
      tag: 'Pragmatic AI'
    }
  ],
  skillsPageEyebrow: 'Competencies & Stack',
  skillsPageTitle: 'Skills & Capabilities',
  skillsPageDescription: 'Product discovery, structured prioritisation, funnel analytics, and pragmatic AI product design built across real estate, e-commerce, SaaS, and EdTech.',
  experiencePageEyebrow: 'Career Record',
  experiencePageTitle: 'Experience & Journey',
  experiencePageDescription: 'Work experience owning digital funnels, lifecycle CRM, SaaS workflows, and conversion experiments across Indian consumer businesses.',
  projectsPageEyebrow: 'Proof of Work',
  projectsPageTitle: 'Case Studies & Product Work',
  projectsPageDescription: 'Eight PDF-backed product analyses, market comparisons, improvement studies, and 0-to-1 PRDs—explicitly labelling what is primary evidence, what is public data, and what remains an assumption.',
  email: 'rajpandya1131@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rajpandya-product-management/',
  linkedinName: 'Raj Pandya',
  location: 'Mumbai, India',
  availabilityStatus: 'Open to APM & Product Manager roles — Indian Consumer Tech'
};
