import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  TrendingUp,
  Database,
  Cpu,
  Sparkles,
  Quote,
  Linkedin,
  Download,
  Mail,
  FileText
} from 'lucide-react';
import { storageService } from '../services/storageService';
import { BlurImage } from '../components/BlurImage';
import { RpMonogram } from '../components/BrandLogo';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenConnect: () => void;
}

const DEFAULT_PROOF_POINTS = [
  '+15% lead-to-site-visit conversion, Godrej Properties',
  '+18% enrolment conversion, Moksh Academy and Xera EdTech',
  '−20% cost per lead, Moksh Academy and Xera EdTech',
  'Fireflies.ai capstone: 14-day closure from 28% to a 45% target, with a live prototype'
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenConnect }) => {
  const [profile, setProfile] = useState(() => storageService.getProfile());
  const [featuredProjects, setFeaturedProjects] = useState(() => storageService.getFeaturedProjects());
  const [experiences, setExperiences] = useState(() => storageService.getExperience());
  const [skillsList, setSkillsList] = useState(() => storageService.getSkills());
  const primaryExp = experiences[0] || null;
  const [cloudError, setCloudError] = useState<string | null>(() => storageService.getCloudError());

  useEffect(() => {
    const unsubscribe = storageService.onUpdate(() => {
      setProfile(storageService.getProfile());
      setFeaturedProjects(storageService.getFeaturedProjects());
      setExperiences(storageService.getExperience());
      setSkillsList(storageService.getSkills());
      setCloudError(storageService.getCloudError());
    });
    return unsubscribe;
  }, []);

  if (cloudError && (!profile || !profile.name)) {
    return (
      <div className="min-h-screen bg-[#F7F4ED] text-[#171A18] flex items-center justify-center p-6 text-center">
        <div className="max-w-md p-8 bg-white border border-[#DED8CC] rounded-2xl shadow-xl space-y-4">
          <h2 className="font-serif text-2xl font-bold">Unable to load portfolio content</h2>
          <p className="text-xs text-[#77736B]">Please check your connection and try again.</p>
          <button
            onClick={() => storageService.loadFromCloud()}
            className="px-6 py-2.5 rounded-full bg-[#171A18] text-[#F7F4ED] hover:bg-[#B08D57] text-xs font-semibold uppercase tracking-wider transition-colors"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  if (!profile || !profile.name) {
    return (
      <div className="min-h-screen bg-[#F7F4ED] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-10 h-10 rounded-full border-2 border-[#B08D57] border-t-transparent animate-spin mb-4" />
        <p className="text-xs uppercase tracking-widest text-[#77736B] font-semibold">Loading portfolio data...</p>
      </div>
    );
  }

  const proofPoints =
    profile.proofPoints && profile.proofPoints.length > 0 ? profile.proofPoints : DEFAULT_PROOF_POINTS;

  const linkedinDisplayName =
    profile.linkedinName &&
    !profile.linkedinName.includes('http') &&
    !profile.linkedinName.includes('linkedin.com')
      ? profile.linkedinName
      : 'Raj Pandya';

  const handleResumeDownload = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const url = profile.resumeUrl || '/api/resume/download';
    if (url.startsWith('http://') || url.startsWith('https://')) {
      return;
    }
    e.preventDefault();
    const directUrl = url.startsWith('/uploads') ? url : '/api/resume/download';
    const link = document.createElement('a');
    link.href = directUrl;
    link.download = `${(profile.name || 'Raj_Pandya').replace(/\s+/g, '_')}_Product_Manager_Resume.pdf`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#F7F4ED] text-[#171A18]">
      {/* HERO SECTION */}
      <section className="relative pt-10 pb-16 md:pt-16 md:pb-24 border-b border-[#DED8CC] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            {/* Left Column (Hero Content) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-5"
            >
              {/* Eyebrow Badge + Living Document Note */}
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-widest text-[#B08D57]">
                <span className="inline-flex items-center gap-2">
                  <RpMonogram className="w-3.5 h-3.5 text-[#B08D57]" />
                  <span>{profile.eyebrow}</span>
                </span>
                <span aria-hidden="true" className="text-[#DED8CC]">·</span>
                <span className="text-[#77736B] font-medium">
                  {profile.lastUpdatedLabel || 'Updated November 2026'}
                </span>
              </div>

              {/* Name */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#171A18] tracking-tight leading-none font-bold">
                {profile.name}
              </h1>

              {/* Primary Positioning Headline */}
              <h2 className="text-xl sm:text-2xl lg:text-[2rem] font-serif text-[#171A18] font-normal leading-snug [text-wrap:balance] max-w-2xl">
                {profile.headline}
              </h2>

              {/* Supporting Paragraph */}
              <p className="text-sm sm:text-base text-[#77736B] max-w-2xl leading-relaxed font-sans">
                {profile.bio}
              </p>

              {/* Action Buttons: Read my case studies | Download resume | LinkedIn */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onNavigate(profile.primaryCtaLink || '/projects')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-bold tracking-wider uppercase bg-[#171A18] text-[#F7F4ED] hover:bg-[#B08D57] hover:text-[#171A18] border border-[#171A18] hover:border-[#B08D57] transition-all cursor-pointer shadow-sm select-none whitespace-nowrap shrink-0"
                >
                  <span>{profile.primaryCtaText || 'Read my case studies'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href={profile.resumeUrl || '/api/resume/download'}
                  download={`${(profile.name || 'Raj_Pandya').replace(/\s+/g, '_')}_Product_Manager_Resume.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleResumeDownload}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-bold tracking-wider uppercase bg-white text-[#171A18] hover:bg-[#EFE9DC] border border-[#DED8CC] hover:border-[#B08D57] transition-all cursor-pointer shadow-xs select-none whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5 text-[#B08D57]" />
                  <span>{profile.secondaryCtaText || 'Download resume'}</span>
                </a>

                <a
                  href={profile.linkedin || 'https://www.linkedin.com/in/rajpandya-product-management/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-bold tracking-wider uppercase bg-white text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white border border-[#DED8CC] hover:border-[#0A66C2] transition-all cursor-pointer shadow-xs select-none whitespace-nowrap shrink-0"
                  title="Connect with Raj Pandya on LinkedIn"
                >
                  <Linkedin className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{linkedinDisplayName}</span>
                </a>
              </div>
            </motion.div>

            {/* Right Column (Editorial Portrait) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <div className="relative max-w-sm w-full">
                <div className="absolute -inset-3 rounded-2xl border border-[#DED8CC]/70 pointer-events-none" />
                <div className="relative rounded-xl overflow-hidden bg-[#171A18] shadow-xl border border-[#DED8CC]">
                  <BlurImage
                    src={profile.photoUrl || '/raj_pandya_headshot.jpg'}
                    alt={profile.name}
                    aspectRatio="aspect-[4/5]"
                    priority
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171A18]/90 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-5 left-5 right-5 p-4 rounded-lg bg-[#171A18]/85 backdrop-blur-md border border-[#B08D57]/40 text-[#F7F4ED] z-10">
                    <div className="flex items-center justify-between">
                      <div className="font-serif italic text-base sm:text-lg text-[#F7F4ED] whitespace-pre-line leading-tight">
                        {profile.photoTagline}
                      </div>
                      <div className="w-8 h-8 rounded-full bg-[#B08D57]/20 border border-[#B08D57] flex items-center justify-center p-1.5 text-[#B08D57]">
                        <RpMonogram className="w-full h-full text-[#B08D57]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Proof Strip: Full-Width Row Below Hero Split */}
          <div className="pt-8 border-t border-[#DED8CC]">
            <div className="text-[11px] uppercase tracking-widest text-[#B08D57] font-semibold mb-4">
              Selected Outcome Proof
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {proofPoints.map((point, idx) => (
                <li
                  key={idx}
                  className="p-4 rounded-xl bg-white border border-[#DED8CC] text-xs sm:text-[13px] text-[#171A18] leading-snug font-medium tabular-nums"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FEATURED WORK (TOP 3 CASE STUDIES ON HOME) */}
      <section className="py-20 md:py-24 border-b border-[#DED8CC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#B08D57] font-semibold">
                Featured Proof of Work
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#171A18] mt-1">
                Three Core Case Studies
              </h2>
              <p className="text-xs sm:text-sm text-[#77736B] mt-1">
                Market comparison, lending 0-to-1 prototyping, and urban mobility strategy—with original PDFs attached.
              </p>
            </div>
            <button
              onClick={() => onNavigate('/projects')}
              className="inline-flex items-center gap-2 text-xs uppercase font-semibold tracking-wider text-[#171A18] hover:text-[#B08D57] transition-colors group cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>All 8 Projects</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* 3 Featured Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.slice(0, 3).map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group rounded-2xl bg-white border border-[#DED8CC] overflow-hidden flex flex-col hover:border-[#B08D57] transition-all duration-300 shadow-sm"
              >
                <div
                  onClick={() => onNavigate(`/projects/${project.slug}`)}
                  className="w-full overflow-hidden bg-[#171A18] relative cursor-pointer"
                >
                  <BlurImage
                    src={project.coverImage}
                    alt={project.title}
                    aspectRatio="aspect-[16/9]"
                    hoverZoom
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-[#77736B]">
                      <span className="text-[#B08D57] font-semibold uppercase tracking-wider">
                        {project.projectType || project.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.industry}</span>
                    </div>

                    <h3
                      onClick={() => onNavigate(`/projects/${project.slug}`)}
                      className="font-serif text-xl text-[#171A18] font-bold group-hover:text-[#B08D57] transition-colors cursor-pointer leading-snug"
                    >
                      {project.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#77736B] line-clamp-3 leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    {project.metrics && project.metrics.length > 0 && (
                      <div className="p-3 rounded-xl bg-[#EFE9DC] text-xs text-[#171A18] border border-[#DED8CC] flex items-center justify-between gap-2 tabular-nums">
                        <span className="text-[#77736B] font-medium truncate">{project.metrics[0].label}</span>
                        <span className="font-bold text-[#171A18] shrink-0">{project.metrics[0].value}</span>
                      </div>
                    )}

                    <div className="pt-3 border-t border-[#DED8CC] flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[11px] text-[#77736B] font-medium">
                        <FileText className="w-3.5 h-3.5 text-[#B08D57]" />
                        <span>{project.files?.[0]?.pageCount ? `${project.files[0].pageCount}-page PDF` : 'Case Study'}</span>
                      </span>

                      <button
                        onClick={() => onNavigate(`/projects/${project.slug}`)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#171A18] group-hover:text-[#B08D57] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>Read Study</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / HOW I THINK & CORE DISCIPLINES */}
      <section className="py-20 md:py-24 border-b border-[#DED8CC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: How I Think */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs uppercase tracking-widest text-[#B08D57] font-semibold">
                {profile.aboutEyebrow || 'About & How I Think'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#171A18] leading-tight [text-wrap:balance]">
                {profile.aboutHeading || 'Start with the user problem, show the reasoning, measure the result.'}
              </h2>
              <p className="text-sm text-[#77736B] leading-relaxed">
                {profile.aboutParagraph1}
              </p>
              <p className="text-sm text-[#77736B] leading-relaxed">
                {profile.aboutParagraph2}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-5">
                <button
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center gap-2 text-xs uppercase font-semibold tracking-wider text-[#171A18] hover:text-[#B08D57] transition-colors group cursor-pointer"
                >
                  <span>Read About &amp; Principles</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => onNavigate('/experience')}
                  className="inline-flex items-center gap-2 text-xs uppercase font-semibold tracking-wider text-[#77736B] hover:text-[#171A18] transition-colors cursor-pointer"
                >
                  <span>Work Timeline</span>
                </button>
              </div>
            </div>

            {/* Right: 4 Pillars */}
            <div className="lg:col-span-7">
              <div className="mb-6">
                <h3 className="text-xs uppercase tracking-widest text-[#77736B] font-semibold">
                  How Case Studies Are Built
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(profile.pillars && profile.pillars.length > 0 ? profile.pillars : []).map((pillar, pIdx) => (
                  <div
                    key={pillar.id || pIdx}
                    className="p-6 rounded-xl bg-white border border-[#DED8CC] space-y-3 hover:border-[#B08D57] transition-colors shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-9 h-9 rounded-lg bg-[#EFE9DC] text-[#B08D57] flex items-center justify-center">
                        {pIdx === 0 && <Layers className="w-4 h-4" />}
                        {pIdx === 1 && <TrendingUp className="w-4 h-4" />}
                        {pIdx === 2 && <Database className="w-4 h-4" />}
                        {pIdx === 3 && <Cpu className="w-4 h-4" />}
                        {pIdx > 3 && <Sparkles className="w-4 h-4" />}
                      </div>
                      {pillar.tag && (
                        <span className="text-[11px] font-semibold tracking-wider text-[#B08D57] uppercase">
                          {pillar.tag}
                        </span>
                      )}
                    </div>
                    <h4 className="font-serif text-lg text-[#171A18] font-bold">
                      {pillar.title}
                    </h4>
                    <p className="text-xs text-[#77736B] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUOTE & SKILLS / EXPERIENCE SNAPSHOT */}
      <section className="py-14 sm:py-16 bg-[#EFE9DC] border-b border-[#DED8CC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 sm:gap-8">
            <div className="w-12 h-12 rounded-2xl bg-[#171A18] text-[#B08D57] flex items-center justify-center flex-shrink-0 shadow-sm border border-[#B08D57]/30">
              <Quote className="w-5 h-5" />
            </div>
            <div className="space-y-3 flex-1">
              <blockquote className="font-serif text-xl sm:text-2xl text-[#171A18] leading-snug font-normal tracking-tight">
                {profile.quote || '“A great product manager has the brain of an engineer, the heart of a designer, and the speech of a diplomat.”'}
              </blockquote>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#77736B]">
                <span className="font-semibold text-[#171A18] uppercase tracking-wider font-sans">
                  {profile.quoteAuthor || 'Deep Nishar'}
                </span>
                {profile.quoteAuthorRole && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{profile.quoteAuthorRole}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE & SKILLS QUICK BRIDGE */}
      <section className="py-20 md:py-24 border-b border-[#DED8CC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {primaryExp && (
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#DED8CC] shadow-sm space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#DED8CC]">
                <div className="space-y-1">
                  <div className="text-xs text-[#B08D57] font-semibold tracking-wider uppercase">
                    Current Role · {primaryExp.company}
                  </div>
                  <h3 className="font-serif text-2xl text-[#171A18] font-bold">
                    {primaryExp.role}
                  </h3>
                  <div className="text-xs text-[#77736B]">
                    {primaryExp.period} · {primaryExp.location}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {(primaryExp.impactMetrics || []).slice(0, 4).map((metric, mIdx) => (
                    <div key={mIdx} className="p-3 bg-[#EFE9DC] rounded-xl text-center min-w-[100px] border border-[#DED8CC] tabular-nums">
                      <div className="font-serif text-lg font-bold text-[#171A18]">{metric.value}</div>
                      <div className="text-[10px] uppercase tracking-wider text-[#B08D57] font-semibold">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-[#77736B] max-w-2xl leading-relaxed">
                  {primaryExp.responsibilities?.[0]}
                </p>
                <div className="flex items-center gap-5 shrink-0">
                  <button
                    onClick={() => onNavigate('/experience')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#171A18] hover:text-[#B08D57] transition-colors cursor-pointer"
                  >
                    <span>Full Career Timeline</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onNavigate('/skills')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#77736B] hover:text-[#171A18] transition-colors cursor-pointer"
                  >
                    <span>Skills ({skillsList.length})</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CONTACT CTA SECTION */}
      <section className="py-20 sm:py-24 bg-[#171A18] text-[#F7F4ED]">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#B08D57]">
            {profile.availabilityStatus || 'Open to APM & Product Manager roles'}
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif text-[#F7F4ED] leading-tight [text-wrap:balance]">
            Hiring for APM or Product roles? <br />
            <span className="italic font-light text-[#EFE9DC]">Let’s walk through a case study.</span>
          </h2>

          <p className="text-[#A39D91] text-sm sm:text-base font-sans max-w-lg mx-auto leading-relaxed">
            Reach out via email, connect on LinkedIn, or grab the resume PDF directly.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={onOpenConnect}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#B08D57] text-[#171A18] hover:bg-[#C6A66B] transition-colors shadow-lg cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Let’s Connect</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href={`mailto:${profile.email || 'rajpandya1131@gmail.com'}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-[#383C39] text-[#F7F4ED] hover:border-[#B08D57] transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="w-3.5 h-3.5 text-[#B08D57]" />
              <span>{profile.email || 'rajpandya1131@gmail.com'}</span>
            </a>

            <a
              href={profile.linkedin || 'https://www.linkedin.com/in/rajpandya-product-management/'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-[#383C39] text-[#F7F4ED] hover:border-[#0A66C2] transition-colors whitespace-nowrap shrink-0"
            >
              <Linkedin className="w-3.5 h-3.5 text-[#0A66C2]" />
              <span>{linkedinDisplayName}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
