import React from 'react';

export default function Contact() {
  return (
    <section className="py-32 md:py-48 border-t border-stone-900 bg-stone-950" id="contact">
      <div className="max-w-[1400px] mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 lg:gap-16">
          
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="text-korored text-[10px] md:text-xs tracking-[0.2em] uppercase mb-12 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-korored"></span>
              Secure a Session
            </div>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-light text-white tracking-tighter mb-10">
              Project <br className="hidden md:block"/><span className="font-semibold italic text-stone-300">Inquiry</span>.
            </h2>
            <p className="text-stone-400 font-light text-lg md:text-xl max-w-lg leading-relaxed mb-6">
              We highly value serious inquiries. To ensure we are the right fit for your concept, please reach out via our structured intake.
            </p>
            <p className="text-stone-500 font-light text-sm max-w-lg leading-relaxed mb-16 italic text-balance">
              Note: Due to high demand, we prioritize projects that align with our artistic direction. Response times are typically within 48 hours.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <a href="https://www.instagram.com/koro.tattooart/" target="_blank" rel="noopener noreferrer" 
                 className="group inline-flex justify-between items-center gap-12 px-10 py-6 bg-white text-stone-950 hover:bg-stone-200 transition-colors duration-500 text-[10px] md:text-xs font-semibold tracking-[0.2em] uppercase w-full sm:w-auto">
                <span>Start Consultation</span>
                <span className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500">↗</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-0">
            {/* Form-like structural element giving the illusion of a robust CRM/Intake system */}
            <div className="bg-stone-900 border border-stone-800 p-8 md:p-12 relative overflow-hidden">
               {/* Decorative structural lines */}
               <div className="absolute top-0 right-0 w-16 h-[1px] bg-stone-700"></div>
               <div className="absolute top-0 right-0 w-[1px] h-16 bg-stone-700"></div>
               
               <h3 className="text-white text-xl font-light tracking-tight mb-8 pb-8 border-b border-stone-800">Application Requirements</h3>
               
               <ul className="space-y-8">

                  <li className="flex gap-6 items-start">
                     <span className="text-stone-600 text-sm font-mono mt-1">01</span>
                     <div>
                        <h4 className="text-stone-200 text-sm tracking-widest uppercase font-medium mb-2">Concept Details</h4>
                        <p className="text-stone-500 font-light text-sm leading-relaxed">Please clearly state your idea, preferred placement, and approximate size in cm. Vague requests may delay the process.</p>
                     </div>
                  </li>
                  <li className="flex gap-6 items-start">
                     <span className="text-stone-600 text-sm font-mono mt-1">02</span>
                     <div>
                        <h4 className="text-stone-200 text-sm tracking-widest uppercase font-medium mb-2">References</h4>
                        <p className="text-stone-500 font-light text-sm leading-relaxed">Provide 2-3 visual references. Do not send copies of other artists' work to duplicate; we only use them to understand your aesthetic.</p>
                     </div>
                  </li>
                  <li className="flex gap-6 items-start">
                     <span className="text-stone-600 text-sm font-mono mt-1">03</span>
                     <div>
                        <h4 className="text-stone-200 text-sm tracking-widest uppercase font-medium mb-2">Availability</h4>
                        <p className="text-stone-500 font-light text-sm leading-relaxed">Let us know if you have specific required dates, or if you are local to Utrecht and flexible for cancellations.</p>
                     </div>
                  </li>
               </ul>

               <div className="mt-12 pt-8 border-t border-stone-800 flex justify-between items-center text-stone-600 text-[10px] tracking-[0.2em] uppercase">
                  <span>Tēchne Tattoo Atelier</span>
                  <span>Bernadottelaan 13, 3527 GA Utrecht</span>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
