import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import WhyChooseUs from './components/WhyChooseUs';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import InstagramCTA from './components/InstagramCTA';
import Footer from './components/Footer';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-stone-800 selection:text-white bg-stone-950 relative">
      <Hero />
      <About />
      <Gallery />
      <WhyChooseUs />
      <Reviews />
      <Contact />
      <InstagramCTA />
      <Footer />
      
      {/* Sticky Consultation Button to increase conversion rate gently */}
      <div 
        className={`fixed bottom-0 left-0 w-full z-50 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] ${scrolled ? 'translate-y-0' : 'translate-y-full'}`}
      >
        <a 
          href="#contact"
          className="bg-white flex items-center justify-between text-stone-950 px-8 py-5 md:px-12 md:py-6 tracking-[0.2em] font-medium uppercase text-[10px] md:text-xs hover:bg-stone-200 transition-colors duration-500 group border-t border-stone-300"
        >
           <span>Submit Project Inquiry</span>
           <span className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500">↗</span>
        </a>
      </div>
    </div>
  );
}

export default App;
