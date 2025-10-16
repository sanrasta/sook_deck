'use client';

import { useRef } from 'react';
import { streamStackData } from '../data/streamData';
import LayerCard from './LayerCard';
import { useScrollAnimations } from '../hooks/useScrollAnimations';

export default function StreamStack() {
  const stackRef = useRef<HTMLDivElement>(null);
  
  useScrollAnimations(stackRef);

  return (
    <section ref={stackRef} className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section intro */}
        <div className="text-center mb-24 stack-intro">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-magenta-400 to-coolblue-400 bg-clip-text text-transparent">
              The Stream Stack
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Three interconnected layers working in harmony—each building upon the previous to create
            a seamless, professional streaming experience.
          </p>
        </div>

        {/* Layers */}
        <div className="space-y-0">
          {streamStackData.map((layer, index) => (
            <LayerCard key={layer.id} layer={layer} index={index} />
          ))}
        </div>

        {/* Connection lines visualization */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-px h-3/4 bg-gradient-to-b from-purple-500/50 via-coolblue-500/50 to-magenta-500/50 pointer-events-none -z-10" />
      </div>
    </section>
  );
}

