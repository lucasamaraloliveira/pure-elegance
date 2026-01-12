
import React from 'react';

interface FooterProps {
  translations: { tag: string; socials: string; copy: string };
}

const Footer: React.FC<FooterProps> = ({ translations: t }) => {
  return (
    <footer className="py-16 md:py-20 bg-white border-t border-black/5 px-6 md:px-24">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-12 md:space-y-0">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h2 className="font-serif text-2xl md:text-3xl tracking-tighter mb-4">PURE Elegance</h2>
            <p className="text-[9px] md:text-[10px] uppercase tracking-[0.4em] opacity-90">{t.tag}</p>
          </div>

          <div className="flex flex-col items-center md:items-end">
            <span className="text-[9px] md:text-[10px] uppercase tracking-widest font-bold mb-6 opacity-80">{t.socials}</span>
            <div className="flex space-x-8 text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-medium">
              <a href="#" className="hover:opacity-40 transition-opacity">Instagram</a>
              <a href="#" className="hover:opacity-40 transition-opacity">Pinterest</a>
              <a href="#" className="hover:opacity-40 transition-opacity">Journal</a>
            </div>
          </div>
        </div>

        <div className="mt-16 md:mt-20 pt-8 border-t border-black/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[8px] md:text-[9px] uppercase tracking-[0.3em] opacity-80 text-center">
          <span>&copy; 2025 Pure Elegance. {t.copy}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
