'use client';

import { LayerData } from '../data/streamData';
import ComponentItem from './ComponentItem';

interface LayerCardProps {
  layer: LayerData;
  index: number;
}

export default function LayerCard({ layer, index }: LayerCardProps) {
  const colorConfig = {
    magenta: {
      bg: 'from-magenta-900/20 via-magenta-800/10 to-slate-900/50',
      border: 'border-magenta-500/30',
      title: 'text-gradient-magenta',
      badge: 'bg-magenta-500/20 text-magenta-300 border-magenta-400/30',
    },
    coolblue: {
      bg: 'from-coolblue-900/20 via-coolblue-800/10 to-slate-900/50',
      border: 'border-coolblue-500/30',
      title: 'text-gradient-blue',
      badge: 'bg-coolblue-500/20 text-coolblue-300 border-coolblue-400/30',
    },
    purple: {
      bg: 'from-purple-900/20 via-purple-800/10 to-slate-900/50',
      border: 'border-purple-500/30',
      title: 'bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent',
      badge: 'bg-purple-500/20 text-purple-300 border-purple-400/30',
    },
  };

  const config = colorConfig[layer.color];
  
  // Calculate transform based on depth for 3D stacking effect
  const depthTransform = `perspective(1200px) rotateX(${2 - layer.depth * 1}deg) translateZ(${layer.depth * 20}px)`;

  return (
    <div
      className={`layer-card w-full max-w-6xl mx-auto mb-32`}
      style={{ transform: depthTransform }}
    >
      <div className={`glass rounded-3xl border ${config.border} overflow-hidden layer-shadow`}>
        <div className={`bg-gradient-to-br ${config.bg} p-8 md:p-12`}>
          {/* Layer Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className={`px-4 py-1.5 rounded-full text-sm font-semibold border ${config.badge}`}>
                Layer {index + 1}
              </span>
            </div>
            <h2 className={`text-4xl md:text-5xl font-bold mb-3 ${config.title}`}>
              {layer.title}
            </h2>
            <p className="text-slate-400 text-lg font-light tracking-wide">{layer.subtitle}</p>
          </div>

          {/* Components Grid */}
          <div className="grid gap-6">
            {layer.components.map((component, idx) => (
              <ComponentItem
                key={component.name}
                component={component}
                color={layer.color}
                index={idx}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

