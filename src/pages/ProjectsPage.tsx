import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { Search, ArrowRight, FileText, ExternalLink } from 'lucide-react';
import { storageService } from '../services/storageService';
import { PortfolioProjectType, Project } from '../types';
import { BlurImage } from '../components/BlurImage';

interface ProjectsPageProps {
  onNavigate: (path: string) => void;
}

const PROJECT_TYPES: ('All' | PortfolioProjectType)[] = [
  'All',
  'Category or Market Comparison',
  'Product Analysis',
  'Product Improvement Case Study',
  'Problem to Solution Design'
];

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
  const [selectedType, setSelectedType] = useState<'All' | PortfolioProjectType>('All');
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [projects, setProjects] = useState(() => storageService.getPublishedProjects());
  const [profile, setProfile] = useState(() => storageService.getProfile());
  const [cloudError, setCloudError] = useState<string | null>(() => storageService.getCloudError());

  useEffect(() => {
    const unsubscribe = storageService.onUpdate(() => {
      setProjects(storageService.getPublishedProjects());
      setProfile(storageService.getProfile());
      setCloudError(storageService.getCloudError());
    });
    return unsubscribe;
  }, []);

  const industries = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.industry).filter(Boolean)));
    return ['All', ...unique];
  }, [projects]);

  if (cloudError && projects.length === 0) {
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

  if (projects.length === 0 && !storageService.isCloudLoaded()) {
    return (
      <div className="min-h-screen bg-[#F7F4ED] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-10 h-10 rounded-full border-2 border-[#B08D57] border-t-transparent animate-spin mb-4" />
        <p className="text-xs uppercase tracking-widest text-[#77736B] font-semibold">Loading portfolio data...</p>
      </div>
    );
  }

  const filteredProjects = projects.filter((project) => {
    const matchesType =
      selectedType === 'All'
        ? true
        : (project.projectType || project.category).toLowerCase() === selectedType.toLowerCase();

    const matchesIndustry =
      selectedIndustry === 'All'
        ? true
        : (project.industry || '').toLowerCase() === selectedIndustry.toLowerCase();

    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      project.title.toLowerCase().includes(query) ||
      project.shortDescription.toLowerCase().includes(query) ||
      project.industry.toLowerCase().includes(query) ||
      (project.projectType || '').toLowerCase().includes(query) ||
      project.tags.some((t) => t.toLowerCase().includes(query));

    return matchesType && matchesIndustry && matchesSearch;
  });

  const featuredList = filteredProjects.filter((p) => p.featured);
  const moreWorkList = filteredProjects.filter((p) => !p.featured);

  const renderProjectCard = (project: Project, idx: number, isMoreWork = false) => {
    const pdfCount = project.files?.length || 0;
    const livePrototype = project.links?.find((l) => l.type === 'Live Website' || l.type === 'Prototype');

    return (
      <motion.div
        key={project.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: idx * 0.04 }}
        className="group rounded-2xl bg-white border border-[#DED8CC] overflow-hidden flex flex-col hover:border-[#B08D57] transition-all duration-300 shadow-sm"
      >
        <div
          onClick={() => onNavigate(`/projects/${project.slug}`)}
          className="w-full relative cursor-pointer overflow-hidden"
        >
          <BlurImage
            src={project.coverImage}
            alt={project.title}
            aspectRatio="aspect-[16/9]"
            hoverZoom
          />
        </div>

        <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            {/* Unboxed Metadata with Typographic Separators */}
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-[#77736B]">
              <span className="font-semibold uppercase tracking-wider text-[#B08D57]">
                {project.projectType || project.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.industry}</span>
              {isMoreWork && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Supporting Work</span>
                </>
              )}
            </div>

            <h3
              onClick={() => onNavigate(`/projects/${project.slug}`)}
              className="font-serif text-xl sm:text-2xl text-[#171A18] font-bold group-hover:text-[#B08D57] transition-colors cursor-pointer leading-tight"
            >
              {project.title}
            </h3>

            <p className="text-xs text-[#77736B] line-clamp-3 leading-relaxed">
              {project.shortDescription}
            </p>
          </div>

          <div className="space-y-3">
            {project.researchBasis && (
              <div className="text-[11px] text-[#77736B] leading-snug">
                <span className="font-semibold text-[#171A18]">Basis:</span> {project.researchBasis}
              </div>
            )}

            {project.metrics && project.metrics.length > 0 && (
              <div className="p-3 rounded-xl bg-[#F7F4ED] border border-[#DED8CC] flex items-center justify-between gap-2 tabular-nums">
                <span className="text-[11px] text-[#77736B] font-medium truncate">
                  {project.metrics[0].label}
                </span>
                <span className="font-serif text-sm font-bold text-[#171A18] shrink-0">
                  {project.metrics[0].value}
                </span>
              </div>
            )}

            <div className="pt-3 border-t border-[#DED8CC] flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 text-[11px] text-[#77736B]">
                {pdfCount > 0 && (
                  <button
                    onClick={() => onNavigate(`/projects/${project.slug}#presentation-deck`)}
                    className="inline-flex items-center gap-1 font-medium hover:text-[#171A18] transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#B08D57]" />
                    <span>{project.files?.[0]?.pageCount ? `${project.files[0].pageCount}p PDF` : 'PDF'}</span>
                  </button>
                )}
                {livePrototype && (
                  <a
                    href={livePrototype.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#B08D57] hover:underline"
                  >
                    <span>Live Prototype</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              <button
                onClick={() => onNavigate(`/projects/${project.slug}`)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#171A18] group-hover:text-[#B08D57] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Case Study</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F7F4ED] text-[#171A18] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#B08D57]">
            <span>{profile.projectsPageEyebrow || 'Proof of Work'}</span>
            <span aria-hidden="true" className="text-[#DED8CC]">·</span>
            <span className="text-[#77736B] font-medium">
              {profile.lastUpdatedLabel || 'Updated November 2026'}
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#171A18] [text-wrap:balance]">
            {profile.projectsPageTitle || 'Case Studies & Product Work'}
          </h1>
          <p className="text-sm sm:text-base text-[#77736B] leading-relaxed font-sans">
            {profile.projectsPageDescription}
          </p>
        </div>

        {/* Filter Controls: Project Type + Industry + Search */}
        <div className="space-y-4 mb-12 border-b border-[#DED8CC] pb-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Project Type Filter */}
            <div className="flex flex-wrap items-center gap-2">
              {PROJECT_TYPES.map((type) => {
                const active = selectedType === type;
                return (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold tracking-wide transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#171A18] text-[#F7F4ED]'
                        : 'bg-white border border-[#DED8CC] text-[#77736B] hover:text-[#171A18] hover:border-[#B08D57]'
                    }`}
                  >
                    {type === 'All' ? 'All Project Types' : type}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#77736B]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search case studies..."
                className="w-full pl-10 pr-14 py-2 rounded-lg bg-white border border-[#DED8CC] text-xs text-[#171A18] focus:outline-none focus:border-[#B08D57] transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#77736B] hover:text-[#171A18]"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Industry Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] uppercase tracking-wider font-semibold text-[#77736B] mr-1">
              Industry:
            </span>
            {industries.map((ind) => {
              const active = selectedIndustry === ind;
              return (
                <button
                  key={ind}
                  onClick={() => setSelectedIndustry(ind)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#EFE9DC] text-[#171A18] border border-[#B08D57] font-semibold'
                      : 'bg-transparent text-[#77736B] hover:text-[#171A18] border border-transparent hover:border-[#DED8CC]'
                  }`}
                >
                  {ind === 'All' ? 'All Industries' : ind}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="py-20 text-center bg-white rounded-2xl border border-[#DED8CC] p-8">
            <div className="font-serif text-2xl text-[#171A18] mb-2">No case studies matched your filters</div>
            <p className="text-xs text-[#77736B] mb-6">
              Try resetting the project type, industry filter, or search term.
            </p>
            <button
              onClick={() => {
                setSelectedType('All');
                setSelectedIndustry('All');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#171A18] text-[#F7F4ED] hover:bg-[#B08D57]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-16">
            {/* Featured 6 Case Studies */}
            {featuredList.length > 0 && (
              <section className="space-y-6">
                <div className="flex items-baseline justify-between border-b border-[#DED8CC] pb-3">
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#171A18]">
                    Featured Case Studies ({featuredList.length})
                  </h2>
                  <span className="text-xs text-[#77736B]">
                    Aligned with Indian consumer tech across all four project types
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {featuredList.map((project, idx) => renderProjectCard(project, idx, false))}
                </div>
              </section>
            )}

            {/* More Work Section */}
            {moreWorkList.length > 0 && (
              <section className="space-y-6 pt-4">
                <div className="flex items-baseline justify-between border-b border-[#DED8CC] pb-3">
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#171A18]">
                    More Work ({moreWorkList.length})
                  </h2>
                  <span className="text-xs text-[#77736B]">
                    Additional consumer health builds &amp; PRDs
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {moreWorkList.map((project, idx) => renderProjectCard(project, idx, true))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
