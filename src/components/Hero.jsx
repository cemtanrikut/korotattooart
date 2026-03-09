import React from 'react';

export default function Hero() {
  return (
    <section className="relative w-full h-[100svh] flex flex-col justify-between overflow-hidden bg-stone-950 px-6 py-8 md:p-12">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-luminosity grayscale"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?q=80&w=2000&auto=format&fit=crop")' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/40 via-stone-950/80 to-stone-950"></div>
      </div>

      <header className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center w-full max-w-[1400px] mx-auto gap-6 md:gap-0 mt-4 md:mt-0">
        <div className="flex items-center gap-4">
          <div className="text-korogray text-[10px] md:text-sm tracking-[0.2em] uppercase font-medium">
            Utrecht, NL
          </div>
        </div>
        <nav className="text-korogray text-[10px] md:text-sm tracking-[0.2em] uppercase font-medium flex gap-8">
          <a href="#about" className="hover:text-white transition-colors duration-300 hidden sm:block">Studio</a>
          <a href="#gallery" className="hover:text-white transition-colors duration-300">Work</a>
          {/* Highlighted CTA in nav */}
          <a href="#contact" className="text-white hover:text-stone-300 transition-colors duration-300 relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[1px] after:bg-white">Consultation</a>
        </nav>
      </header>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto flex flex-col mt-auto mb-10 md:mb-16">
        <h1 className="mb-8 md:mb-12 flex flex-col">
          <img src="/koro.png" alt="Koro Tattooart" className="h-[18rem] md:h-[24rem] lg:h-[30rem] w-auto object-contain object-left sepia-[.3] hue-rotate-[320deg] brightness-150 saturate-50" />
        </h1>
        
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mt-8 md:mt-16">
          <div className="max-w-lg">
            <p className="text-stone-400 text-base md:text-xl font-light leading-relaxed text-balance mb-6">
              Elevating custom tattoo artistry. Where sharp lines meet uncompromising detail in a premium, private environment.
            </p>
            {/* Added social proof right in the hero */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                 <div className="w-8 h-8 rounded-full bg-stone-800 border-2 border-stone-950 flex items-center justify-center text-[10px] text-stone-400">★</div>
                 <div className="w-8 h-8 rounded-full bg-stone-800 border-2 border-stone-950 flex items-center justify-center text-[10px] text-stone-400">★</div>
                 <div className="w-8 h-8 rounded-full bg-stone-800 border-2 border-stone-950 flex items-center justify-center text-[10px] text-stone-400">★</div>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-stone-500 font-medium">5.0 Google Rating</span>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row shrink-0 gap-4">
            <a href="#gallery" 
               className="group flex justify-center items-center px-8 py-5 md:px-10 md:py-6 border border-stone-800 text-stone-300 hover:border-stone-500 transition-colors duration-500 text-[10px] md:text-xs font-semibold tracking-[0.2em] uppercase rounded-none">
              <span>View Archives</span>
            </a>
            <a href="#contact" 
               className="group flex justify-between items-center gap-12 px-8 py-5 md:px-10 md:py-6 bg-white text-stone-950 hover:bg-stone-200 transition-colors duration-500 text-[10px] md:text-xs font-semibold tracking-[0.2em] uppercase rounded-none">
              <span>Submit Project Inquiry</span>
              <span className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
