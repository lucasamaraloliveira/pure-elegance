
import React from 'react';

interface LookbookProps {
  translations: { tag: string; title: string; desc: string; btn: string };
}

const Lookbook: React.FC<LookbookProps> = ({ translations: t }) => {
  const images = [
    { 
      src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800', 
      span: 'col-span-12 lg:col-span-7', 
      height: 'h-[400px] md:h-[600px]', 
      offset: 'lg:mt-0', 
      title: 'The Ethereal Gown' 
    },
    { 
      src: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800', 
      span: 'col-span-12 lg:col-span-4', 
      height: 'h-[350px] md:h-[400px]', 
      offset: 'lg:mt-40 lg:ml-auto', 
      title: 'Silk Nuance' 
    },
    { 
      src: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=800', 
      span: 'col-span-12 lg:col-span-5', 
      height: 'h-[400px] md:h-[500px]', 
      offset: 'lg:-mt-20', 
      title: 'Architectural Tailoring' 
    },
    { 
      src: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&q=80&w=800', 
      span: 'col-span-12 lg:col-span-6', 
      height: 'h-[450px] md:h-[700px]', 
      offset: 'lg:mt-0 lg:ml-auto', 
      title: 'Shadow & Light' 
    },
  ];

  return (
    <div className="container mx-auto px-6">
      <div className="flex flex-col lg:flex-row justify-between lg:items-end mb-16 md:mb-20 reveal">
        <div className="mb-8 lg:mb-0">
          <h2 className="text-[10px] uppercase tracking-[0.5em] mb-4 opacity-40">{t.tag}</h2>
          <h3 className="font-serif text-4xl md:text-5xl lg:text-7xl">{t.title}</h3>
        </div>
        <div className="max-w-xs lg:text-right opacity-60 text-xs md:text-sm italic">
          {t.desc}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-y-12 lg:gap-8 md:gap-12 pb-12 md:pb-24">
        {images.map((img, idx) => (
          <div key={idx} className={`${img.span} ${img.offset} reveal transition-delay-${idx * 150}`}>
            <div className={`relative w-full ${img.height} overflow-hidden group shadow-lg`}>
              <img 
                src={img.src} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale" 
                loading="lazy" 
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="text-[10px] uppercase tracking-[0.4em] font-light border border-white/40 px-6 py-3">{t.btn}</span>
              </div>
            </div>
            <div className="mt-4 flex justify-between items-center opacity-40 text-[9px] uppercase tracking-widest">
              <span>0{idx + 1}</span>
              <span>{img.title}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Lookbook;
