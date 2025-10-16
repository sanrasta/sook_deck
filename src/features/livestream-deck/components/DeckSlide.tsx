'use client';

import { ReactNode } from 'react';

interface DeckSlideProps {
  children: ReactNode;
  slideNumber: number;
  className?: string;
}

export default function DeckSlide({ children, slideNumber, className = '' }: DeckSlideProps) {
  return (
    <section 
      className={`deck-slide relative ${className}`}
      data-slide={slideNumber}
    >
      {children}
    </section>
  );
}

