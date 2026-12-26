import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isViewMode, setIsViewMode] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);

  const mousePos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const coarseQuery = window.matchMedia('(pointer: coarse)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateEnabled = () => {
      setIsEnabled(!coarseQuery.matches && !reducedMotionQuery.matches);
    };

    updateEnabled();
    coarseQuery.addEventListener('change', updateEnabled);
    reducedMotionQuery.addEventListener('change', updateEnabled);

    return () => {
      coarseQuery.removeEventListener('change', updateEnabled);
      reducedMotionQuery.removeEventListener('change', updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!isEnabled) return;

    let animationFrameId: number;

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const viewTarget = target?.closest('[data-cursor="view"]');
      setIsViewMode(Boolean(viewTarget));
    };

    const onMouseLeave = () => {
      setIsVisible(false);
      setIsViewMode(false);
    };

    const animate = () => {
      const ease = 0.18;
      currentPos.current.x += (mousePos.current.x - currentPos.current.x) * ease;
      currentPos.current.y += (mousePos.current.y - currentPos.current.y) * ease;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0)`;
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isEnabled, isVisible]);

  if (!isEnabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="custom-cursor-follower pointer-events-none fixed left-0 top-0 z-50 hidden md:block"
      style={{
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 180ms ease',
      }}
    >
      <div
        className={`-translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full transition-transform duration-200 ease-editorial ${
          isViewMode
            ? 'h-11 px-4 bg-[#E2FF00] text-[#0A0A0A] scale-100 shadow-lg'
            : 'h-3.5 w-3.5 bg-[#F5F5F5]/90 mix-blend-difference scale-100'
        }`}
      >
        {isViewMode && (
          <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#0A0A0A]">
            VIEW
          </span>
        )}
      </div>
    </div>
  );
}
