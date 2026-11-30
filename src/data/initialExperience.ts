import { ExperienceItem, EducationItem } from '../types';

export const INITIAL_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-1',
    company: 'Godrej Properties',
    role: 'Digital Product Management',
    period: 'Sep 2025 – Present',
    location: 'Mumbai, India',
    featured: true,
    order: 0,
    impactMetrics: [
      { value: '+15%', label: 'Lead-to-Visit Lift' },
      { value: '-12%', label: 'Site-Visit Drop-off' },
      { value: '5+', label: 'Digital Initiatives' },
      { value: '-30%', label: 'Reporting Time Cut' }
    ],
    responsibilities: [
      'Own the digital funnel for residential launches, from lead capture to site visit, cutting enquiry-to-site-visit drop-off by 12%.',
      'Translate sales and customer feedback into briefs for 3+ vendor and agency teams, acting as product owner for web and campaign experiences.',
      'Prioritise campaign and landing-page fixes with RICE, lifting lead-to-site-visit conversion by 15%.',
      'Gather and document business requirements and user stories for 5+ digital initiatives, aligning sales, creative and vendor teams.',
      'Define success metrics and a weekly reporting view, cutting manual reporting time by 30%.'
    ]
  },
  {
    id: 'exp-2',
    company: 'Moksh Consultants (Moksh Academy, Xera EdTech)',
    role: 'Growth Product & Strategy',
    period: 'Apr 2025 – Sep 2025',
    location: 'Mumbai, India',
    featured: false,
    order: 1,
    impactMetrics: [
      { value: '+18%', label: 'Enrolment Conversion' },
      { value: '-20%', label: 'Cost Per Lead' },
      { value: '25+', label: 'Learner Interviews' }
    ],
    responsibilities: [
      'Identified funnel drop-offs across two edtech brands and fixed landing pages, offers and onboarding, lifting enrolment conversion by 18%.',
      'Interviewed 25+ prospective learners and turned their objections into messaging and positioning changes.',
      'Built weekly Excel growth reporting on leads, cost per lead and conversion, reducing cost per lead by 20%.'
    ]
  },
  {
    id: 'exp-3',
    company: 'Tata CLiQ Luxury',
    role: 'Product Intern — CRM & Retention',
    period: 'Jan 2025 – Mar 2025',
    location: 'Mumbai, India',
    featured: false,
    order: 2,
    impactMetrics: [
      { value: '5+', label: 'CRM Touchpoints' },
      { value: '+10%', label: 'Projected Repeat Lift' },
      { value: '3', label: 'High-Value Segments' }
    ],
    responsibilities: [
      'Mapped 5+ CRM touchpoints that drive repeat purchase and retention in luxury e-commerce.',
      'Segmented customers by value and behaviour and proposed retention journeys projected to lift repeat purchase rate by 10%.',
      'Analysed purchase and browsing data to identify 3 high-value customer segments and the triggers that drive repeat orders.',
      'Drafted A/B test plans for email and push journeys (timing, offers, messaging) with success metrics defined up front.'
    ]
  },
  {
    id: 'exp-4',
    company: 'WebEngage',
    role: 'Product Intern',
    period: 'Sep 2024 – Dec 2024',
    location: 'Mumbai, India',
    featured: false,
    order: 3,
    impactMetrics: [
      { value: '15+', label: 'Use-Case Posts' },
      { value: '+25%', label: 'Post Engagement Lift' },
      { value: '4 / wk', label: 'Posting Consistency' }
    ],
    responsibilities: [
      'Translated product features into 15+ use-case posts for B2B marketers with the product marketing team.',
      'Tracked engagement metrics and iterated content formats, improving post engagement by 25%.',
      'Analysed competitor social content and positioning to find gaps, shaping 3 new content series for product features.',
      'Planned a monthly content calendar tied to product releases, raising posting consistency to 4 posts a week.'
    ]
  },
  {
    id: 'exp-5',
    company: 'Mudrank Trading Institute',
    role: 'Product Executive — Digital Growth',
    period: 'Mar 2021 – Apr 2023',
    location: 'Mumbai, India',
    featured: false,
    order: 4,
    impactMetrics: [
      { value: '+15%', label: 'Enrolment Conversion' },
      { value: '200+', label: 'Learners Surveyed' },
      { value: '-20%', label: 'Launch-to-Enrolment Time' }
    ],
    responsibilities: [
      'Managed course offerings and the enquiry-to-enrolment journey, improving enrolment conversion by 15%.',
      'Gathered feedback from 200+ learners and turned it into course content and onboarding updates.',
      'Coordinated trainers and marketing on launches, cutting launch-to-enrolment time by 20%.'
    ]
  }
];

export const INITIAL_EDUCATION: EducationItem[] = [
  {
    id: 'edu-1',
    degree: 'Post Graduate Diploma in Management (PGDM)',
    institution: 'IIDE — Indian Institute of Digital Education',
    score: '89%',
    status: 'Graduated with Distinction',
    details: 'Specialization in Digital Strategy, Growth Marketing, Product Analytics, and Leadership.'
  },
  {
    id: 'edu-2',
    degree: 'Bachelor of Mass Communication & Multimedia (BMCM)',
    institution: 'Thakur College of Science and Commerce, Mumbai University',
    score: '87%',
    status: 'Graduated First Class with Distinction',
    details: 'Focus on User Psychology, Visual Communications, Media Technologies, and Strategic Storytelling.'
  },
  {
    id: 'edu-3',
    degree: 'AI Product Management Certification',
    institution: 'Airtribe',
    score: 'Pursuing',
    status: 'In Progress',
    details: 'Advanced LLM Product Architecture, Agentic Workflows, Evaluation Metrics, and AI-first UX design.'
  }
];
