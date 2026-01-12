
import React from 'react';
import { BrandEthos } from '../types';

interface BrandManifestoProps {
  ethos: BrandEthos;
  translations: { title: string; subtitle: string; mission: string };
}

const BrandManifesto: React.FC<BrandManifestoProps> = ({ ethos, translations: t }) => {
  return (
    <div className="grid grid-cols-12 gap-y-16 lg:gap-8 items-start">
      <div className="col-span-12 lg:col-span-5 reveal">
        <span className="text-[10px] font-bold uppercase tracking-widest block mb-4 border-l-2 border-black pl-4">{t.title}</span>
        <h3 className="font-serif text-3xl md:text-5xl leading-tight mb-8">
          {t.subtitle}
        </h3>
        <p className="text-base md:text-lg leading-relaxed italic text-gray-600 mb-0 lg:mb-12">
          "{ethos.manifesto}"
        </p>
      </div>

      <div className="col-span-12 lg:col-span-6 lg:ml-auto reveal transition-delay-300">
        <div className="bg-[#f9f9f9] p-8 md:p-16 relative">
          <div className="absolute -top-4 -left-4 w-10 h-10 md:w-12 md:h-12 bg-black text-white flex items-center justify-center font-serif text-xl md:text-2xl italic">E</div>

          <div className="mb-12">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-4 opacity-70">{t.mission}</h4>
            <p className="text-lg md:text-xl font-light leading-relaxed">
              {ethos.mission}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
            {ethos.values.map((value, idx) => (
              <div key={idx} className="group border-b border-black/5 sm:border-none pb-4 sm:pb-0">
                <span className="text-[10px] opacity-50 mb-1 block">0{idx + 1}</span>
                <h5 className="font-serif text-base md:text-lg tracking-wide group-hover:translate-x-2 transition-transform duration-300">{value}</h5>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandManifesto;
