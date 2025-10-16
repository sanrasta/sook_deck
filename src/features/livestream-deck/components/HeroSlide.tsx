'use client';

import DeckSlide from './DeckSlide';

export default function HeroSlide() {
  return (
    <DeckSlide slideNumber={0}>
      <div className="relative w-full h-full flex items-center justify-center px-6 overflow-hidden">
        {/* Animated background gradients */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-magenta-600/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-coolblue-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="relative z-10 text-center max-w-5xl hero-content">
          <div className="mb-6">
            <span className="inline-block px-6 py-2 glass rounded-full text-sm font-semibold text-magenta-300 border border-magenta-500/30">
              Infographic Visual Outline
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 md:mb-8 leading-tight">
            <span className="block bg-gradient-to-r from-magenta-400 via-purple-400 to-coolblue-400 bg-clip-text text-transparent mb-2">
              The Anatomy of a
            </span>
            <span className="block bg-gradient-to-r from-coolblue-400 via-magenta-400 to-magenta-600 bg-clip-text text-transparent">
              Professional Livestream
            </span>
          </h1>

          <p className="text-lg md:text-xl lg:text-2xl text-slate-300 mb-8 md:mb-12 leading-relaxed max-w-3xl mx-auto font-light px-4">
            A layered, three-dimensional exploration of the complete stream stack—from infrastructure
            to dynamic elements to polished visual branding.
          </p>

          <div className="flex flex-wrap gap-6 justify-center items-center text-sm text-slate-400 mb-16">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-purple-500 animate-pulse" />
              <span>Foundation Layer</span>
            </div>
            <div className="w-px h-4 bg-slate-700" />
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-coolblue-500 animate-pulse" style={{ animationDelay: '0.3s' }} />
              <span>Engine Layer</span>
            </div>
            <div className="w-px h-4 bg-slate-700" />
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-magenta-500 animate-pulse" style={{ animationDelay: '0.6s' }} />
              <span>Branding Layer</span>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="flex flex-col items-center gap-2 animate-bounce mt-4">
            <span className="text-xs text-slate-500">Scroll to explore</span>
            <svg
              className="w-5 h-5 text-slate-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>
    </DeckSlide>
  );
}

