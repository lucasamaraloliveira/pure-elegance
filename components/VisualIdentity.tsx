
import React from 'react';

interface VisualIdentityProps {
  translations: {
    tag: string;
    primary: string;
    primaryDesc: string;
    secondary: string;
    secondaryDesc: string;
    colors: string[];
    quote: string;
    quoteAuthor: string;
  };
}

const VisualIdentity: React.FC<VisualIdentityProps> = ({ translations: t }) => {
  return (
    <div className="space-y-24 md:space-y-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        <div className="reveal">
          <h2 className="text-[10px] uppercase tracking-[0.5em] mb-8 opacity-70">{t.tag}</h2>
          <div className="space-y-12">
            <div className="border-b border-black/10 pb-10">
              <span className="text-[9px] uppercase tracking-widest block mb-4 opacity-80">{t.primary}</span>
              <h4 className="font-serif text-5xl sm:text-6xl md:text-8xl break-words">Playfair Display</h4>
              <p className="mt-4 text-xs md:text-sm opacity-60 max-w-sm">{t.primaryDesc}</p>
            </div>
            <div className="pb-10">
              <span className="text-[9px] uppercase tracking-widest block mb-4 opacity-80">{t.secondary}</span>
              <h4 className="font-sans font-light text-4xl sm:text-5xl md:text-7xl tracking-tighter uppercase break-words">Montserrat</h4>
              <p className="mt-4 text-xs md:text-sm opacity-60 max-w-sm">{t.secondaryDesc}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 md:gap-6 reveal transition-delay-300">
          <div className="aspect-square bg-white border border-gray-100 p-6 md:p-8 flex flex-col justify-end shadow-sm">
            <span className="text-[9px] md:text-[10px] uppercase font-bold tracking-widest">{t.colors[0]}</span>
            <span className="text-[9px] opacity-60 font-mono">#FFFFFF</span>
          </div>
          <div className="aspect-square bg-[#1a1a1a] p-6 md:p-8 flex flex-col justify-end text-white shadow-xl">
            <span className="text-[9px] md:text-[10px] uppercase font-bold tracking-widest">{t.colors[1]}</span>
            <span className="text-[9px] opacity-60 font-mono">#1A1A1A</span>
          </div>
          <div className="aspect-square bg-[#d4af37]/20 p-6 md:p-8 flex flex-col justify-end border border-[#d4af37]/10">
            <span className="text-[9px] md:text-[10px] uppercase font-bold tracking-widest">{t.colors[2]}</span>
            <span className="text-[9px] opacity-60 font-mono">#D4AF37</span>
          </div>
          <div className="aspect-square bg-[#f5f5f5] p-6 md:p-8 flex flex-col justify-end border border-black/5">
            <span className="text-[9px] md:text-[10px] uppercase font-bold tracking-widest">{t.colors[3]}</span>
            <span className="text-[9px] opacity-60 font-mono">#F5F5F5</span>
          </div>
        </div>
      </div>

      <div className="reveal text-center max-w-2xl mx-auto py-16 md:py-24 border-t border-black/5">
        <h3 className="font-serif text-2xl md:text-4xl mb-8 italic leading-relaxed">{t.quote}</h3>
        <p className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-bold opacity-80">{t.quoteAuthor}</p>
      </div>
    </div>
  );
};

export default VisualIdentity;
