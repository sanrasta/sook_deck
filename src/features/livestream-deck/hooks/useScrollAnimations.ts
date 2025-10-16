'use client';

import { useEffect, RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function useScrollAnimations(containerRef: RefObject<HTMLElement>) {
  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Animate intro section
      const intro = containerRef.current?.querySelector('.stack-intro');
      if (intro) {
        gsap.fromTo(
          intro,
          { opacity: 0, y: 60 },
          {
            scrollTrigger: {
              trigger: intro,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: 'power3.out',
          }
        );
      }

      // Animate each layer card with stagger
      const layerCards = gsap.utils.toArray('.layer-card');
      layerCards.forEach((card: any, index: number) => {
        // Card entrance animation
        gsap.fromTo(
          card,
          { opacity: 0, y: 100 },
          {
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: 'power4.out',
          }
        );

        // Parallax effect on scroll
        gsap.to(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
          y: -20 * (index + 1),
          ease: 'none',
        });

        // Component items stagger animation
        const components = card.querySelectorAll('.component-item');
        if (components.length > 0) {
          gsap.fromTo(
            components,
            { opacity: 0, y: 30 },
            {
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none none',
              },
              opacity: 1,
              y: 0,
              stagger: 0.12,
              duration: 0.8,
              delay: 0.3,
              ease: 'power3.out',
            }
          );
        }
      });
    }, containerRef);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [containerRef]);
}

