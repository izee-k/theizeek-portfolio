import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import {
  ABOUT_PORTRAIT_URL,
  CREATIVE_STACK,
  HERO_FEATURED_PROJECT_ID,
  PROJECT_CATEGORIES,
  PROJECTS_DATA,
  ProjectCategory,
  ProjectItem,
  SERVICES_DATA,
} from './data/projects';
import { GrainOverlay } from './components/GrainOverlay';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { ProjectArtwork } from './components/ProjectArtwork';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactSection } from './components/ContactSection';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [portraitFailed, setPortraitFailed] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const featuredProject = useMemo(
    () =>
      PROJECTS_DATA.find((p) => p.id === HERO_FEATURED_PROJECT_ID) ??
      PROJECTS_DATA[0],
    []
  );

  const selectedIndex = useMemo(() => {
    if (!selectedProjectId) return -1;
    return filteredProjects.findIndex((p) => p.id === selectedProjectId);
  }, [filteredProjects, selectedProjectId]);

  const selectedProject: ProjectItem | null =
    selectedIndex >= 0 ? filteredProjects[selectedIndex] : null;

  const handleCloseModal = useCallback(() => {
    setSelectedProjectId(null);
  }, []);

  const handlePrevProject = useCallback(() => {
    if (filteredProjects.length === 0) return;
    const prevIdx =
      selectedIndex <= 0 ? filteredProjects.length - 1 : selectedIndex - 1;
    setSelectedProjectId(filteredProjects[prevIdx].id);
  }, [filteredProjects, selectedIndex]);

  const handleNextProject = useCallback(() => {
    if (filteredProjects.length === 0) return;
    const nextIdx =
      selectedIndex >= filteredProjects.length - 1 ? 0 : selectedIndex + 1;
    setSelectedProjectId(filteredProjects[nextIdx].id);
  }, [filteredProjects, selectedIndex]);

  const handleStartProject = useCallback(() => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 550);
    }
  }, []);

  // IntersectionObserver for smooth fade-up section entrances
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal-up'));
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div id="top" className="relative min-h-screen bg-[#0A0A0A] text-[#F5F5F5]">
      <GrainOverlay />
      <CustomCursor />
      <Navbar onStartProject={handleStartProject} />

      <main>
        {/* Editorial Hero Section */}
        <section className="mx-auto max-w-[1440px] px-4 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-20 lg:px-12 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Left: Typographic Hierarchy */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="inline-flex items-center gap-2.5 font-mono text-xs tracking-wide text-[#F5F5F5]/90">
                  <span aria-hidden="true" className="text-[#E2FF00]">
                    ◆
                  </span>
                  <span>Available for Freelance &amp; Brand Projects</span>
                </p>

                <h1 className="mt-6 font-display text-[clamp(2.5rem,4.7vw,4.5rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#F5F5F5] text-balance">
                  Crafting bold visual systems &amp; high-impact brand aesthetics.
                </h1>

                <p className="mt-6 max-w-xl text-base sm:text-[17px] leading-relaxed text-[#888888]">
                  @theizeek is a multidisciplinary visual designer and brand identity
                  creator specializing in architectural logotypes, Swiss editorial
                  posters, and campaign art direction.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <a
                  href="#work"
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#E2FF00] px-7 py-3 text-sm font-semibold text-[#0A0A0A] whitespace-nowrap transition-transform duration-200 ease-editorial hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
                >
                  <span>Explore Selected Work</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={handleStartProject}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#F5F5F5] whitespace-nowrap transition-colors duration-200 hover:text-[#E2FF00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2FF00] cursor-pointer"
                >
                  <span>Book a Commission</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Hero Right: Featured Art Direction Anchor */}
            <div className="lg:col-span-5">
              <button
                type="button"
                data-cursor="view"
                onClick={() => setSelectedProjectId(featuredProject.id)}
                className="group relative flex h-full w-full flex-col justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0E0A08] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2FF00] cursor-pointer"
              >
                <ProjectArtwork
                  project={featuredProject}
                  fit="contain"
                  className="aspect-[4/5] max-h-[540px] w-full bg-[#0E0A08]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                  <div>
                    <p className="font-mono text-[11px] text-[#E2FF00]">
                      {featuredProject.client}
                    </p>
                    <p className="mt-1 font-display text-xl font-bold text-[#F5F5F5]">
                      {featuredProject.title}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#F5F5F5]/80 transition-transform duration-300 group-hover:translate-x-1">
                    Case Study →
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* Full-width Discipline Metrics Strip */}
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-4">
            {[
              { value: '40+', label: 'Brand Identities Shipped' },
              { value: '120+', label: 'Editorial & Event Posters' },
              { value: '6 Yrs', label: 'Visual Art Direction' },
              { value: 'Global', label: 'Remote Studio Commissions' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5] tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1 font-mono text-xs text-[#888888]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Subtle Marquee Section Divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-white/[0.08] bg-[#141414]/60 py-3.5 select-none"
        >
          <div className="animate-marquee font-mono text-xs tracking-widest text-[#888888]">
            {Array.from({ length: 6 }).map((_, idx) => (
              <span key={idx} className="mx-6 whitespace-nowrap">
                selected works · brand identity · campus &amp; events · personal work
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Filterable Bento Portfolio Grid */}
        <section
          id="work"
          className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 sm:py-28 lg:px-12"
        >
          <div className="reveal-up flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs text-[#E2FF00]">
                Selected Portfolio
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F5F5F5]">
                Visual Archive
              </h2>
            </div>

            {/* Category Filter Buttons */}
            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="flex flex-wrap items-center gap-2"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 ease-editorial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2FF00] cursor-pointer ${
                      isActive
                        ? 'bg-[#E2FF00] text-[#0A0A0A] font-semibold'
                        : 'border border-white/[0.08] bg-[#141414] text-[#888888] hover:border-white/25 hover:text-[#F5F5F5]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Natural-Aspect-Ratio Masonry Portfolio Grid */}
          <div className="mt-10 columns-1 gap-5 sm:columns-2 sm:gap-6 lg:columns-3">
            {filteredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                data-cursor="view"
                onClick={() => setSelectedProjectId(project.id)}
                className="group relative mb-5 sm:mb-6 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414] text-left transition-colors duration-300 hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2FF00] cursor-pointer"
              >
                <ProjectArtwork project={project} fit="natural" className="w-full" />

                {/* Measured Scrim & Hover Info Overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-85 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100" />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6 transition-all duration-300 ease-editorial md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
                  <div>
                    <p className="font-mono text-xs text-[#E2FF00]">
                      {project.client}
                    </p>
                    <h3 className="mt-1 font-display text-lg sm:text-xl font-bold tracking-tight text-[#F5F5F5]">
                      {project.title}
                    </h3>
                  </div>

                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#0A0A0A]/80 text-[#F5F5F5] backdrop-blur-sm">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Capabilities / Services Strip */}
        <section
          id="services"
          className="border-t border-white/[0.08] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
            <div className="reveal-up flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs text-[#E2FF00]">Capabilities</p>
                <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F5F5F5]">
                  Core Services
                </h2>
              </div>
              <p className="max-w-md text-sm sm:text-[15px] text-[#888888]">
                Focused visual craft built for clarity, permanence, and instant
                recognition across print and digital surfaces.
              </p>
            </div>

            <div className="reveal-up mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {SERVICES_DATA.map((service) => (
                <div
                  key={service.index}
                  className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#141414] p-7 sm:p-8 transition-colors duration-200 hover:border-white/20"
                >
                  <div>
                    <span className="font-mono text-xs text-[#E2FF00]">
                      {service.index}
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#F5F5F5]">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-[15px] leading-relaxed text-[#888888]">
                      {service.description}
                    </p>
                  </div>

                  <ul className="mt-8 border-t border-white/[0.08] pt-5 space-y-2.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="font-mono text-xs text-[#F5F5F5]/85"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About & Creative Stack */}
        <section
          id="about"
          className="border-t border-white/[0.08] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-16">
              {/* Studio Portrait */}
              <div className="reveal-up lg:col-span-5">
                <div className="relative h-full min-h-[380px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0A0A0A]">
                  {!portraitFailed ? (
                    <img
                      src={ABOUT_PORTRAIT_URL}
                      alt="Lawal Isaac (@theizeek) line art portrait"
                      loading="lazy"
                      onError={() => setPortraitFailed(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full min-h-[380px] items-end bg-[#0A0A0A] p-8">
                      <p className="font-display text-2xl font-bold text-[#F5F5F5]">
                        Lawal Isaac · @theizeek
                      </p>
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/65 to-transparent" />
                  <div className="pointer-events-none absolute bottom-6 left-6 right-6 flex items-center justify-between font-mono text-xs text-[#F5F5F5]/90">
                    <span>Lawal Isaac · @theizeek</span>
                    <span className="text-[#E2FF00]">Nigeria</span>
                  </div>
                </div>
              </div>

              {/* Bio, Philosophy & Creative Stack */}
              <div className="reveal-up flex flex-col justify-between lg:col-span-7">
                <div>
                  <p className="font-mono text-xs text-[#E2FF00]">
                    About &amp; Philosophy
                  </p>
                  <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5] text-balance">
                    Good design makes people stop scrolling.
                  </h2>
                  <p className="mt-6 text-[15px] sm:text-base leading-relaxed text-[#888888]">
                    I&apos;m <span className="text-[#F5F5F5]">Lawal Isaac</span> (aka{' '}
                    <span className="text-[#F5F5F5]">@theizeek</span>)—a graphic
                    designer, and visual creator based in Nigeria. Whether it&apos;s a
                    full brand identity, an event flyer that actually gets attention, or
                    a bold poster concept, I focus on clean typography, strong contrast,
                    and work that feels intentional without the clutter.
                  </p>
                </div>

                {/* Monochrome Creative Stack */}
                <div className="mt-10 border-t border-white/[0.08] pt-8">
                  <p className="font-mono text-xs text-[#888888]">
                    Creative Stack
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {CREATIVE_STACK.map((tool) => (
                      <div
                        key={tool.name}
                        className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#141414] px-5 py-4 transition-colors duration-200 hover:border-white/25"
                      >
                        <span className="font-display text-base font-bold text-[#F5F5F5]">
                          {tool.name}
                        </span>
                        <span className="mt-1 font-mono text-xs text-[#888888]">
                          {tool.discipline}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Commission Inquiry */}
        <ContactSection nameInputRef={nameInputRef} />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-white/[0.08] py-8">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <div className="flex items-center gap-3 font-mono text-xs text-[#888888]">
            <span className="text-[#F5F5F5] font-medium">@theizeek</span>
            <span aria-hidden="true">·</span>
            <span>© 2026 All Rights Reserved</span>
          </div>

          <a
            href="#top"
            className="font-mono text-xs text-[#888888] transition-colors hover:text-[#E2FF00]"
          >
            Back to Top ↑
          </a>
        </div>
      </footer>

      {/* Case Study Lightbox Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={handleCloseModal}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
        currentIndex={selectedIndex}
        totalCount={filteredProjects.length}
      />
    </div>
  );
}
