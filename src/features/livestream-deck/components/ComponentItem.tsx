'use client';

import { useState } from 'react';
import { ComponentData } from '../data/streamData';

interface ComponentItemProps {
  component: ComponentData;
  color: 'magenta' | 'coolblue' | 'purple';
  index: number;
}

export default function ComponentItem({ component, color, index }: ComponentItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const colorClasses = {
    magenta: {
      border: 'border-magenta-500/30 hover:border-magenta-400/60',
      glow: 'hover:shadow-magenta-500/20',
      accent: 'bg-magenta-500/10',
      text: 'text-magenta-400',
      gradient: 'from-magenta-500/10 to-transparent',
    },
    coolblue: {
      border: 'border-coolblue-500/30 hover:border-coolblue-400/60',
      glow: 'hover:shadow-coolblue-500/20',
      accent: 'bg-coolblue-500/10',
      text: 'text-coolblue-400',
      gradient: 'from-coolblue-500/10 to-transparent',
    },
    purple: {
      border: 'border-purple-500/30 hover:border-purple-400/60',
      glow: 'hover:shadow-purple-500/20',
      accent: 'bg-purple-500/10',
      text: 'text-purple-400',
      gradient: 'from-purple-500/10 to-transparent',
    },
  };

  const classes = colorClasses[color];

  return (
    <div
      className={`component-item glass rounded-xl p-6 border transition-all duration-500 cursor-pointer ${classes.border} ${classes.glow} hover:scale-[1.02]`}
      onClick={() => setIsExpanded(!isExpanded)}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${classes.accent} ${classes.text}`}>
              {component.description}
            </span>
          </div>
          <h4 className="text-xl font-bold text-white mb-2">{component.name}</h4>
          <p className="text-slate-300 text-sm leading-relaxed">{component.title}</p>
        </div>
        <div
          className={`flex-shrink-0 w-8 h-8 rounded-full ${classes.accent} flex items-center justify-center transition-transform duration-300 ${
            isExpanded ? 'rotate-180' : ''
          }`}
        >
          <svg
            className={`w-4 h-4 ${classes.text}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div
        className={`overflow-hidden transition-all duration-500 ${
          isExpanded ? 'max-h-96 opacity-100 mt-6' : 'max-h-0 opacity-0'
        }`}
      >
        <div className={`bg-gradient-to-br ${classes.gradient} rounded-lg p-4 border ${classes.border}`}>
          <ul className="space-y-3">
            {component.points.map((point, idx) => (
              <li key={idx} className="flex items-start gap-3 text-slate-200 text-sm">
                <span className={`${classes.text} mt-1 flex-shrink-0`}>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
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
      </div>
    </div>
  );
}

