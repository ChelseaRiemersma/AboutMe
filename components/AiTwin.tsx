
import React, { useState, useRef, useEffect } from 'react';
import { geminiService } from '../services/geminiService';
import { Message } from '../types';

const AiTwin: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "System initialized. I can provide details regarding Alex's technical stack, architecture philosophy, or past projects. How can I assist you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    const response = await geminiService.chat(userMsg, messages);
    
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsLoading(false);
  };

  return (
    <section id="ai-twin" className="py-24 relative bg-zinc-950/50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 tracking-tight">Interactive <span className="text-indigo-400">Consultant</span></h2>
            <p className="text-zinc-500 font-medium">An LLM-driven interface trained on my technical background and professional values.</p>
          </div>

          <div className="glass rounded-2xl overflow-hidden border border-white/5 flex flex-col h-[550px] shadow-2xl">
            {/* Header */}
            <div className="p-5 border-b border-white/5 flex items-center justify-between bg-zinc-900/50">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-sm font-bold">
                  AR
                </div>
                <div>
                  <h3 className="font-bold text-xs uppercase tracking-widest text-zinc-300">Technical Support Agent</h3>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div>
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-tighter">Service Active</span>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth bg-zinc-950/30">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                    ? 'bg-zinc-100 text-zinc-950 font-medium rounded-tr-none' 
                    : 'bg-zinc-900/80 text-zinc-300 rounded-tl-none border border-white/5'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-zinc-900/80 p-4 rounded-xl rounded-tl-none border border-white/5 flex gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-600 animate-bounce"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-600 animate-bounce [animation-delay:-.15s]"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-600 animate-bounce [animation-delay:-.3s]"></div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-4 bg-zinc-900/80 border-t border-white/5 flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Query experience, stack, or availability..."
                className="flex-1 bg-zinc-950/50 border border-white/5 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 transition-colors font-medium text-zinc-200"
              />
              <button 
                type="submit" 
                disabled={isLoading}
                className="bg-indigo-600 text-white px-5 py-3 rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-indigo-500 transition-all disabled:opacity-50"
              >
                Execute
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiTwin;
