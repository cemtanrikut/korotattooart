import React from 'react';

export default function Reviews() {
  return (
    <section className="py-32 md:py-48 px-6 bg-stone-950 border-t border-stone-900" id="reviews">
      <div className="max-w-[1400px] mx-auto flex flex-col items-center text-center">
        
        <div className="text-korored text-[10px] md:text-xs tracking-[0.2em] uppercase mb-16 md:mb-24 flex items-center gap-4">
          <span className="w-8 h-[1px] bg-korored"></span>
          Client Trust
          <span className="w-8 h-[1px] bg-korored"></span>
        </div>
        
        {/* Added Google validation context before the quote */}
        <div className="grid grid-cols-5 gap-2 mb-12">
          {[...Array(5)].map((_, i) => (
             <svg key={i} className="w-6 h-6 md:w-8 md:h-8 text-stone-300" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
             </svg>
          ))}
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 w-full max-w-[1400px]">
          {/* Review 1 */}
          <div className="flex flex-col bg-stone-900 border border-stone-800 p-8 md:p-10 relative group">
            <span className="absolute top-4 right-6 text-stone-800 text-6xl font-serif leading-none select-none opacity-50 group-hover:text-stone-700 transition-colors">"</span>
            <div className="flex mb-6 text-korored">
               {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                     <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
               ))}
            </div>
            <p className="text-stone-300 font-light leading-relaxed text-sm md:text-base mb-8 flex-grow">
              I had both of my full sleeves done by Koro. He’s an excellent tattoo artist—attentive, patient, and always making sure the tattoo suits the client throughout the entire session. His studio is always clean and comfortable. My only regret is not having a second pair of arms. I can only recommend him!
            </p>
            <div className="mt-auto pt-6 border-t border-stone-800 flex items-center justify-between">
               <span className="text-white font-medium tracking-widest uppercase text-[10px] md:text-xs">Croquet C.</span>
               <div className="flex items-center gap-1">
                 <svg className="w-3 h-3 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                 </svg>
                 <span className="text-stone-500 text-[8px] md:text-[9px] tracking-[0.2em] uppercase">Verified Google Review</span>
               </div>
            </div>
          </div>

          {/* Review 2 */}
          <div className="flex flex-col bg-stone-900 border border-stone-800 p-8 md:p-10 relative group">
            <span className="absolute top-4 right-6 text-stone-800 text-6xl font-serif leading-none select-none opacity-50 group-hover:text-stone-700 transition-colors">"</span>
            <div className="flex mb-6 text-korored">
               {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                     <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
               ))}
            </div>
            <p className="text-stone-300 font-light leading-relaxed text-sm md:text-base mb-8 flex-grow">
              I had an amazing experience with Koro. The session was for my first ever tattoo so naturally I was very nervous and anxious about the process and the pain, but he was able to reassure me and expained everything so I know what to expect. He also made sure to check in on me frequently... I definitely recommend this artist!
            </p>
            <div className="mt-auto pt-6 border-t border-stone-800 flex items-center justify-between">
               <span className="text-white font-medium tracking-widest uppercase text-[10px] md:text-xs">Alicia B.</span>
               <div className="flex items-center gap-1">
                 <svg className="w-3 h-3 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                 </svg>
                 <span className="text-stone-500 text-[8px] md:text-[9px] tracking-[0.2em] uppercase">Verified Google Review</span>
               </div>
            </div>
          </div>

          {/* Review 3 */}
          <div className="flex flex-col bg-stone-900 border border-stone-800 p-8 md:p-10 relative group">
            <span className="absolute top-4 right-6 text-stone-800 text-6xl font-serif leading-none select-none opacity-50 group-hover:text-stone-700 transition-colors">"</span>
            <div className="flex mb-6 text-korored">
               {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                     <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
               ))}
            </div>
            <p className="text-stone-300 font-light leading-relaxed text-sm md:text-base mb-8 flex-grow">
              Koro is amazing. I was quite nervous going in for my first tattoo, especially as I had planned something big. As soon as I walked in, I felt comfortable. The studio is incredibly clean and comfortable and Koro had prepared lots of different designs for me. I’m so happy with the result and can wholeheartedly recommend him...
            </p>
            <div className="mt-auto pt-6 border-t border-stone-800 flex items-center justify-between">
               <span className="text-white font-medium tracking-widest uppercase text-[10px] md:text-xs">Liesbeth T.</span>
               <div className="flex items-center gap-1">
                 <svg className="w-3 h-3 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                 </svg>
                 <span className="text-stone-500 text-[8px] md:text-[9px] tracking-[0.2em] uppercase">Verified Google Review</span>
               </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
