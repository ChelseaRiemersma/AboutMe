
import React from 'react';
import { BIO_DATA } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Gradients */}
      <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-7xl md:text-9xl font-extrabold font-heading leading-[0.9] mb-8 tracking-tighter">
            Architecting <br />
            <span className="gradient-text">Systems at Scale.</span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            {BIO_DATA.summary}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="#projects" className="w-full sm:w-auto px-10 py-4 bg-zinc-100 text-zinc-950 font-bold rounded-full hover:bg-white transition-all transform hover:-translate-y-1 active:scale-95">
              Explore Projects
            </a>
            <a href="#ai-twin" className="w-full sm:w-auto px-10 py-4 glass text-zinc-100 font-bold rounded-full border border-white/5 hover:border-white/20 transition-all transform hover:-translate-y-1 active:scale-95">
              Technical Inquiry
            </a>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-30">
        <div className="w-px h-16 bg-gradient-to-b from-indigo-500 to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
