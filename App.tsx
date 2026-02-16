
import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import SkillsChart from './components/SkillsChart';
import AiTwin from './components/AiTwin';
import VisionSection from './components/VisionSection';
import { BIO_DATA, PROJECTS } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 selection:bg-indigo-500/30">
      <Navigation />
      
      <main>
        <Hero />

        {/* About Section */}
        <section id="about" className="py-24 relative border-y border-white/5 bg-zinc-950/30">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div className="order-2 lg:order-1">
                <h2 className="text-4xl font-bold font-heading mb-10 tracking-tight">Engineering <span className="text-indigo-400">Philosophy</span></h2>
                <div className="space-y-8 text-zinc-400 leading-relaxed font-medium">
                  <p>
                    I approach software development as a craft where performance, security, and scalability are non-negotiable. My focus is on building distributed systems that remain resilient under high load.
                  </p>
                  
                  {/* Experience Timeline */}
                  <div className="mt-12 space-y-10">
                    {BIO_DATA.experience.map((exp, i) => (
                      <div key={i} className="relative pl-8 border-l border-zinc-800 group">
                        <div className="absolute left-0 top-1 -translate-x-1/2 w-2 h-2 rounded-full bg-zinc-800 ring-4 ring-zinc-950 group-hover:bg-indigo-500 transition-all"></div>
                        <div>
                          <h4 className="font-bold text-zinc-200 text-lg">{exp.position}</h4>
                          <p className="text-sm text-indigo-400/80 font-semibold mb-3">{exp.company} // {exp.period}</p>
                          <p className="text-sm leading-relaxed text-zinc-500">{exp.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div id="skills" className="order-1 lg:order-2">
                <div className="glass p-10 rounded-3xl border-white/5 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative bg-zinc-900/20">
                  <div className="flex justify-between items-center mb-8">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">Core Architecture Matrix</span>
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                      <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                      <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
                    </div>
                  </div>
                  <SkillsChart />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section id="projects" className="py-32">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
              <div className="max-w-xl">
                <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 tracking-tight">Technical <span className="gradient-text">Showcase</span></h2>
                <p className="text-zinc-500 font-medium">A selection of architecture-first projects designed for performance and reliability.</p>
              </div>
              <a href="#" className="px-6 py-3 rounded-full border border-white/5 hover:bg-white/5 text-xs font-bold uppercase tracking-widest text-zinc-400 transition-all">
                Full Repository Catalog
              </a>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {PROJECTS.map((project, i) => (
                <div key={i} className="group flex flex-col h-full bg-zinc-900/30 rounded-2xl border border-white/5 hover:border-indigo-500/30 transition-all duration-500">
                  <div className="aspect-[16/10] relative overflow-hidden rounded-t-2xl">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700 brightness-75 group-hover:brightness-100" />
                    <div className="absolute top-4 left-4 flex gap-2">
                      {project.tags.slice(0, 2).map((tag, j) => (
                        <span key={j} className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-md text-[10px] font-bold text-indigo-300 uppercase tracking-tight border border-white/10">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <div className="p-8 flex flex-col flex-1">
                    <h3 className="text-xl font-bold mb-3 text-zinc-100">{project.title}</h3>
                    <p className="text-sm text-zinc-500 mb-8 leading-relaxed font-medium line-clamp-3">{project.description}</p>
                    <div className="mt-auto">
                      <a href={project.link} className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-indigo-400 hover:text-indigo-300 transition-colors">
                        Inspect Case Study 
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <AiTwin />
        <VisionSection />

        {/* Contact Section */}
        <section className="py-32 relative border-t border-white/5">
          <div className="container mx-auto px-6 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-5xl md:text-7xl font-bold font-heading mb-8 tracking-tighter">
                Building the <br />
                <span className="text-indigo-500">Next Infrastructure.</span>
              </h2>
              <p className="text-zinc-400 mb-12 text-lg font-medium">
                Let's discuss architectural challenges, system optimization, or potential collaborations.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <a href="mailto:hello@alexrivera.dev" className="px-12 py-5 bg-zinc-100 text-zinc-950 font-bold rounded-xl hover:bg-white transition-all transform hover:-translate-y-1">
                  Initiate Discussion
                </a>
                <a href="#" className="px-12 py-5 glass border border-white/10 rounded-xl font-bold hover:bg-white/5 transition-all transform hover:-translate-y-1">
                  Technical CV
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-16 bg-zinc-950 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="text-left">
              <div className="text-xl font-bold font-heading mb-2">ALEX <span className="text-indigo-500">RIVERA</span></div>
              <p className="text-xs text-zinc-600 font-medium tracking-tight">Focusing on distributed systems and high-scale engineering.</p>
            </div>
            <div className="flex gap-10 text-xs font-bold uppercase tracking-widest text-zinc-500">
              <a href="#" className="hover:text-indigo-400 transition-colors">GitHub</a>
              <a href="#" className="hover:text-indigo-400 transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-indigo-400 transition-colors">X / Twitter</a>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-white/5 text-[10px] text-zinc-700 font-bold uppercase tracking-[0.3em] text-center">
            Designed for Performance & Resilience // {new Date().getFullYear()}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
