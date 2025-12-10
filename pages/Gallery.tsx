import React, { useState } from 'react';
import { Heart, Maximize2, Search, ShoppingBag, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

// Price mapping for gallery items
const getPriceForCategory = (category: string): number => {
  const prices: Record<string, number> = {
    'Luxury': 6.99,
    'Celestial': 5.99,
    'Elegant': 4.99,
    'Romantic': 4.49,
    'Floral': 3.99
  };
  return prices[category] || 4.99;
};

// Complete nail art gallery - each image used only once
const nailArtImages = [
  // NEW Luxury Collection #2 (5 new)
  { id: 1, title: 'Marble Gold Fusion', category: 'Luxury', img: '/images/uploaded_image_0_1765138096595.jpg', artist: '@marble.luxe', likes: 5987, height: 'h-96' },
  { id: 2, title: 'Black & White Cat Art', category: 'Luxury', img: '/images/uploaded_image_1_1765138096595.jpg', artist: '@cat.nails', likes: 6432, height: 'h-80' },
  { id: 3, title: 'Blue Marble Lotus', category: 'Luxury', img: '/images/uploaded_image_2_1765138096595.jpg', artist: '@lotus.art', likes: 5678, height: 'h-96' },
  { id: 4, title: 'Bohemian Gold Mandala', category: 'Luxury', img: '/images/uploaded_image_3_1765138096595.jpg', artist: '@boho.nails', likes: 5345, height: 'h-72' },
  { id: 5, title: 'White Gold Cosmos', category: 'Luxury', img: '/images/uploaded_image_4_1765138096595.jpg', artist: '@pearl.cosmos', likes: 5876, height: 'h-80' },

  // Previous Luxury Collection #1
  { id: 6, title: 'Versace Black Gold', category: 'Luxury', img: '/images/uploaded_image_0_1765137918311.jpg', artist: '@versace.nails', likes: 6234, height: 'h-96' },
  { id: 7, title: 'Nude Gold Abstract', category: 'Luxury', img: '/images/uploaded_image_1_1765137918311.jpg', artist: '@abstract.luxe', likes: 5678, height: 'h-72' },
  { id: 8, title: 'Gold Leaf Botanical', category: 'Luxury', img: '/images/uploaded_image_2_1765137918311.jpg', artist: '@gold.leaf.art', likes: 5987, height: 'h-80' },
  { id: 9, title: 'Glitter Bow Bronze', category: 'Luxury', img: '/images/uploaded_image_3_1765137918311.jpg', artist: '@nile.nails', likes: 5456, height: 'h-96' },
  { id: 10, title: 'Rose Gold Foil', category: 'Luxury', img: '/images/uploaded_image_4_1765137918311.jpg', artist: '@foil.luxe', likes: 5123, height: 'h-72' },

  // Romantic Collection
  { id: 11, title: 'Black Bow Ribbon', category: 'Romantic', img: '/images/uploaded_image_0_1765137556894.jpg', artist: '@bow.nails', likes: 4832, height: 'h-80' },
  { id: 12, title: 'White Heart Swirls', category: 'Romantic', img: '/images/uploaded_image_1_1765137556894.jpg', artist: '@heart.glitter', likes: 4567, height: 'h-96' },
  { id: 13, title: 'Pink Bow Pearl 5D', category: 'Romantic', img: '/images/uploaded_image_2_1765137556894.jpg', artist: '@pearl.bow', likes: 5123, height: 'h-72' },
  { id: 14, title: 'Lucky Rainbow Hearts', category: 'Romantic', img: '/images/uploaded_image_3_1765137556894.jpg', artist: '@lucky.nails', likes: 4234, height: 'h-80' },
  { id: 15, title: '6D Love Flowers', category: 'Romantic', img: '/images/uploaded_image_4_1765137556894.jpg', artist: '@love.flowers', likes: 5456, height: 'h-96' },

  // Celestial Collection #3
  { id: 16, title: 'Angel Wings Gold', category: 'Celestial', img: '/images/uploaded_image_0_1765136898437.jpg', artist: '@angel.nails', likes: 5832, height: 'h-72' },
  { id: 17, title: 'Sun Moon White', category: 'Celestial', img: '/images/uploaded_image_1_1765136898437.jpg', artist: '@sun.moon.art', likes: 5456, height: 'h-80' },
  { id: 18, title: 'Aurora Stiletto', category: 'Celestial', img: '/images/uploaded_image_2_1765136898437.jpg', artist: '@aurora.nails', likes: 5123, height: 'h-96' },
  { id: 19, title: 'Evil Eye Celestial', category: 'Celestial', img: '/images/uploaded_image_3_1765136898437.jpg', artist: '@evil.eye.art', likes: 5987, height: 'h-72' },

  // Celestial Collection #2
  { id: 20, title: 'Dark Gold Cosmos', category: 'Celestial', img: '/images/uploaded_image_0_1765136695967.jpg', artist: '@cosmos.luxe', likes: 5621, height: 'h-80' },
  { id: 21, title: 'Egyptian Hieroglyphs', category: 'Celestial', img: '/images/uploaded_image_1_1765136695967.jpg', artist: '@pharaoh.nails', likes: 5234, height: 'h-96' },
  { id: 22, title: 'Gold Ankh Goddess', category: 'Celestial', img: '/images/uploaded_image_2_1765136695967.jpg', artist: '@cleopatra.art', likes: 4987, height: 'h-72' },
  { id: 23, title: 'Rose Gold Galaxy', category: 'Celestial', img: '/images/uploaded_image_3_1765136695967.jpg', artist: '@galaxy.dream', likes: 4756, height: 'h-80' },
  { id: 24, title: 'Dragon Amethyst', category: 'Celestial', img: '/images/uploaded_image_4_1765136695967.jpg', artist: '@dragon.queen', likes: 6102, height: 'h-96' },

  // Celestial Collection #1
  { id: 25, title: 'Golden Sun & Moon', category: 'Celestial', img: '/images/uploaded_image_0_1765136154474.jpg', artist: '@celestial.art', likes: 5421, height: 'h-72' },
  { id: 26, title: 'Black Gold Glitter', category: 'Celestial', img: '/images/uploaded_image_1_1765136154474.jpg', artist: '@glitter.queen', likes: 4832, height: 'h-80' },
  { id: 27, title: 'Silver Galaxy Stars', category: 'Celestial', img: '/images/uploaded_image_2_1765136154474.jpg', artist: '@galaxy.nails', likes: 4156, height: 'h-96' },
  { id: 28, title: 'Cosmic Gold Swirls', category: 'Celestial', img: '/images/uploaded_image_3_1765136154474.jpg', artist: '@cosmic.luxe', likes: 4789, height: 'h-72' },
  { id: 29, title: 'Egyptian Goddess', category: 'Celestial', img: '/images/uploaded_image_4_1765136154474.jpg', artist: '@newbella.nails', likes: 5102, height: 'h-80' },

  // Elegant Butterfly Collection
  { id: 30, title: 'Black & White Abstract', category: 'Elegant', img: '/images/uploaded_image_0_1765135623491.jpg', artist: '@abstract.nails', likes: 5124, height: 'h-96' },
  { id: 31, title: 'White Butterfly Sketch', category: 'Elegant', img: '/images/uploaded_image_1_1765135623491.jpg', artist: '@sketch.art', likes: 4321, height: 'h-72' },
  { id: 32, title: 'Pink Dream Butterfly', category: 'Elegant', img: '/images/uploaded_image_2_1765135623491.jpg', artist: '@pink.dream', likes: 3987, height: 'h-80' },
  { id: 33, title: 'Holographic Butterfly', category: 'Elegant', img: '/images/uploaded_image_3_1765135623491.jpg', artist: '@holo.queen', likes: 4567, height: 'h-96' },

  // Previous Elegant Collection
  { id: 34, title: 'Crystal Butterfly', category: 'Elegant', img: '/images/uploaded_image_0_1765135254311.jpg', artist: '@merle.tomoni', likes: 4521, height: 'h-72' },
  { id: 35, title: 'Star & Moon Metallic', category: 'Elegant', img: '/images/uploaded_image_1_1765135254311.jpg', artist: '@star.nails', likes: 3847, height: 'h-80' },
  { id: 36, title: 'Roll With It Floral', category: 'Elegant', img: '/images/uploaded_image_2_1765135254311.jpg', artist: '@firefly.art', likes: 3256, height: 'h-96' },
  { id: 37, title: 'White Lace Bridal', category: 'Elegant', img: '/images/uploaded_image_3_1765135254311.jpg', artist: '@bridal.luxe', likes: 2987, height: 'h-72' },
  { id: 38, title: 'Monarch Butterfly', category: 'Elegant', img: '/images/uploaded_image_4_1765135254311.jpg', artist: '@hannys.manis', likes: 4102, height: 'h-80' },

  // Floral Collection
  { id: 39, title: 'Blue Butterfly Petals', category: 'Floral', img: '/images/uploaded_image_0_1765134792716.jpg', artist: '@blue.nails', likes: 2847, height: 'h-96' },
  { id: 40, title: '5D Botanical Vines', category: 'Floral', img: '/images/uploaded_image_1_1765134792716.jpg', artist: '@vine.art', likes: 1956, height: 'h-72' },
  { id: 41, title: 'Rose Gold Elegance', category: 'Floral', img: '/images/uploaded_image_2_1765134792716.jpg', artist: '@rose.luxe', likes: 3421, height: 'h-80' },
  { id: 42, title: 'Wildflower Garden', category: 'Floral', img: '/images/uploaded_image_3_1765134792716.jpg', artist: '@wildflower.art', likes: 4102, height: 'h-96' },
  { id: 43, title: 'Crystal Blossom', category: 'Floral', img: '/images/uploaded_image_4_1765134792716.jpg', artist: '@crystal.bloom', likes: 2156, height: 'h-72' },

  // Daisy Collection
  { id: 44, title: 'Green Daisy Garden', category: 'Floral', img: '/images/uploaded_image_0_1765133212142.jpg', artist: '@daisy.nails', likes: 1823, height: 'h-80' },
  { id: 45, title: 'Nude Daisy Tips', category: 'Floral', img: '/images/uploaded_image_1_1765133212142.jpg', artist: '@french.floral', likes: 2934, height: 'h-96' },
  { id: 46, title: 'Mint Daisy Fresh', category: 'Floral', img: '/images/uploaded_image_2_1765133212142.jpg', artist: '@mint.beauty', likes: 3567, height: 'h-72' },
  { id: 47, title: 'Pink Daisy Dreams', category: 'Floral', img: '/images/uploaded_image_3_1765133212142.jpg', artist: '@curls.cuticles', likes: 1654, height: 'h-80' },
  { id: 48, title: 'Yellow Daisy Sunshine', category: 'Floral', img: '/images/uploaded_image_4_1765133212142.jpg', artist: '@daisy.queen', likes: 2987, height: 'h-96' },

  // Original Collection
  { id: 49, title: 'Red Floral Decals', category: 'Luxury', img: '/images/uploaded_image_0_1765131931306.jpg', artist: '@starky.beauty', likes: 1432, height: 'h-72' },
  { id: 50, title: 'Magnolia Pearl Art', category: 'Romantic', img: '/images/uploaded_image_1_1765131931306.jpg', artist: '@pearl.nails', likes: 4521, height: 'h-80' },
  { id: 51, title: 'Gold Snake & Moon', category: 'Celestial', img: '/images/uploaded_image_2_1765131931306.jpg', artist: '@cosmic.nails', likes: 3245, height: 'h-96' },
  { id: 52, title: 'Rose Bouquet', category: 'Romantic', img: '/images/uploaded_image_3_1765131931306.jpg', artist: '@ink.rose', likes: 2876, height: 'h-72' },
  { id: 53, title: 'Gold Floral Matte', category: 'Luxury', img: '/images/uploaded_image_4_1765131931306.jpg', artist: '@gold.touch', likes: 3654, height: 'h-80' },
];

const Gallery: React.FC = () => {
  const { addToCart } = useCart();
  const [filter, setFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [likedPins, setLikedPins] = useState<number[]>([]);
  const [addedItems, setAddedItems] = useState<number[]>([]);

  const filters = ['All', 'Floral', 'Elegant', 'Celestial', 'Romantic', 'Luxury'];

  const filteredDesigns = nailArtImages.filter(design => {
    const matchesFilter = filter === 'All' || design.category === filter;
    const matchesSearch = design.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      design.artist.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && (searchQuery === '' || matchesSearch);
  });

  const toggleLike = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedPins(prev => prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]);
  };

  const handleAddToCart = (design: typeof nailArtImages[0]) => {
    const price = getPriceForCategory(design.category);
    addToCart({
      id: `gallery-${design.id}`,
      name: design.title,
      brand: `${design.category} Collection`,
      price: price,
      imageUrl: design.img
    });

    // Show added feedback
    setAddedItems(prev => [...prev, design.id]);
    setTimeout(() => {
      setAddedItems(prev => prev.filter(id => id !== design.id));
    }, 1500);
  };

  return (
    <div className="pt-24 pb-12 min-h-screen bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-8 animate-fade-in-up">
          <h1 className="text-5xl font-bold text-white mb-4">Nail Art Decals</h1>
          <p className="text-stone-400 max-w-2xl mx-auto mb-2">Discover premium nail art decals from our exclusive collection</p>
          <p className="text-amber-400 font-medium text-sm">✨ Click any design to add to cart instantly!</p>

          <div className="max-w-xl mx-auto relative mb-8 mt-6">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-stone-500 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for nail art decals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-stone-900 border border-stone-700 rounded-full py-4 pl-12 pr-6 text-white placeholder-stone-500 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all"
            />
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10 sticky top-20 z-40 bg-stone-950/90 backdrop-blur-md py-4 -mx-4 px-4">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${filter === f
                ? 'bg-amber-500 text-stone-900 shadow-lg shadow-amber-500/20 transform scale-105'
                : 'bg-stone-800/80 text-stone-300 hover:bg-stone-700 hover:text-white'
                }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="columns-2 sm:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
          {filteredDesigns.map((design) => (
            <div
              key={design.id}
              onClick={() => handleAddToCart(design)}
              className={`break-inside-avoid relative group rounded-2xl overflow-hidden bg-stone-900 cursor-pointer transform transition-all duration-300 hover:scale-[1.02] ${addedItems.includes(design.id)
                  ? 'ring-2 ring-green-500 shadow-lg shadow-green-500/20'
                  : 'hover:shadow-2xl hover:shadow-amber-500/10'
                }`}
            >
              <div className={`relative ${design.height} overflow-hidden`}>
                <img src={design.img} alt={design.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />

                {/* Added to Cart Overlay */}
                {addedItems.includes(design.id) && (
                  <div className="absolute inset-0 bg-green-500/30 backdrop-blur-sm z-20 flex items-center justify-center">
                    <div className="bg-green-500 text-white rounded-full p-4 animate-bounce">
                      <Check size={32} />
                    </div>
                  </div>
                )}

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="absolute top-3 left-3 right-3 flex justify-between items-start opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-y-2 group-hover:translate-y-0">
                    <span className="bg-stone-900/80 backdrop-blur-md text-white text-xs font-medium px-3 py-1.5 rounded-full">{design.category}</span>
                    <span className="bg-amber-500 text-stone-900 text-xs font-bold px-3 py-1.5 rounded-full">
                      ${getPriceForCategory(design.category)}
                    </span>
                  </div>

                  {/* Click to Buy */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="bg-amber-500 text-stone-900 px-6 py-3 rounded-full font-bold uppercase tracking-wide flex items-center gap-2 shadow-lg">
                      <ShoppingBag size={18} />
                      Click to Buy
                    </div>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <button
                      onClick={(e) => toggleLike(design.id, e)}
                      className={`p-2.5 rounded-full backdrop-blur-md transition-all ${likedPins.includes(design.id) ? 'bg-rose-500 text-white' : 'bg-white/20 text-white hover:bg-white/30'}`}
                    >
                      <Heart size={18} fill={likedPins.includes(design.id) ? 'currentColor' : 'none'} />
                    </button>
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="p-2.5 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-all"
                    >
                      <Maximize2 size={18} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-3">
                <h3 className="text-white font-medium text-sm mb-1 truncate">{design.title}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-amber-400 font-bold text-sm">${getPriceForCategory(design.category)}</span>
                  <div className="flex items-center gap-1 text-stone-500">
                    <Heart size={12} />
                    <span className="text-xs">{design.likes.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-stone-800 text-white font-semibold rounded-full hover:bg-stone-700 transition-all border border-stone-700 hover:border-stone-600">
            Load More Designs
          </button>
        </div>
      </div>
    </div>
  );
};

export default Gallery;