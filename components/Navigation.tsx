
import React, { useState, useEffect } from 'react';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4 glass' : 'py-8 bg-transparent'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold font-heading tracking-tighter">
          ALEX<span className="gradient-text">RIVERA</span>
        </a>
        <div className="hidden md:flex items-center space-x-8">
          <a href="#about" className="text-sm font-medium hover:text-blue-400 transition-colors">About</a>
          <a href="#skills" className="text-sm font-medium hover:text-blue-400 transition-colors">Skills</a>
          <a href="#projects" className="text-sm font-medium hover:text-blue-400 transition-colors">Projects</a>
          <a href="#ai-twin" className="px-4 py-2 rounded-full border border-blue-500/50 text-sm font-medium hover:bg-blue-500/10 transition-all">
            Ask My AI
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
