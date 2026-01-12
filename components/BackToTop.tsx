
import React, { useState, useEffect } from 'react';

const BackToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      // Visibility toggle
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      // Section tracking for color change
      const sections = ['hero', 'philosophy', 'collection', 'identity'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Adjust the detection point to where the button actually sits (bottom-10)
          if (rect.top <= window.innerHeight - 80 && rect.bottom >= window.innerHeight - 80) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const isDarkSection = activeSection === 'collection';
  const colorClass = isDarkSection ? 'text-white' : 'text-black';
  const lineBgClass = isDarkSection ? 'bg-white/20 group-hover:bg-white' : 'bg-black/20 group-hover:bg-black';

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-10 right-10 z-40 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
      } ${colorClass}`}
    >
      <div className="flex flex-col items-center group">
        <span className="text-[10px] uppercase tracking-[0.3em] font-medium mb-2 rotate-90 origin-bottom group-hover:mb-4 transition-all duration-500">
          Top
        </span>
        <div className={`w-[1px] h-12 transition-colors duration-500 ${lineBgClass}`}></div>
      </div>
    </button>
  );
};

export default BackToTop;
