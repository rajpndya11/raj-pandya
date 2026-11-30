import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Download,
  Linkedin,
  Mail,
  MapPin,
  Briefcase,
  Target,
  CheckCircle2,
  Compass
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { BlurImage } from '../components/BlurImage';

interface AboutPageProps {
  onNavigate: (path: string) => void;
  onOpenConnect: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenConnect }) => {
  const { profile, experiences } = usePortfolio();

  const linkedinUrl = profile?.linkedin || 'https://www.linkedin.com/in/rajpandya-product-management/';
  const emailAddress = profile?.email || 'rajpandya1131@gmail.com';
  const resumeHref = profile?.resumeUrl || '/api/resume/download';

  const thinkingPrinciples = [
    {
      index: '01',
      title: 'Start with the user’s real job, not the surface metric',
      description:
        'Averages and isolated click-rates hide behavior. Whether looking at Zepto’s Rs 387 basket vs. offline ₹2,377 stock-ups or Nykaa’s post-order tracking gap, I look for what users hire a product for—and where the promise actually breaks.'
    },
    {
      index: '02',
      title: 'Separate primary evidence from assumptions cleanly',
      description:
        'Good product judgement never disguises a small student survey, public review scrape, or unvalidated hypothesis as primary truth. Every case study in this portfolio tags what came from real users, what came from public filings, and what still needs testing.'
    },
    {
      index: '03',
      title: 'Prioritise by structural leverage, not checklist velocity',
      description:
        'Scoring frameworks are starting points, not autopilot. At Zepto we overrode our top RICE score (40.0) because +Rs 8 on an existing impulse trip does not fix contribution margin; earning the weekly list (+Rs 32) changes the business position.'
    },
    {
      index: '04',
      title: 'Use AI where probability helps—and hard rules where safety requires it',
      description:
        'As a builder certified in AI-First Product Management, I pick deterministic 27-variant rules for injured beginner lifters (GymBuddy), multi-signal convergence + human Crisis Mode for Trust & Safety (PulseReel), and live on-device verification checks for lending (Cars24).'
    }
  ];

  const handleResumeDownload = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const url = profile?.resumeUrl || '/api/resume/download';
    if (url.startsWith('http://') || url.startsWith('https://')) {
      return;
    }
    e.preventDefault();
    const directUrl = url.startsWith('/uploads') ? url : '/api/resume/download';
    const link = document.createElement('a');
    link.href = directUrl;
    link.download = `${(profile?.name || 'Raj_Pandya').replace(/\s+/g, '_')}_Product_Manager_Resume.pdf`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#F7F4ED] text-[#171A18] py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Header & Positioning */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-b border-[#DED8CC] pb-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#B08D57]">
              <span>About</span>
              <span aria-hidden="true" className="text-[#DED8CC]">·</span>
              <span>{profile.lastUpdatedLabel || 'Updated November 2026'}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-serif text-[#171A18] leading-tight [text-wrap:balance]">
              How I think about product, users, and Indian consumer tech.
            </h1>

            <p className="text-sm sm:text-base text-[#77736B] leading-relaxed">
              {profile.bio}
            </p>

            <div className="p-5 rounded-xl bg-white border border-[#DED8CC] space-y-3">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#B08D57]">
                <Target className="w-3.5 h-3.5" />
                <span>Target Role & Focus</span>
              </div>
              <p className="text-sm text-[#171A18] font-medium leading-relaxed">
                Aspiring Product Manager (APM / PM roles) across Indian consumer tech: fintech &amp; lending, urban mobility, quick commerce, and multi-sided marketplaces.
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#77736B]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#B08D57]" />
                  <span>{profile.location || 'Mumbai, India'}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>{profile.availabilityStatus || 'Open to APM & Product Manager roles'}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onNavigate('/projects')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#171A18] text-[#F7F4ED] hover:bg-[#B08D57] hover:text-[#171A18] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Read my case studies</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <a
                href={resumeHref}
                download={`${(profile?.name || 'Raj_Pandya').replace(/\s+/g, '_')}_Product_Manager_Resume.pdf`}
                onClick={handleResumeDownload}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-white text-[#171A18] border border-[#DED8CC] hover:border-[#B08D57] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download resume</span>
              </a>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-white text-[#0A66C2] border border-[#DED8CC] hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>Raj Pandya</span>
              </a>
            </div>
          </motion.div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-sm rounded-2xl overflow-hidden bg-white border border-[#DED8CC] shadow-sm">
              <BlurImage
                src={profile.photoUrl || '/raj_pandya_headshot.jpg'}
                alt={profile.name}
                aspectRatio="aspect-[4/5]"
                priority
              />
              <div className="p-5 bg-[#EFE9DC] border-t border-[#DED8CC] space-y-1">
                <div className="font-serif text-lg font-bold text-[#171A18]">{profile.name}</div>
                <div className="text-xs text-[#77736B]">{profile.eyebrow}</div>
              </div>
            </div>
          </div>
        </div>

        {/* How I Think */}
        <section className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#B08D57]">
              <Compass className="w-3.5 h-3.5" />
              <span>Decision Principles</span>
            </div>
            <h2 className="text-3xl font-serif text-[#171A18]">How I Work Through Ambiguity</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {thinkingPrinciples.map((item) => (
              <div
                key={item.index}
                className="p-6 sm:p-7 rounded-2xl bg-white border border-[#DED8CC] space-y-3 hover:border-[#B08D57] transition-colors"
              >
                <div className="text-xs font-mono font-semibold text-[#B08D57] tabular-nums">
                  {item.index}.
                </div>
                <h3 className="font-serif text-xl font-bold text-[#171A18] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#77736B] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* My Story & Why Product */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 p-8 sm:p-10 rounded-2xl bg-[#EFE9DC] border border-[#DED8CC]">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#B08D57]">
              <Briefcase className="w-3.5 h-3.5" />
              <span>My Story &amp; Why Product</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif text-[#171A18]">
              From growth execution to owning end-to-end product decisions.
            </h2>
            <p className="text-sm text-[#77736B] leading-relaxed">
              I started in growth and conversion optimization—rebuilding enrollment journeys at Mudrank Trading Institute and driving conversion gains at Moksh Academy and Xera EdTech (+18% enrolment conversion, −20% cost per lead). Working closely with CRM flows at WebEngage and lifecycle retention at Tata CLiQ Luxury taught me that acquisition fails quickly if onboarding and post-purchase trust are broken.
            </p>
            <p className="text-sm text-[#77736B] leading-relaxed">
              At Godrej Properties, I moved closer to owning the core residential launch digital funnel—using session diagnostics and RICE-led fixes to lift lead-to-site-visit conversion by 15%. Completing AI-First Product Management sharpened how I scope 0-to-1 PRDs, build runnable prototypes, and stay relentlessly honest about evidence vs. assumptions.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onNavigate('/experience')}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#171A18] hover:text-[#B08D57] transition-colors cursor-pointer"
              >
                <span>See full timeline ({experiences.length} roles)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4 bg-white p-6 rounded-xl border border-[#DED8CC]">
            <h3 className="font-serif text-lg font-bold text-[#171A18]">What Hiring Managers Can Expect</h3>
            <ul className="space-y-3 text-xs sm:text-sm text-[#171A18]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#B08D57] shrink-0 mt-0.5" />
                <span>Clear problem framing backed by surveys, interviews, or explicit hypothesis labels.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#B08D57] shrink-0 mt-0.5" />
                <span>Comfort with unit economics, SQL/cohort thinking, and RICE trade-off defence.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#B08D57] shrink-0 mt-0.5" />
                <span>Pragmatic PRDs with SLAs, failure recovery, cut scope, and explicit kill criteria.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#B08D57] shrink-0 mt-0.5" />
                <span>Hands-on prototyping so stakeholders test flows instead of reading slide decks.</span>
              </li>
            </ul>
            <div className="pt-3 border-t border-[#DED8CC] flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${emailAddress}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171A18] hover:text-[#B08D57] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#B08D57]" />
                <span>{emailAddress}</span>
              </a>
              <button
                onClick={onOpenConnect}
                className="text-xs font-semibold uppercase tracking-wider text-[#B08D57] hover:text-[#171A18] transition-colors cursor-pointer"
              >
                Send a note →
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
