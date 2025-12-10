import React, { useState } from 'react';
import { Upload, Sparkles, MessageSquare } from 'lucide-react';
import { askPersonalStylist } from '../services/geminiService';

const Community: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAskAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setAiResponse('');

    const response = await askPersonalStylist(prompt);

    setAiResponse(response);
    setLoading(false);
  };

  return (
    <div className="pt-24 pb-12 min-h-screen bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif text-white mb-6">The Community</h1>
          <p className="text-stone-400 max-w-2xl mx-auto">Share your creations, get feedback, and consult with our AI Expert Stylist.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main Feed Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* Upload Box */}
            <div className="bg-stone-900 p-8 rounded-xl shadow-lg border border-stone-800 text-center">
              <div className="border-2 border-dashed border-stone-700 rounded-xl p-10 hover:border-rose-500/50 transition-colors cursor-pointer group">
                <Upload className="w-10 h-10 text-stone-500 mx-auto mb-4 group-hover:text-rose-400 transition-colors" />
                <h3 className="text-lg font-bold text-white mb-1">Show Your Nails</h3>
                <p className="text-sm text-stone-500">Drag and drop your best shot, or click to browse.</p>
                <input type="file" className="hidden" accept="image/*" />
              </div>
            </div>

            {/* Community Posts */}
            {[
              { id: 1, user: 'Jessica M.', content: 'Trying out the new aura gradient trend! What do you think?', img: 'https://images.unsplash.com/photo-1595854341656-e41f02d579c3?auto=format&fit=crop&w=800&q=80', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80' },
              { id: 2, user: 'Sarah K.', content: 'First time using chrome powder. Obsessed with the reflection.', img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80' },
              { id: 3, user: 'Emily R.', content: 'Minimalist lines for the weekend.', img: 'https://images.unsplash.com/photo-1632733711679-5298847015d6?auto=format&fit=crop&w=800&q=80', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80' }
            ].map((post) => (
              <div key={post.id} className="bg-stone-900 rounded-xl shadow-lg border border-stone-800 overflow-hidden">
                <div className="p-4 flex items-center space-x-3">
                  <img src={post.avatar} className="w-10 h-10 rounded-full object-cover ring-2 ring-stone-700" alt="User" />
                  <div>
                    <p className="text-sm font-bold text-white">{post.user}</p>
                    <p className="text-xs text-stone-500">New York • 2h ago</p>
                  </div>
                </div>
                <img src={post.img} className="w-full h-96 object-cover" alt="Community Post" />
                <div className="p-4">
                  <p className="text-stone-300 text-sm mb-2"><span className="font-bold text-white">{post.user}</span> {post.content}</p>
                  <div className="flex space-x-4 text-xs text-stone-500 font-bold uppercase tracking-wide mt-4">
                    <span className="cursor-pointer hover:text-rose-400 transition-colors">Like</span>
                    <span className="cursor-pointer hover:text-rose-400 transition-colors">Comment</span>
                    <span className="cursor-pointer hover:text-rose-400 transition-colors">Share</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar / AI Feature */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              {/* AI Stylist Card */}
              <div className="bg-gradient-to-br from-stone-900 to-rose-950/30 text-white p-8 rounded-xl shadow-2xl relative overflow-hidden border border-stone-800">
                <div className="absolute top-0 right-0 p-3 opacity-20">
                  <Sparkles className="w-24 h-24 text-rose-400" />
                </div>

                <h2 className="text-2xl font-serif mb-2 relative z-10">AI Stylist</h2>
                <p className="text-stone-400 text-sm mb-6 relative z-10">Not sure what to paint next? Describe your mood, outfit, or occasion.</p>

                <form onSubmit={handleAskAI} className="relative z-10">
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., I'm going to a beach wedding in Italy..."
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl p-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-rose-500 mb-4 h-24 resize-none"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs uppercase tracking-widest py-3 rounded-lg transition-colors flex items-center justify-center disabled:opacity-50 shadow-lg shadow-rose-600/20"
                  >
                    {loading ? 'Consulting...' : 'Get Advice'}
                  </button>
                </form>

                {aiResponse && (
                  <div className="mt-6 pt-6 border-t border-stone-800 animate-fade-in">
                    <div className="flex items-start space-x-2">
                      <MessageSquare className="w-4 h-4 text-rose-400 flex-shrink-0 mt-1" />
                      <p className="text-sm text-stone-300 italic">"{aiResponse}"</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Top Contributors */}
              <div className="bg-stone-900 p-6 rounded-xl shadow-lg border border-stone-800 mt-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-4">Top Artists</h3>
                <ul className="space-y-4">
                  {[
                    { name: "Artist Studio A", img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=100&q=80' },
                    { name: "Coco Nails", img: 'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=100&q=80' },
                    { name: "Luna Artistry", img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80' },
                    { name: "The Gel Bar", img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80' },
                    { name: "Mina K.", img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80' }
                  ].map((a, i) => (
                    <li key={i} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-stone-600 font-serif font-bold text-lg">0{i + 1}</span>
                        <img src={a.img} className="w-8 h-8 rounded-full object-cover ring-2 ring-stone-700" alt="Artist" />
                        <span className="text-sm font-medium text-stone-300">{a.name}</span>
                      </div>
                      <span className="text-xs text-rose-400 font-bold">12k</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;