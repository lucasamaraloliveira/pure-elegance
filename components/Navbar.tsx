
import React, { useState, useEffect, useRef } from 'react';
import { Language } from '../types';

interface NavbarProps {
  currentLang: Language;
  onLangChange: (lang: Language) => void;
  translations: { philosophy: string; collection: string; identity: string };
}

const Navbar: React.FC<NavbarProps> = ({ currentLang, onLangChange, translations: t }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const sections = ['hero', 'philosophy', 'collection', 'identity'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const isDarkSection = activeSection === 'collection';
  const textColor = isDarkSection ? 'text-white' : 'text-black';
  const borderColor = isDarkSection ? 'border-white/20' : 'border-black/10';
  const trayBg = isDarkSection ? 'bg-[#1a1a1a]/95' : 'bg-white/95';

  const navLinks = [
    { name: t.philosophy, href: '#philosophy' },
    { name: t.collection, href: '#collection' },
    { name: t.identity, href: '#identity' },
  ];

  const languages: { code: Language; label: string }[] = [
    { code: 'pt', label: 'Português' },
    { code: 'en', label: 'English' },
    { code: 'es', label: 'Español' },
    { code: 'fr', label: 'Français' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 py-4 md:py-6 px-6 md:px-12 flex justify-between items-center ${isScrolled ? 'backdrop-blur-xl bg-white/5 border-b border-black/5' : 'bg-transparent'}`}>
        <div className={`transition-colors duration-500 z-50 ${isMenuOpen ? 'text-black' : textColor}`}>
          <a href="#" className="font-serif text-xl md:text-2xl tracking-tighter hover:opacity-70 transition-opacity">
            PURE <span className="italic font-light">Elegance</span>
          </a>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-12">
          <div className="flex space-x-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className={`text-[10px] uppercase tracking-[0.4em] font-semibold transition-all duration-500 hover:opacity-40 relative group ${textColor}`}>
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-[1px] ${isDarkSection ? 'bg-white' : 'bg-black'} transition-all duration-300 group-hover:w-full`}></span>
              </a>
            ))}
          </div>

          {/* Elegant Language Dropdown Tray */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className={`flex items-center space-x-2 text-[9px] uppercase font-bold tracking-widest transition-all duration-300 py-2 border-l pl-8 ${borderColor} ${textColor} hover:opacity-60`}
            >
              <span>{currentLang}</span>
              <svg
                className={`w-3 h-3 transition-transform duration-500 ${isLangOpen ? 'rotate-180' : ''}`}
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Tray Content */}
            <div className={`absolute right-0 mt-4 w-40 overflow-hidden transition-all duration-500 ease-in-out border ${borderColor} backdrop-blur-xl shadow-2xl ${trayBg} ${isLangOpen ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-4 scale-95 pointer-events-none'}`}>
              <div className="py-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      onLangChange(lang.code);
                      setIsLangOpen(false);
                    }}
                    className={`w-full text-left px-6 py-3 text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 ${textColor} ${currentLang === lang.code ? 'font-bold bg-white/10' : 'font-normal hover:bg-white/5 opacity-60 hover:opacity-100'}`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className={`md:hidden z-50 p-2 transition-colors duration-500 ${isMenuOpen ? 'text-black' : textColor}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <div className="w-6 h-5 flex flex-col justify-between items-end">
            <span className={`h-[1px] bg-current transition-all duration-300 ${isMenuOpen ? 'w-6 rotate-45 translate-y-[9px]' : 'w-6'}`}></span>
            <span className={`h-[1px] bg-current transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'w-4'}`}></span>
            <span className={`h-[1px] bg-current transition-all duration-300 ${isMenuOpen ? 'w-6 -rotate-45 -translate-y-[10px]' : 'w-5'}`}></span>
          </div>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 bg-white transition-transform duration-700 ease-in-out md:hidden ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="flex flex-col items-center justify-center h-full space-y-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-black text-2xl font-serif tracking-widest uppercase italic">
              {link.name}
            </a>
          ))}

          <div className="pt-12 w-full max-w-[200px]">
            <p className="text-[9px] uppercase tracking-widest text-center mb-6 opacity-60 font-bold">Select Language</p>
            <div className="grid grid-cols-2 gap-4">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => { onLangChange(lang.code); setIsMenuOpen(false); }}
                  className={`text-[10px] uppercase font-bold tracking-[0.3em] py-3 border transition-all ${currentLang === lang.code ? 'text-white bg-black border-black' : 'text-black/40 border-black/10'}`}
                >
                  {lang.code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
