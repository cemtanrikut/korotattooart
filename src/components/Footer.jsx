import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-950 pt-32 md:pt-48 pb-12 border-t border-stone-900">
      <div className="max-w-[1400px] mx-auto px-6">
        
        <div className="flex flex-col lg:flex-row justify-between items-start mb-32 lg:mb-48 gap-20 lg:gap-16">
          <div className="max-w-2xl">
            <div className="mb-8 border-b-4 lg:border-b-8 border-korored inline-block pr-8 pb-4">
              <img src="/koro.png" alt="Koro Tattooart" className="h-12 md:h-16 lg:h-20 w-auto object-contain object-left sepia-[.3] hue-rotate-[320deg] brightness-150 saturate-50" />
            </div>
            <p className="text-stone-400 font-light text-lg md:text-xl leading-relaxed max-w-md mt-6">
              Elevating the craft in Utrecht. Sharp lines, focused intent, and absolute permanence.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-16 md:gap-32 lg:pt-10 w-full lg:w-auto">
            <div className="flex flex-col gap-8 md:gap-10">
              <h4 className="text-stone-600 text-[10px] md:text-xs tracking-[0.2em] uppercase font-semibold">Menu</h4>
              <a href="#about" className="text-stone-400 hover:text-white transition-colors text-sm md:text-base font-medium tracking-wide">The Studio</a>
              <a href="#gallery" className="text-stone-400 hover:text-white transition-colors text-sm md:text-base font-medium tracking-wide">Portfolio</a>
              <a href="#reviews" className="text-stone-400 hover:text-white transition-colors text-sm md:text-base font-medium tracking-wide">Client Trust</a>
            </div>
            <div className="flex flex-col gap-8 md:gap-10">
              <h4 className="text-stone-600 text-[10px] md:text-xs tracking-[0.2em] uppercase font-semibold">Connect</h4>
              <a href="https://www.instagram.com/koro.tattooart/" className="text-stone-400 hover:text-white transition-colors text-sm md:text-base font-medium tracking-wide flex items-center gap-3">
                <span>Instagram</span>
                <span className="text-[10px]">↗</span>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 md:pt-12 border-t border-stone-800 text-stone-500 text-[10px] md:text-xs tracking-widest uppercase font-medium gap-6 md:gap-0">
          <p>&copy; {currentYear} KORO TATTOOART</p>
          <div className="flex gap-10">
            <span className="hover:text-stone-300 cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-stone-300 cursor-pointer transition-colors">Terms</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
