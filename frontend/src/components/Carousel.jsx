import React, { useRef, useState } from 'react';

/**
 * Carousel — horizontal scroll carousel with prev/next arrows.
 * Props:
 *   title       — section heading text
 *   badge       — optional badge beside heading (e.g. "Updated Daily")
 *   children    — carousel items
 *   itemWidth   — approx item width in px used for scroll distance (default 280)
 */
const Carousel = ({ title, badge, children, itemWidth = 280 }) => {
  const trackRef       = useRef(null);
  const [canLeft,  setCanLeft]  = useState(false);
  const [canRight, setCanRight] = useState(true);

  const scroll = (dir) => {
    const el   = trackRef.current;
    if (!el) return;
    const dist = itemWidth * 2;
    el.scrollBy({ left: dir === 'left' ? -dist : dist, behavior: 'smooth' });
  };

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 0);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  return (
    <section className="relative">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="section-title">{title}</h2>
        {badge && (
          <span className="text-xs font-semibold px-3 py-1 rounded-full border border-vanime-500/40
                           text-vanime-400 bg-vanime-500/10">
            {badge}
          </span>
        )}
      </div>

      {/* Track */}
      <div className="relative">
        {/* Left arrow */}
        {canLeft && (
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 z-10
                       w-10 h-10 rounded-full bg-dark-600/90 border border-white/10 shadow-xl
                       flex items-center justify-center text-white hover:bg-vanime-600/80
                       transition-all duration-200 hover:scale-110"
            aria-label="Scroll left"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
            </svg>
          </button>
        )}

        {/* Scroll container */}
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="flex gap-4 overflow-x-auto no-scrollbar pb-2 scroll-smooth"
        >
          {children}
        </div>

        {/* Right arrow */}
        {canRight && (
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 z-10
                       w-10 h-10 rounded-full bg-dark-600/90 border border-white/10 shadow-xl
                       flex items-center justify-center text-white hover:bg-vanime-600/80
                       transition-all duration-200 hover:scale-110"
            aria-label="Scroll right"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        )}
      </div>
    </section>
  );
};

export default Carousel;
