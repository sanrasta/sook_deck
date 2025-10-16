'use client';

import { useEffect, RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function useDeckAnimations(containerRef: RefObject<HTMLElement>) {
  useEffect(() => {
    if (!containerRef.current) return;

    // Wait for DOM to be fully ready
    const timeoutId = setTimeout(() => {
      const ctx = gsap.context(() => {
        // Hero slide entrance - subtle
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
          gsap.from(heroContent, {
            opacity: 0,
            y: 20,
            duration: 1,
            ease: 'power2.out',
          });
        }

        // Animate each slide on scroll - very subtle
        const slides = gsap.utils.toArray('.deck-slide');
        slides.forEach((slide: any, index: number) => {
          if (index === 0) return; // Skip hero

          const header = slide.querySelector('.slide-header');
          const components = slide.querySelectorAll('.slide-components > *');

          // Subtle header animation
          if (header) {
            gsap.from(header, {
              scrollTrigger: {
                trigger: slide,
                start: 'top 80%',
                toggleActions: 'play none none none',
              },
              opacity: 0,
              y: 20,
              duration: 0.6,
              ease: 'power2.out',
            });
          }

          // Components fade in with stagger
          if (components.length > 0) {
            gsap.from(components, {
              scrollTrigger: {
                trigger: slide,
                start: 'top 75%',
                toggleActions: 'play none none none',
              },
              opacity: 0,
              y: 15,
              stagger: 0.08,
              duration: 0.5,
              ease: 'power2.out',
            });
          }
        });
      }, containerRef);

      return () => {
        ctx.revert();
        ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      };
    }, 300);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [containerRef]);
}

