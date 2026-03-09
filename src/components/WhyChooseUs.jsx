import React from 'react';

export default function WhyChooseUs() {
  const features = [
    { num: "01", title: "Bespoke Design", desc: "Every piece is custom drawn. We translate your concepts into permanent artistry that fits your anatomy perfectly, avoiding repetitive copies." },
    { num: "02", title: "Uncompromising Quality", desc: "From the machines we select to hospital-grade hygiene standards, every variable is optimized for an exceptional healed result." },
    { num: "03", title: "Dedicated Experience", desc: "A private studio environment meaning zero walk-in interruptions. Your session receives our total, undivided focus." }
  ];

  return (
    <section className="py-32 md:py-48 bg-stone-950 border-t border-stone-900 border-b">
      <div className="max-w-[1400px] mx-auto px-6">
        
        <div className="mb-24 md:mb-32">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-light text-white tracking-tighter">
            The <span className="font-semibold italic text-stone-300">Standard</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-12">
          {features.map((item, idx) => (
            <div key={idx} className="flex flex-col border-t border-stone-800 pt-10 group hover:border-white transition-colors duration-700">
              <div className="text-stone-800 text-7xl md:text-8xl font-light tracking-tighter mb-10 group-hover:text-stone-500 transition-colors duration-700">
                {item.num}
              </div>
              <h3 className="text-white text-2xl md:text-3xl font-medium tracking-tight mb-6">
                {item.title}
              </h3>
              <p className="text-stone-400 font-light text-lg leading-relaxed max-w-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
