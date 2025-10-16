'use client';

import { useEffect, useState, useCallback } from 'react';

interface SlideNavigationProps {
  totalSlides: number;
}

export default function SlideNavigation({ totalSlides }: SlideNavigationProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    // Use IntersectionObserver for more reliable slide detection
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.5, // Trigger when 50% of slide is visible
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const slideNumber = parseInt(entry.target.getAttribute('data-slide') || '0');
          setCurrentSlide(slideNumber);
        }
      });
    }, options);

    // Observe all slides
    const slides = document.querySelectorAll('.deck-slide');
    slides.forEach((slide) => observer.observe(slide));

    return () => {
      slides.forEach((slide) => observer.unobserve(slide));
    };
  }, []);

  const scrollToSlide = useCallback((index: number) => {
    const slides = document.querySelectorAll('.deck-slide');
    const targetSlide = slides[index] as HTMLElement;
    
    if (targetSlide) {
      targetSlide.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start',
      });
    }
  }, []);

  return (
    <div className="fixed right-6 md:right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
      {Array.from({ length: totalSlides }).map((_, index) => (
        <button
          key={index}
          onClick={() => scrollToSlide(index)}
          className={`rounded-full transition-all duration-300 ${
            currentSlide === index
              ? 'bg-magenta-500 w-2 h-8'
              : 'bg-slate-600 hover:bg-slate-400 w-2 h-2'
          }`}
          aria-label={`Go to slide ${index + 1}`}
        />
      ))}
      <div className="mt-2 text-xs text-slate-500 text-center font-medium">
        {currentSlide + 1}/{totalSlides}
      </div>
    </div>
  );
}

