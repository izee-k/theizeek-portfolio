import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { ProjectArtwork } from './ProjectArtwork';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  totalCount: number;
}

export function CaseStudyModal({
  project,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative z-10 flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414] shadow-2xl">
        {/* Top Modal Header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-2 font-mono text-xs text-[#888888]">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#F5F5F5]">
              {String(currentIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border border-white/[0.08] bg-[#0A0A0A] text-[#F5F5F5] transition-colors hover:border-[#E2FF00] hover:text-[#E2FF00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2FF00] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
          {/* Showcase Media Column */}
          <div className="relative flex min-h-[280px] items-center justify-center bg-[#0A0A0A] p-4 sm:p-6 lg:col-span-7 border-b lg:border-b-0 lg:border-r border-white/[0.08]">
            <ProjectArtwork
              project={project}
              fit="contain"
              className="h-full w-full rounded-lg bg-[#0A0A0A]"
              imgClassName="max-h-[60vh] lg:max-h-[76vh]"
            />
          </div>

          {/* Case Study Copy Column */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <p className="font-mono text-xs text-[#E2FF00]">
                  {project.client}
                </p>
                <h3
                  id="case-study-title"
                  className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]"
                >
                  {project.title}
                </h3>
              </div>

              {project.brief.trim().length > 0 && (
                <div className="border-t border-white/[0.08] pt-5">
                  <h4 className="font-mono text-[11px] tracking-wider text-[#888888]">
                    Design Brief
                  </h4>
                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#F5F5F5]/90">
                    {project.brief}
                  </p>
                </div>
              )}

              {project.directionNotes.trim().length > 0 && (
                <div className="border-t border-white/[0.08] pt-5">
                  <h4 className="font-mono text-[11px] tracking-wider text-[#888888]">
                    Visual Direction Notes
                  </h4>
                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#888888]">
                    {project.directionNotes}
                  </p>
                </div>
              )}

              {project.tools.length > 0 && (
                <div className="border-t border-white/[0.08] pt-5">
                  <h4 className="font-mono text-[11px] tracking-wider text-[#888888]">
                    Tools &amp; Execution
                  </h4>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-[#F5F5F5]">
                    {project.tools.join('  ·  ')}
                  </p>
                </div>
              )}
            </div>

            {/* Prev / Next Navigation */}
            <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
              <button
                type="button"
                onClick={onPrev}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/[0.08] bg-[#0A0A0A] px-4 py-2 text-xs font-medium text-[#F5F5F5] whitespace-nowrap transition-colors hover:border-[#E2FF00] hover:text-[#E2FF00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2FF00] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={onNext}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/[0.08] bg-[#0A0A0A] px-4 py-2 text-xs font-medium text-[#F5F5F5] whitespace-nowrap transition-colors hover:border-[#E2FF00] hover:text-[#E2FF00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2FF00] cursor-pointer"
              >
                <span>Next Project</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
