'use client';

import { useEffect } from 'react';

export function useKeyboardNavigation() {
  useEffect(() => {
    const getCurrentSlideIndex = (): number => {
      const slides = document.querySelectorAll('.deck-slide');
      const viewportHeight = window.innerHeight;
      const viewportCenter = viewportHeight / 2;
      
      let closestIndex = 0;
      let closestDistance = Infinity;
      
      slides.forEach((slide, index) => {
        const rect = slide.getBoundingClientRect();
        const slideCenter = rect.top + rect.height / 2;
        const distance = Math.abs(slideCenter - viewportCenter);
        
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });
      
      return closestIndex;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const slides = document.querySelectorAll('.deck-slide');
      const currentIndex = getCurrentSlideIndex();

      // Arrow keys and space bar navigation
      if (e.key === 'ArrowDown' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        const nextSlide = slides[currentIndex + 1] as HTMLElement;
        if (nextSlide) {
          nextSlide.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        const prevSlide = slides[currentIndex - 1] as HTMLElement;
        if (prevSlide) {
          prevSlide.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else if (e.key === 'Home') {
        e.preventDefault();
        const firstSlide = slides[0] as HTMLElement;
        firstSlide?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (e.key === 'End') {
        e.preventDefault();
        const lastSlide = slides[slides.length - 1] as HTMLElement;
        lastSlide?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
}

