'use client';

import { useState } from 'react';
import { LayerData } from '../data/streamData';
import DeckSlide from './DeckSlide';

interface LayerSlideProps {
  layer: LayerData;
  slideNumber: number;
}

export default function LayerSlide({ layer, slideNumber }: LayerSlideProps) {
  const [activeComponent, setActiveComponent] = useState<number | null>(null);

  const colorConfig = {
    magenta: {
      bg: 'from-magenta-950/40 via-slate-900 to-slate-950',
      border: 'border-magenta-500/40',
      title: 'text-gradient-magenta',
      badge: 'bg-magenta-500/20 text-magenta-300 border-magenta-400/40',
      accent: 'bg-magenta-500/10',
      accentText: 'text-magenta-400',
      glow: 'shadow-magenta-500/30',
    },
    coolblue: {
      bg: 'from-coolblue-950/40 via-slate-900 to-slate-950',
      border: 'border-coolblue-500/40',
      title: 'text-gradient-blue',
      badge: 'bg-coolblue-500/20 text-coolblue-300 border-coolblue-400/40',
      accent: 'bg-coolblue-500/10',
      accentText: 'text-coolblue-400',
      glow: 'shadow-coolblue-500/30',
    },
    purple: {
      bg: 'from-purple-950/40 via-slate-900 to-slate-950',
      border: 'border-purple-500/40',
      title: 'bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent',
      badge: 'bg-purple-500/20 text-purple-300 border-purple-400/40',
      accent: 'bg-purple-500/10',
      accentText: 'text-purple-400',
      glow: 'shadow-purple-500/30',
    },
  };

  const config = colorConfig[layer.color];

  return (
    <DeckSlide slideNumber={slideNumber} className={`bg-gradient-to-br ${config.bg}`}>
      <div className="w-full h-full flex items-center justify-center px-6 md:px-12 py-16 overflow-y-auto">
        <div className="max-w-7xl w-full my-auto">
          {/* Slide Header */}
          <div className="text-center mb-8 md:mb-12 slide-header">
            <span className={`inline-block px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold border ${config.badge} mb-4`}>
              Layer {slideNumber}
            </span>
            <h2 className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-3 ${config.title}`}>
              {layer.title}
            </h2>
            <p className="text-slate-300 text-lg md:text-xl font-light tracking-wide">{layer.subtitle}</p>
          </div>

          {/* Components Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 slide-components max-w-6xl mx-auto opacity-100">
            {layer.components.map((component, idx) => (
              <div
                key={component.name}
                className={`glass rounded-xl md:rounded-2xl p-4 md:p-6 border ${config.border} transition-all duration-500 cursor-pointer hover:scale-105 ${
                  activeComponent === idx ? `${config.glow} shadow-2xl scale-105` : ''
                }`}
                onClick={() => setActiveComponent(activeComponent === idx ? null : idx)}
              >
                <div>
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${config.accent} ${config.accentText} mb-2`}>
                    {component.description}
                  </span>
                  <h3 className="text-lg md:text-xl font-bold text-white mb-1.5">{component.name}</h3>
                  <p className="text-slate-300 text-xs md:text-sm leading-relaxed">{component.title}</p>
                </div>

                {/* Expandable Details */}
                {activeComponent === idx && (
                  <div className="mt-3 pt-3 border-t border-white/10 animate-fadeIn">
                    <ul className="space-y-1.5">
                      {component.points.map((point, pointIdx) => (
                        <li key={pointIdx} className="flex items-start gap-2 text-slate-200 text-xs">
                          <span className={`${config.accentText} mt-0.5 flex-shrink-0`}>
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </span>
                          <span className="leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </DeckSlide>
  );
}

