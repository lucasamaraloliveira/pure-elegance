
import React from 'react';

interface HeroProps {
  translations: { tag: string; title1: string; title2: string; desc: string; btn: string };
}

const Hero: React.FC<HeroProps> = ({ translations: t }) => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-12 bg-[#fcfcfc]">
      <div className="container mx-auto px-6 grid grid-cols-12 gap-y-12 lg:gap-4 items-center">
        <div className="col-span-12 lg:col-span-6 z-10 flex flex-col justify-center order-2 lg:order-1 text-center lg:text-left">
          <h2 className="text-[10px] md:text-xs uppercase tracking-[0.6em] mb-4 md:mb-6 opacity-70 reveal">{t.tag}</h2>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl lg:text-9xl leading-[0.9] mb-8 md:mb-10 reveal">
            {t.title1} <br />
            <span className="italic lg:ml-20">{t.title2}</span>
          </h1>
          <p className="max-w-md mx-auto lg:mx-0 text-xs md:text-base leading-relaxed text-gray-600 mb-10 md:mb-12 reveal transition-delay-200">
            {t.desc}
          </p>
          <div className="reveal transition-delay-400">
            <a href="#collection" className="inline-block group">
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold border-b border-black pb-2 group-hover:pr-8 transition-all duration-500 ease-in-out">
                {t.btn}
              </span>
            </a>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-6 relative h-[400px] sm:h-[500px] lg:h-[80vh] order-1 lg:order-2">
          <div className="absolute top-0 right-0 w-4/5 lg:w-4/5 h-full reveal overflow-hidden shadow-sm">
            <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800" alt="High Fashion" className="w-full h-full object-cover grayscale brightness-95" />
          </div>
          <div className="absolute bottom-[-5%] left-0 w-1/2 lg:w-3/5 h-1/2 lg:h-2/3 z-10 reveal transition-delay-500 shadow-2xl overflow-hidden border-[8px] md:border-[15px] border-[#fcfcfc]">
            <img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=600" alt="Detail" className="w-full h-full object-cover grayscale" />
          </div>
        </div>
      </div>
      <div className="hidden lg:block absolute -bottom-20 -left-20 w-80 h-80 border border-black/5 rounded-full pointer-events-none"></div>
    </section>
  );
};

export default Hero;
