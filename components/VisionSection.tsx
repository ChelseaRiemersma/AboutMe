
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';

const VisionSection: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;
    setIsGenerating(true);
    const result = await geminiService.generateVisionImage(prompt);
    if (result) {
      setImage(result);
    }
    setIsGenerating(false);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-transparent to-blue-900/10">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold font-heading">Visualize the <span className="gradient-text">Future</span></h2>
            <p className="text-gray-400 leading-relaxed">
              I believe in building for a future where technology and humanity are seamlessly integrated. Use my custom AI vision generator to see what a "Future Developer Workspace" might look like.
            </p>
            <div className="space-y-4">
              <div className="relative">
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g., Cyberpunk Tokyo office, Holographic displays..."
                  className="w-full glass border border-white/10 rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="absolute right-2 top-2 bottom-2 bg-blue-600 text-white px-6 rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-blue-500 transition-all disabled:opacity-50"
                >
                  {isGenerating ? 'Drawing...' : 'Generate'}
                </button>
              </div>
              <p className="text-[10px] text-gray-500 uppercase tracking-tighter">Powered by Gemini 2.5 Flash Image</p>
            </div>
          </div>

          <div className="flex-1 w-full aspect-square glass rounded-3xl overflow-hidden relative flex items-center justify-center border border-white/10">
            {image ? (
              <img src={image} alt="AI Generated Vision" className="w-full h-full object-cover transition-all duration-700 animate-in fade-in" />
            ) : (
              <div className="text-center p-12 opacity-30">
                <div className="w-16 h-16 border-2 border-dashed border-white rounded-full mx-auto mb-4 animate-spin"></div>
                <p className="text-sm font-medium">Input a prompt to visualize the future</p>
              </div>
            )}
            {isGenerating && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-10">
                <div className="text-center">
                  <div className="inline-block w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                  <p className="text-xs font-bold uppercase tracking-widest text-blue-400">Synthesizing Pixels...</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
