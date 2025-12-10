import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, PlayCircle, TrendingUp, ShoppingBag, Instagram, Upload, Heart, Bookmark, Filter, Zap, Play } from 'lucide-react';
import { getAITrendForecast } from '../services/geminiService';

const Home: React.FC = () => {
  const [trendForecast, setTrendForecast] = useState<string>('Loading latest trends from our AI fashion editor...');
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    const fetchForecast = async () => {
      const forecast = await getAITrendForecast();
      setTrendForecast(forecast);
    };
    fetchForecast();
  }, []);

  // User's Nail Art Decal Images
  const trendingLooks = [
    { id: 1, title: 'Red Floral Decals', category: 'Floral', img: '/images/uploaded_image_0_1765131931306.jpg', height: 'aspect-[3/4]' },
    { id: 2, title: 'Magnolia Pearl', category: 'Elegant', img: '/images/uploaded_image_1_1765131931306.jpg', height: 'aspect-[2/3]' },
    { id: 3, title: 'Gold Snake & Moon', category: 'Celestial', img: '/images/uploaded_image_2_1765131931306.jpg', height: 'aspect-square' },
    { id: 4, title: 'Rose Bouquet', category: 'Romantic', img: '/images/uploaded_image_3_1765131931306.jpg', height: 'aspect-[4/5]' },
    { id: 5, title: 'Gold Floral Matte', category: 'Luxury', img: '/images/uploaded_image_4_1765131931306.jpg', height: 'aspect-[1/2]' },
    { id: 6, title: 'Japanese Peony', category: 'Floral', img: '/images/uploaded_image_0_1765131931306.jpg', height: 'aspect-[3/4]' },
    { id: 7, title: 'Silver Swirl', category: 'Elegant', img: '/images/uploaded_image_1_1765131931306.jpg', height: 'aspect-[4/5]' },
    { id: 8, title: 'Celestial Serpent', category: 'Celestial', img: '/images/uploaded_image_2_1765131931306.jpg', height: 'aspect-[3/4]' },
  ];

  const filteredLooks = activeTab === 'All' ? trendingLooks : trendingLooks.filter(l => l.category === activeTab);

  return (
    <div className="w-full">
      {/* Hero Section with Image Collage */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* Collage Background */}
        <div className="absolute inset-0 grid grid-cols-3 md:grid-cols-6 gap-1">
          <div className="relative overflow-hidden">
            <img src="/images/uploaded_image_0_1765138096595.jpg" alt="Marble Gold" className="w-full h-full object-cover filter brightness-[0.85] hover:brightness-100 transition-all duration-500" />
          </div>
          <div className="relative overflow-hidden">
            <img src="/images/uploaded_image_1_1765138096595.jpg" alt="Cat Art" className="w-full h-full object-cover filter brightness-[0.85] hover:brightness-100 transition-all duration-500" />
          </div>
          <div className="relative overflow-hidden">
            <img src="/images/uploaded_image_0_1765137918311.jpg" alt="Versace Gold" className="w-full h-full object-cover filter brightness-[0.85] hover:brightness-100 transition-all duration-500" />
          </div>
          <div className="relative overflow-hidden hidden md:block">
            <img src="/images/uploaded_image_2_1765138096595.jpg" alt="Blue Lotus" className="w-full h-full object-cover filter brightness-[0.85] hover:brightness-100 transition-all duration-500" />
          </div>
          <div className="relative overflow-hidden hidden md:block">
            <img src="/images/uploaded_image_3_1765136695967.jpg" alt="Galaxy" className="w-full h-full object-cover filter brightness-[0.85] hover:brightness-100 transition-all duration-500" />
          </div>
          <div className="relative overflow-hidden hidden md:block">
            <img src="/images/uploaded_image_4_1765136695967.jpg" alt="Dragon" className="w-full h-full object-cover filter brightness-[0.85] hover:brightness-100 transition-all duration-500" />
          </div>
        </div>
        {/* Lighter overlay for better visibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/40 to-transparent"></div>

        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4 animate-fade-in-up">
          <span className="text-amber-300 uppercase tracking-[0.3em] text-xs md:text-sm font-medium mb-6 border border-amber-400/40 px-6 py-2 rounded-full backdrop-blur-md bg-amber-950/30">
            ✨ The New Collection Dropped
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-bold mb-6 leading-tight tracking-tight">
            Decals That Make <br /><span className="text-amber-300 font-light">Nails Pop!</span>
          </h1>
          <p className="text-stone-200 max-w-xl mx-auto text-lg mb-12 font-light tracking-wide leading-relaxed">
            Discover avant-garde designs, master professional techniques, and shop our exclusive line of artisan nail stickers.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <Link to="/gallery" className="px-10 py-4 bg-amber-400 text-stone-900 font-bold uppercase tracking-widest rounded-full hover:bg-amber-300 transition-all transform hover:-translate-y-1 shadow-xl hover:shadow-2xl">
              Explore Designs
            </Link>
            <Link to="/tutorials" className="px-10 py-4 bg-transparent border border-white/60 text-white font-bold uppercase tracking-widest rounded-full hover:bg-white/10 transition-all backdrop-blur-sm">
              Learn Art
            </Link>
          </div>
        </div>
      </section>

      {/* AI Trend Forecast Banner */}
      <section className="bg-stone-950 text-rose-50 py-4 px-4 overflow-hidden border-b border-rose-900/30">
        <div className="max-w-7xl mx-auto flex items-center justify-center space-x-4">
          <TrendingUp className="w-5 h-5 text-rose-400 flex-shrink-0 animate-pulse" />
          <p className="text-xs md:text-sm tracking-wide font-medium text-center">
            <span className="font-bold text-rose-400 uppercase mr-2">2025 Forecast:</span>
            {trendForecast}
          </p>
        </div>
      </section>

      {/* Pinterest-Style Trending Section */}
      <section className="py-24 bg-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center mb-12 text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Trending Nail Looks</h2>
            <p className="text-stone-400 italic font-serif mb-8">Curated inspiration from top artists this week</p>

            {/* Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-3">
              {['All', 'Floral', 'Elegant', 'Celestial', 'Romantic', 'Luxury'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${activeTab === tab
                    ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30 transform scale-105'
                    : 'bg-stone-800/50 text-stone-400 border border-stone-700 hover:border-stone-500 hover:text-white'
                    }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Masonry Grid */}
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4 px-2">
            {filteredLooks.map((look) => (
              <div
                key={look.id}
                className={`break-inside-avoid relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 bg-stone-800/50 border border-stone-700/50 cursor-zoom-in glow-card`}
              >
                <div className="relative">
                  <img
                    src={look.img}
                    alt={look.title}
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Glassmorphism Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <div className="absolute top-4 right-4 flex space-x-2 translate-y-[-10px] group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <button className="p-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-rose-500 hover:text-white transition-colors">
                        <Heart size={16} />
                      </button>
                      <button className="p-2 bg-rose-600 rounded-full text-white hover:bg-rose-500 transition-colors shadow-lg">
                        <Bookmark size={16} />
                      </button>
                    </div>
                    <span className="text-rose-400 text-[10px] font-bold uppercase tracking-widest mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                      {look.category}
                    </span>
                    <h3 className="text-white font-serif text-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                      {look.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/gallery" className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-white hover:text-rose-400 transition-colors border-b border-white hover:border-rose-400 pb-1">
              View Full Gallery <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Masterclass & Tutorials - REDESIGNED: Colorful & Cool */}
      <section className="py-24 relative overflow-hidden bg-stone-950">
        {/* Animated Gradient Background Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] mix-blend-screen animate-pulse"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-rose-600/15 rounded-full blur-[100px] mix-blend-screen"></div>
          <div className="absolute top-[30%] left-[30%] w-[400px] h-[400px] bg-blue-600/15 rounded-full blur-[100px] mix-blend-screen"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center space-x-2 mb-2">
                <Zap className="w-4 h-4 text-yellow-400" fill="currentColor" />
                <span className="text-blue-400 font-bold tracking-widest uppercase text-xs">The Academy</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-100 to-blue-200 mb-6 drop-shadow-sm">
                Master The Craft
              </h2>
              <p className="text-stone-400 text-lg font-light leading-relaxed max-w-xl">
                Elevate your artistry. From viral Korean trends to precision sculpting, learn directly from the world's most innovative nail technicians.
              </p>
            </div>
            <Link to="/tutorials" className="group flex items-center space-x-2 text-white border border-white/20 px-6 py-3 rounded-full hover:bg-white/10 hover:border-white/50 transition-all backdrop-blur-sm">
              <span className="text-xs font-bold uppercase tracking-widest">View All Courses</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

            {/* Main Feature - Cinematic Card */}
            <div className="lg:col-span-8 relative group cursor-pointer h-[500px] rounded-[2rem] overflow-hidden shadow-2xl ring-1 ring-white/10">
              <img
                src="https://images.unsplash.com/photo-1600061154474-44d983021f18?auto=format&fit=crop&w=1200&q=80"
                alt="Masterclass"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent opacity-90 transition-opacity duration-300"></div>

              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40 group-hover:scale-110 group-hover:bg-rose-500 group-hover:border-rose-500 transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                  <Play className="w-8 h-8 text-white ml-1 fill-white" />
                </div>
              </div>

              {/* Text Content */}
              <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
                <div className="flex items-center space-x-3 mb-4">
                  <span className="bg-rose-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg shadow-rose-500/30">Premium</span>
                  <span className="text-stone-400 text-xs uppercase tracking-wider font-medium">45 min • Advanced</span>
                </div>
                <h3 className="text-3xl md:text-5xl font-serif font-bold text-white mb-2 leading-tight">Velvet Cat-Eye Sculpting</h3>
                <p className="text-stone-400 line-clamp-2 max-w-lg font-light text-sm md:text-base">
                  Unlock the secrets of magnetic gels. Learn how to control polarity for that deep, crushed velvet finish that is taking over social media.
                </p>
              </div>
            </div>

            {/* Side List - Vibrant Vertical Cards */}
            <div className="lg:col-span-4 flex flex-col gap-4 h-[500px]">
              {[
                { title: 'Aura Airbrushing', time: '12 min', color: 'from-blue-500/20 to-purple-500/20 border-blue-500/30', img: 'https://images.unsplash.com/photo-1516062423045-f9a823f868fa?auto=format&fit=crop&w=400&q=80' },
                { title: 'Applying Stickers', time: '5 min', color: 'from-pink-500/20 to-rose-500/20 border-pink-500/30', img: 'https://images.unsplash.com/photo-1505682614136-04d30fbb38a3?auto=format&fit=crop&w=400&q=80' },
                { title: 'Encapsulated Flowers', time: '20 min', color: 'from-green-500/20 to-teal-500/20 border-teal-500/30', img: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=400&q=80' }
              ].map((item, i) => (
                <div key={i} className={`flex-1 relative group cursor-pointer overflow-hidden rounded-2xl border border-stone-700/50 bg-gradient-to-r ${item.color} backdrop-blur-md hover:border-white/40 transition-all hover:translate-x-[-5px]`}>
                  <div className="absolute inset-0 flex items-center p-4">
                    <div className="w-24 h-20 rounded-xl overflow-hidden shadow-lg flex-shrink-0 mr-4 relative">
                      <img src={item.img} className="w-full h-full object-cover" alt={item.title} />
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                        <PlayCircle size={20} className="text-white opacity-80" />
                      </div>
                    </div>
                    <div className="flex-grow">
                      <h4 className="text-white font-serif text-lg font-bold mb-1 group-hover:text-blue-200 transition-colors">{item.title}</h4>
                      <span className="text-stone-500 text-xs uppercase tracking-wider flex items-center">
                        <ClockIcon className="w-3 h-3 mr-1" /> {item.time}
                      </span>
                    </div>
                    <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-stone-900 text-white transition-all">
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product Recommendations */}
      <section className="py-24 bg-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-white mb-4">Tools & Stickers We Love</h2>
            <div className="w-12 h-1 bg-rose-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: 'Red Floral Decals', price: '$4.99', oldPrice: '$8.99', img: '/images/uploaded_image_0_1765131931306.jpg' },
              { name: 'Magnolia Pearl Set', price: '$5.49', oldPrice: '$9.99', img: '/images/uploaded_image_1_1765131931306.jpg' },
              { name: 'Gold Snake & Moon', price: '$6.99', oldPrice: '$12.99', img: '/images/uploaded_image_2_1765131931306.jpg' },
              { name: 'Rose Bouquet Pack', price: '$4.49', oldPrice: '$7.99', img: '/images/uploaded_image_3_1765131931306.jpg' }
            ].map((p, i) => (
              <div key={i} className="group text-center">
                <div className="relative aspect-square mb-4 overflow-hidden bg-stone-800 rounded-3xl shadow-lg group-hover:shadow-2xl transition-all duration-300 border border-stone-700/50 glow-card">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover mix-blend-normal group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                  <button className="absolute bottom-4 left-1/2 transform -translate-x-1/2 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 bg-rose-600 text-white px-6 py-2 text-xs font-bold uppercase tracking-widest whitespace-nowrap rounded-full hover:bg-rose-500">
                    Quick Add
                  </button>
                </div>
                <h3 className="font-serif text-lg text-white">{p.name}</h3>
                <div className="flex items-center justify-center gap-2">
                  <p className="text-rose-400 text-lg font-bold">{p.price}</p>
                  <p className="text-stone-500 text-sm line-through">{p.oldPrice}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/products" className="inline-block border-b border-white pb-1 text-sm font-bold uppercase tracking-widest text-white hover:text-rose-400 hover:border-rose-400 transition-colors">
              Shop All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Artist Spotlight (Updated: Soft, Round, 4 Columns) */}
      <section className="py-28 bg-gradient-to-b from-stone-950 to-stone-900 text-center relative overflow-hidden">
        {/* Decorative Soft Blurs */}
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-rose-900/20 rounded-full blur-3xl -translate-y-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-stone-800/30 rounded-full blur-3xl translate-y-1/4 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-5xl font-serif font-bold text-white mb-16 tracking-tight">Meet The Artists</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { name: 'Mina Park', loc: 'Seoul', style: 'Glass & Aura', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80' },
              { name: 'Leo V.', loc: 'New York', style: 'Editorial & Chrome', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80' },
              { name: 'Sophie J.', loc: 'London', style: 'Miniature Art', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80' },
              { name: 'Aria R.', loc: 'Paris', style: 'Abstract & Noir', img: 'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=300&q=80' }
            ].map((artist, i) => (
              <div key={i} className="group flex flex-col items-center">
                <div className="relative w-56 h-56 mb-8 p-1">
                  {/* Rotating Ring on Hover */}
                  <div className="absolute inset-0 rounded-full border border-dashed border-stone-600 scale-100 group-hover:scale-110 group-hover:rotate-180 transition-transform duration-1000"></div>

                  <div className="w-full h-full rounded-full overflow-hidden border-4 border-stone-800 shadow-xl relative z-10 group-hover:shadow-rose-500/20 group-hover:shadow-2xl transition-shadow duration-300">
                    <img src={artist.img} alt={artist.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                </div>

                <h3 className="text-2xl font-serif font-bold text-white mb-1">{artist.name}</h3>
                <div className="flex flex-col items-center">
                  <span className="text-xs font-bold uppercase tracking-widest text-rose-400 mb-2 bg-rose-950/50 px-3 py-1 rounded-full">{artist.loc}</span>
                  <p className="text-stone-500 italic text-sm">Known for: {artist.style}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <Link to="/community" className="inline-block px-10 py-3 bg-stone-800 border border-stone-700 text-white font-bold uppercase tracking-widest text-xs rounded-full hover:bg-rose-600 hover:border-rose-600 transition-all shadow-lg hover:shadow-rose-600/20">
              View All Portfolios
            </Link>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-24 bg-rose-950 text-rose-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Show Your Nails 💅</h2>
          <p className="text-rose-200/80 text-lg mb-10 font-light">
            Join thousands of artists sharing their creativity. Upload your look for a chance to be featured on our homepage.
          </p>
          <div className="flex justify-center space-x-6">
            <Link to="/community" className="bg-white text-rose-900 px-8 py-4 font-bold uppercase tracking-widest text-xs rounded-full hover:bg-rose-50 transition-colors shadow-lg flex items-center hover:scale-105 transform duration-200">
              <Upload className="mr-2 w-4 h-4" /> Upload Design
            </Link>
            <Link to="/community" className="bg-transparent border border-white/30 text-white px-8 py-4 font-bold uppercase tracking-widest text-xs rounded-full hover:bg-white/10 transition-colors backdrop-blur-sm">
              Browse Feed
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-stone-900 border-t border-stone-800">
        <div className="max-w-xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif font-bold text-white mb-2">Join the Nail Lovers Club</h2>
          <p className="text-stone-400 mb-8">Weekly tutorials, trends, and exclusive color palettes — straight to your inbox.</p>
          <form className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-grow bg-stone-800 border border-stone-700 px-6 py-3 text-sm rounded-full focus:outline-none focus:border-rose-500 transition-colors shadow-sm text-white placeholder-stone-500"
            />
            <button className="bg-rose-600 text-white px-8 py-3 font-bold uppercase tracking-widest text-xs rounded-full hover:bg-rose-500 transition-colors shadow-lg hover:shadow-xl">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

// Simple Clock Icon Component for internal use
const ClockIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

export default Home;