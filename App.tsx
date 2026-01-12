
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandManifesto from './components/BrandManifesto';
import Lookbook from './components/Lookbook';
import VisualIdentity from './components/VisualIdentity';
import WhatsAppButton from './components/WhatsAppButton';
import BackToTop from './components/BackToTop';
import Footer from './components/Footer';
import { getBrandEthos } from './services/geminiService';
import { BrandEthos, Language } from './types';
import { translations } from './translations';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('pt');
  const [ethos, setEthos] = useState<BrandEthos | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await getBrandEthos(lang);
        setEthos(data);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [lang]);

  useEffect(() => {
    if (!loading) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      }, { threshold: 0.1 });

      const elements = document.querySelectorAll('.reveal');
      elements.forEach(el => observer.observe(el));

      return () => observer.disconnect();
    }
  }, [loading, ethos]);

  const t = translations[lang];

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#fcfcfc]">
        <div className="flex flex-col items-center">
          <h1 className="font-serif text-4xl mb-6 tracking-[0.3em] uppercase animate-pulse">Pure Elegance</h1>
          <div className="w-16 h-[1px] bg-black"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative bg-[#fcfcfc] min-h-screen">
      <Navbar currentLang={lang} onLangChange={setLang} translations={t.nav} />
      
      <main>
        <Hero translations={t.hero} />
        
        <section id="philosophy" className="py-32 px-6 md:px-24 max-w-7xl mx-auto">
          {ethos && <BrandManifesto ethos={ethos} translations={t.manifesto} />}
        </section>

        <section id="collection" className="py-32 bg-[#1a1a1a] text-white overflow-hidden">
          <Lookbook translations={t.lookbook} />
        </section>

        <section id="identity" className="py-32 px-6 md:px-24 max-w-7xl mx-auto">
          <VisualIdentity translations={t.identity} />
        </section>
      </main>

      <Footer translations={t.footer} />
      
      <WhatsAppButton label={t.whatsapp} />
      <BackToTop />
    </div>
  );
};

export default App;
