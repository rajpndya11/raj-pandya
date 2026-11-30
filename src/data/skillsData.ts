export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'product-strategy',
    name: 'Product Strategy & Design',
    description: 'Frameworks and discovery methods to identify real customer pain, define vision, and design intuitive experiences.',
    skills: [
      'Product Management',
      'Product Strategy',
      'Product Vision',
      'Roadmapping & Roadmap Planning',
      'Product Discovery',
      'User Research',
      'Market Research',
      'Competitive Analysis',
      'Metrics & North Star',
      'RICE',
      'MoSCoW',
      'Kano',
      'ICE',
      'JTBD (Jobs-to-be-Done)',
      'Persona Development',
      'UX Principles',
      'Wireframing',
      'User Flow Design',
      'Prototyping',
      'Usability Testing',
      'UI/UX Execution',
      'User Interviews'
    ]
  },
  {
    id: 'growth-strategy',
    name: 'Growth & Business Strategy',
    description: 'Systematic approaches to optimize funnels, run rigorous A/B experiments, and drive sustained user acquisition and retention.',
    skills: [
      'Funnel Analysis & Optimization',
      'CRO (Conversion Rate Optimisation)',
      'CRM & Retention',
      'Lifecycle & CRM',
      'Retention & Cohorts',
      'Activation',
      'CAC & LTV',
      'Campaign Performance',
      'Product Analytics',
      'User Retention',
      'Revenue Modeling',
      'Pricing Strategy',
      'Monetization',
      'GTM Planning',
      'A/B Testing',
      'Experimentation'
    ]
  },
  {
    id: 'data-technical',
    name: 'Data & Technical',
    description: 'Translating complex user behavior into queryable telemetry, database schemas, and robust API contracts.',
    skills: [
      'SQL',
      'Databases',
      'APIs & Integrations',
      'HTML/CSS Basics',
      'System Design Basics',
      'Tech Stack & Architecture',
      'Data Querying',
      'Data-Driven Analysis',
      'Data Visualisation',
      'Metrics Interpretation',
      'MS Excel',
      'Salesforce',
      'GitHub',
      'Postman'
    ]
  },
  {
    id: 'ai-automation',
    name: 'AI & Workflow Automation',
    description: 'Deploying generative models, RAG pipelines, agentic workflows, and evaluation guardrails into real product experiences.',
    skills: [
      'Prompt Engineering',
      'Context Engineering',
      'RAG Basics',
      'Hallucination & Guardrails',
      'Cost & Latency Trade-offs',
      'AI-Assisted Prototyping',
      'AI Prototyping',
      'AI Agents',
      'MCP (Model Context Protocol)',
      'Model Selection',
      'AI Metrics (Accuracy, Latency, Cost/Request)',
      'Responsible AI & Compliance',
      'Claude Code',
      'Vibe Coding',
      'Workflow Automation',
      'n8n'
    ]
  },
  {
    id: 'execution-leadership',
    name: 'Product Execution & Leadership',
    description: 'Aligning high-output cross-functional squads across design, engineering, marketing, and commercial stakeholders.',
    skills: [
      'Agile & Scrum',
      'Sprint Planning',
      'Backlog Management',
      'PRD Writing',
      'User Stories & Acceptance Criteria',
      'Prioritisation (RICE, MoSCoW, Kano)',
      'Go-to-Market (GTM)',
      'Stakeholder Management',
      'Cross-Functional Team Alignment',
      'Engineering Partnerships'
    ]
  },
  {
    id: 'product-analytics',
    name: 'Product Analytics',
    description: 'Quantitative instrumentation, user session replay, event telemetry, and cohort tracking.',
    skills: [
      'Mixpanel',
      'Amplitude',
      'Google Analytics',
      'Microsoft Clarity',
      'Hotjar',
      'MS Excel',
      'Funnel & Cohort Analysis',
      'Data Visualisation'
    ]
  },
  {
    id: 'tools',
    name: 'Tools & Platforms',
    description: 'Day-to-day stack for product delivery, design collaboration, documentation, AI prototyping, and telemetry.',
    skills: [
      'Notion',
      'Miro',
      'MS Excel',
      'Jira',
      'Linear',
      'Figma',
      'Google Analytics',
      'Mixpanel',
      'Amplitude',
      'Microsoft Clarity',
      'Cursor',
      'Replit',
      'Claude Code',
      'GitHub',
      'Postman',
      'Salesforce',
      'n8n'
    ]
  },
  {
    id: 'soft-skills',
    name: 'Soft Skills & Leadership Mindset',
    description: 'Interpersonal acumen, strategic narrative building, problem decomposition, and high-agency execution.',
    skills: [
      'Cross-Functional Collaboration',
      'Stakeholder Management',
      'Negotiation',
      'Problem Solving',
      'Strategic Thinking',
      'Decision Making',
      'Prioritisation',
      'Ownership & Accountability',
      'Communication',
      'Attention to Detail',
      'Learning Agility',
      'Time Management',
      'AI & Innovation Mindset'
    ]
  }
];
