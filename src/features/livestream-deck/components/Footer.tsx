'use client';

export default function Footer() {
  return (
    <footer className="relative py-16 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-6">
          <div className="flex items-center justify-center gap-6 text-sm">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-gradient-to-r from-magenta-500 to-magenta-600" />
              <span className="text-slate-400">Elegant Design</span>
            </span>
            <div className="w-px h-4 bg-slate-700" />
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-gradient-to-r from-coolblue-500 to-coolblue-600" />
              <span className="text-slate-400">Powered by GSAP</span>
            </span>
            <div className="w-px h-4 bg-slate-700" />
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-purple-600" />
              <span className="text-slate-400">Built with Next.js</span>
            </span>
          </div>
          
          <div className="text-slate-500 text-sm">
            Professional Livestream Template Architecture
          </div>
        </div>
      </div>
      
      {/* Decorative gradient */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-magenta-500/50 to-transparent" />
    </footer>
  );
}

