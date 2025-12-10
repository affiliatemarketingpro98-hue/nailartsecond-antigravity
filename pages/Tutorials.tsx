import React from 'react';
import { Play, Clock, Sparkles } from 'lucide-react';

const Tutorials: React.FC = () => {
  return (
    <div className="pt-24 pb-12 min-h-screen bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">Master The Art</h1>
          <p className="text-stone-400 max-w-2xl mx-auto">Watch our tutorials and learn professional nail art techniques</p>
        </div>

        {/* Featured Video Banner */}
        <div className="mb-16 relative rounded-2xl overflow-hidden shadow-2xl group">
          <video
            src="/images/Banner1.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-[50vh] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent">
            <div className="absolute bottom-10 left-10 text-white">
              <span className="bg-amber-500 text-stone-900 px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-full mb-4 inline-block">
                ✨ Featured Tutorial
              </span>
              <h2 className="text-4xl font-bold mb-2">Nail Art Application Guide</h2>
              <p className="text-stone-300">Learn professional decal application from our expert artists.</p>
            </div>
          </div>
        </div>

        {/* Video Grid */}
        <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
          <Sparkles className="text-amber-400" size={24} />
          Tutorial Videos
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {/* Video 1 - Product Showcase */}
          <div className="group bg-stone-900 rounded-xl overflow-hidden border border-stone-800 hover:border-amber-500/50 transition-all glow-card">
            <div className="relative aspect-video overflow-hidden">
              <video
                src="/images/Tutorial.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-2 right-2 bg-stone-950/80 backdrop-blur-md text-white px-2 py-1 text-xs rounded-lg flex items-center">
                <Clock size={12} className="mr-1" /> 5 min
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center">
                  <Play className="w-8 h-8 text-stone-900 ml-1" fill="currentColor" />
                </div>
              </div>
            </div>
            <div className="p-6">
              <span className="px-2 py-1 text-[10px] uppercase font-bold tracking-wider rounded-full bg-emerald-900/50 text-emerald-400 border border-emerald-700/50 mb-3 inline-block">
                Beginner
              </span>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">Product Application</h3>
              <p className="text-stone-400 text-sm">Learn how to apply nail decals perfectly every time.</p>
            </div>
          </div>

          {/* Video 2 - Shine Effect */}
          <div className="group bg-stone-900 rounded-xl overflow-hidden border border-stone-800 hover:border-amber-500/50 transition-all glow-card">
            <div className="relative aspect-video overflow-hidden">
              <video
                src="/images/Shine.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-2 right-2 bg-stone-950/80 backdrop-blur-md text-white px-2 py-1 text-xs rounded-lg flex items-center">
                <Clock size={12} className="mr-1" /> 8 min
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center">
                  <Play className="w-8 h-8 text-stone-900 ml-1" fill="currentColor" />
                </div>
              </div>
            </div>
            <div className="p-6">
              <span className="px-2 py-1 text-[10px] uppercase font-bold tracking-wider rounded-full bg-amber-900/50 text-amber-400 border border-amber-700/50 mb-3 inline-block">
                Intermediate
              </span>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">Glossy Shine Finish</h3>
              <p className="text-stone-400 text-sm">Get that salon-quality glossy finish at home.</p>
            </div>
          </div>

          {/* Video 3 - Banner Preview */}
          <div className="group bg-stone-900 rounded-xl overflow-hidden border border-stone-800 hover:border-amber-500/50 transition-all glow-card">
            <div className="relative aspect-video overflow-hidden">
              <video
                src="/images/tutorial 2.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-2 right-2 bg-stone-950/80 backdrop-blur-md text-white px-2 py-1 text-xs rounded-lg flex items-center">
                <Clock size={12} className="mr-1" /> 15 min
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center">
                  <Play className="w-8 h-8 text-stone-900 ml-1" fill="currentColor" />
                </div>
              </div>
            </div>
            <div className="p-6">
              <span className="px-2 py-1 text-[10px] uppercase font-bold tracking-wider rounded-full bg-rose-900/50 text-rose-400 border border-rose-700/50 mb-3 inline-block">
                Advanced
              </span>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">Advanced Techniques</h3>
              <p className="text-stone-400 text-sm">Master professional nail art layering techniques.</p>
            </div>
          </div>
        </div>

        {/* Quick Tips Section */}
        <div className="bg-gradient-to-r from-amber-950/30 to-stone-900/50 rounded-2xl p-8 border border-amber-900/30">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">💡 Quick Application Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-4">
              <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 text-stone-900 font-bold text-xl">1</div>
              <h3 className="text-white font-bold mb-2">Clean & Prep</h3>
              <p className="text-stone-400 text-sm">Clean nails with alcohol wipe for best adhesion</p>
            </div>
            <div className="p-4">
              <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 text-stone-900 font-bold text-xl">2</div>
              <h3 className="text-white font-bold mb-2">Apply Decal</h3>
              <p className="text-stone-400 text-sm">Press firmly from center outward to remove bubbles</p>
            </div>
            <div className="p-4">
              <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 text-stone-900 font-bold text-xl">3</div>
              <h3 className="text-white font-bold mb-2">Seal & Shine</h3>
              <p className="text-stone-400 text-sm">Apply top coat for long-lasting glossy finish</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tutorials;