import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onStartProject: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onStartProject }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleMobileAction = () => {
    setMobileOpen(false);
    onStartProject();
  };

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#0A0A0A]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-4 py-3.5 sm:px-8 lg:px-12">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#E2FF00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2FF00]"
          >
            @theizeek
          </a>

          {/* Zone 2: Clean single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-[#888888]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#F5F5F5] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#E2FF00] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2FF00]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA + mobile drawer trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onStartProject}
              className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#E2FF00] px-5 py-2 text-xs font-semibold tracking-wide text-[#0A0A0A] whitespace-nowrap shrink-0 transition-transform duration-200 ease-editorial hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A] cursor-pointer"
            >
              Start a Project
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/[0.08] bg-[#141414] text-[#F5F5F5] transition-colors hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2FF00] cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-out drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between border-l border-white/[0.08] bg-[#0A0A0A] p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <span className="font-display text-lg font-bold text-[#F5F5F5]">
                  @theizeek
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/[0.08] bg-[#141414] text-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2FF00] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-2">
                {NAV_LINKS.map((link, idx) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[48px] items-center justify-between border-b border-white/[0.06] py-3 font-display text-2xl font-bold text-[#F5F5F5] transition-colors hover:text-[#E2FF00]"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-[#888888]">
                      0{idx + 1}
                    </span>
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={handleMobileAction}
                className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#E2FF00] px-6 py-3 text-sm font-semibold text-[#0A0A0A] transition-transform active:scale-[0.98] cursor-pointer"
              >
                Start a Project
              </button>
              <p className="mt-4 font-mono text-xs text-[#888888]">
                bytheizeek@gmail.com
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
