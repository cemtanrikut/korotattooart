import React from 'react';

export default function InstagramCTA() {
  return (
    <section className="py-48 md:py-64 bg-stone-900 overflow-hidden relative" id="instagram">
      {/* Huge background text watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-[0.03]">
        <h2 className="text-[18vw] font-bold tracking-tighter text-white whitespace-nowrap select-none">DAILY ARCHIVE</h2>
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10 flex flex-col items-center">
        <div className="text-korored text-[10px] md:text-xs tracking-[0.2em] uppercase mb-10 md:mb-16 flex items-center justify-center gap-4 w-full">
          <span className="w-8 h-[1px] bg-korored"></span>
          Inside the Studio
          <span className="w-8 h-[1px] bg-korored"></span>
        </div>
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-light text-white mb-10 tracking-tighter text-balance">
          Access the process.
        </h2>
        <p className="text-stone-400 font-light text-lg md:text-xl leading-relaxed mb-16 max-w-xl mx-auto text-balance">
          Follow our daily updates to view fresh linework, healed results arriving at the studio, and priority announcements for last-minute cancellation slots.
        </p>
        <a 
          href="https://www.instagram.com/koro.tattooart/" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="group inline-flex items-center gap-6 border border-stone-700 bg-stone-950/50 backdrop-blur-md px-10 py-6 text-white text-[10px] md:text-xs font-semibold tracking-[0.2em] uppercase hover:bg-white hover:text-stone-950 transition-all duration-500"
        >
          <span>Follow @koro.tattooart</span>
          <span className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500">↗</span>
        </a>
      </div>
    </section>
  );
}
