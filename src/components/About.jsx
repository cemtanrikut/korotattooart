import React from 'react';

export default function About() {
  return (
    <section className="py-32 md:py-48 px-6 bg-stone-950 selection:bg-stone-800" id="about">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-start">
          
          <div className="lg:col-span-6 flex flex-col pt-12 md:pr-12">
            <div className="text-korored text-[10px] md:text-xs tracking-[0.2em] uppercase mb-16 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-korored"></span>
              The Studio Standard
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-light leading-[1.1] text-white tracking-tighter mb-16">
              A private space designed for <br className="hidden md:block"/>
              <span className="font-semibold italic text-stone-300">focused execution</span>.
            </h2>
            <div className="space-y-10 text-stone-400 font-light text-lg md:text-xl max-w-xl leading-relaxed">
              <p>
                Koro Tattooart operates differently. We removed the chaos of traditional street shops to provide a private, appointment-only environment in Utrecht. This ensures your session receives our undivided attention.
              </p>
              <p>
                From hospital-grade sanitation protocols to meticulous design preparation, every aspect of our process is optimized. We treat every tattoo as permanent architecture—designed to age beautifully with your body.
              </p>
            </div>
            
            {/* Added trust-building stats grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 mt-16 border-t border-stone-800 pt-16">
              <div>
                <span className="block text-4xl text-white font-light tracking-tighter mb-2">100%</span>
                <span className="text-[10px] tracking-widest uppercase text-stone-500 font-medium">Custom Art</span>
              </div>
              <div>
                <span className="block text-4xl text-white font-light tracking-tighter mb-2">Private</span>
                <span className="text-[10px] tracking-widest uppercase text-stone-500 font-medium">Studio Setting</span>
              </div>
              <div className="hidden sm:block">
                <span className="block text-4xl text-white font-light tracking-tighter mb-2">Healed</span>
                <span className="text-[10px] tracking-widest uppercase text-stone-500 font-medium">Focus</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:mt-32 relative group">
            <div className="aspect-[3/4] md:aspect-[4/5] w-full relative overflow-hidden bg-stone-900 border border-stone-800">
               <div 
                  className="absolute inset-0 bg-cover bg-center opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-[1.5s] ease-[cubic-bezier(0.19,1,0.22,1)]"
                  style={{ backgroundImage: 'url("https://scontent-ams2-1.cdninstagram.com/v/t51.82787-15/639697522_18562320139019794_3353796943321243452_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=102&ig_cache_key=MTUwNjg5MjUzNDExNDA3MDkxNg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjc4MXg5NzUuc2RyLkMzIn0%3D&_nc_ohc=UsDEj631QYEQ7kNvwFHyyOh&_nc_oc=AdnXzF7T-QOL2-4EX8b4tSzWGENOqZMuhL-vqbb5S-0DUob4RfmXs-GQwdkdPnUe3sIvDgeUThlSl2qZi4p1sBP7&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent-ams2-1.cdninstagram.com&_nc_gid=CjlH0uX_uCFy91_YZ6rUZw&_nc_ss=8&oh=00_Afw2pcEa65pTf6dyxxuGHe8Y6oBxYvEhkrQj2ZS2koVRag&oe=69B4C0EF")' }}
               ></div>
               <div className="absolute inset-0 bg-stone-950/20 group-hover:bg-transparent transition-colors duration-1000"></div>
            </div>
            <div className="absolute -bottom-8 -left-8 md:-bottom-12 md:-left-12 bg-stone-900 border border-stone-800 p-8 w-48 z-10 hidden sm:block shadow-2xl">
              <span className="text-white text-3xl font-light tracking-tighter mb-2 block font-serif italic">Est.</span>
              <span className="text-stone-500 text-[10px] tracking-widest uppercase">Utrecht, NL</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
