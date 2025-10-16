'use client';

import { useEffect, useRef } from 'react';
import { streamStackData } from '../data/streamData';
import HeroSlide from './HeroSlide';
import LayerSlide from './LayerSlide';
import SlideNavigation from './SlideNavigation';
import { useDeckAnimations } from '../hooks/useDeckAnimations';
import { useKeyboardNavigation } from '../hooks/useKeyboardNavigation';

export default function Deck() {
  const deckRef = useRef<HTMLDivElement>(null);
  
  useDeckAnimations(deckRef);
  useKeyboardNavigation();

  const totalSlides = streamStackData.length + 1; // +1 for hero

  return (
    <>
      <div ref={deckRef} className="deck-container">
        <HeroSlide />
        {streamStackData.map((layer, index) => (
          <LayerSlide
            key={layer.id}
            layer={layer}
            slideNumber={index + 1}
          />
        ))}
      </div>
      <SlideNavigation totalSlides={totalSlides} />
    </>
  );
}

