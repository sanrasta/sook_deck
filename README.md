# Livestream Template Deck

A professional deck website showcasing the anatomy of a livestream template through an elegant, three-dimensional layered presentation.

## Features

- Three-layer stream stack architecture visualization
- Interactive component cards with expandable details
- GSAP-powered scroll animations and parallax effects
- Responsive design with Tailwind CSS
- TypeScript for type safety
- Feature-based project structure

## Tech Stack

- Next.js 14
- TypeScript
- Tailwind CSS
- GSAP (GreenSock Animation Platform)
- React 18

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the deck.

## Project Structure

```
src/
├── app/                          # Next.js app directory
│   ├── page.tsx                 # Clean main page (no logic)
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Global styles
└── features/
    └── livestream-deck/
        ├── components/          # Feature components
        │   ├── Hero.tsx
        │   ├── StreamStack.tsx
        │   ├── LayerCard.tsx
        │   └── ComponentItem.tsx
        ├── data/
        │   └── streamData.ts    # Content data
        └── hooks/
            └── useScrollAnimations.ts
```

## Color Scheme

- Magenta accent: #D946EF
- Cool Blue accent: #06B6D4
- Purple: Supporting color for foundation layer

## Build

To create a production build:

```bash
npm run build
npm start
```

