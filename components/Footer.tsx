import React from 'react';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-950 text-stone-200 pt-16 pb-8 border-t border-stone-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-2xl font-serif font-bold text-white tracking-widest mb-6">NAILART</h2>
            <p className="text-stone-400 text-sm leading-relaxed mb-6">
              The premier destination for nail artistry, trends, and education. We bring the salon experience to your screen with curated designs and expert advice.
            </p>
            <div className="flex space-x-4">
              <Instagram className="w-5 h-5 text-stone-500 hover:text-rose-400 cursor-pointer transition-colors" />
              <Facebook className="w-5 h-5 text-stone-500 hover:text-rose-400 cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 text-stone-500 hover:text-rose-400 cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-6">Discover</h3>
            <ul className="space-y-4 text-sm text-stone-400">
              <li><a href="#" className="hover:text-rose-400 transition-colors">Trending Now</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Spring Collection</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Bridal Edits</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Editor's Picks</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-6">Learn</h3>
            <ul className="space-y-4 text-sm text-stone-400">
              <li><a href="#" className="hover:text-rose-400 transition-colors">Beginner Tutorials</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Masterclasses</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Nail Care 101</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Tool Guide</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-6">Newsletter</h3>
            <p className="text-stone-400 text-sm mb-4">Subscribe for the latest trends and exclusive drops.</p>
            <div className="flex flex-col space-y-2">
              <input
                type="email"
                placeholder="Your email address"
                className="bg-stone-900 border border-stone-700 text-white px-4 py-2 text-sm rounded-lg focus:outline-none focus:border-rose-500 transition-colors placeholder-stone-500"
              />
              <button className="bg-rose-600 hover:bg-rose-500 text-white px-4 py-2 text-sm font-medium uppercase tracking-wider rounded-lg transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-500">
          <p>&copy; 2024 NAILART Media. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-rose-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-rose-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-rose-400 transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;