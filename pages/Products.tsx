import React, { useState } from 'react';
import { ShoppingBag, Star, Heart, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  oldPrice: number;
  imageUrl: string;
  isNew: boolean;
}

const products: Product[] = [
  // Luxury Collection
  { id: '1', name: 'Versace Black Gold Decals', brand: 'Luxury Collection', price: 6.99, oldPrice: 12.99, imageUrl: '/images/uploaded_image_0_1765137918311.jpg', isNew: true },
  { id: '2', name: 'Nude Gold Abstract Set', brand: 'Luxury Collection', price: 5.49, oldPrice: 9.99, imageUrl: '/images/uploaded_image_1_1765137918311.jpg', isNew: true },
  { id: '3', name: 'Gold Leaf Botanical Pack', brand: 'Luxury Collection', price: 7.99, oldPrice: 14.99, imageUrl: '/images/uploaded_image_2_1765137918311.jpg', isNew: true },
  { id: '4', name: 'Marble Gold Fusion', brand: 'Luxury Collection', price: 5.99, oldPrice: 10.99, imageUrl: '/images/uploaded_image_0_1765138096595.jpg', isNew: false },
  { id: '5', name: 'Cat Art Gold Decals', brand: 'Luxury Collection', price: 6.49, oldPrice: 11.99, imageUrl: '/images/uploaded_image_1_1765138096595.jpg', isNew: true },
  { id: '6', name: 'Blue Marble Lotus', brand: 'Luxury Collection', price: 5.99, oldPrice: 10.99, imageUrl: '/images/uploaded_image_2_1765138096595.jpg', isNew: false },

  // Celestial Collection
  { id: '7', name: 'Dragon Amethyst 3D', brand: 'Celestial Collection', price: 8.99, oldPrice: 15.99, imageUrl: '/images/uploaded_image_4_1765136695967.jpg', isNew: true },
  { id: '8', name: 'Egyptian Hieroglyphs', brand: 'Celestial Collection', price: 6.49, oldPrice: 11.99, imageUrl: '/images/uploaded_image_1_1765136695967.jpg', isNew: false },
  { id: '9', name: 'Angel Wings Gold', brand: 'Celestial Collection', price: 5.49, oldPrice: 9.99, imageUrl: '/images/uploaded_image_0_1765136898437.jpg', isNew: true },
  { id: '10', name: 'Evil Eye Celestial', brand: 'Celestial Collection', price: 5.99, oldPrice: 10.99, imageUrl: '/images/uploaded_image_3_1765136898437.jpg', isNew: false },

  // Romantic Collection
  { id: '11', name: 'Pink Bow Pearl 5D', brand: 'Romantic Collection', price: 4.99, oldPrice: 8.99, imageUrl: '/images/uploaded_image_2_1765137556894.jpg', isNew: true },
  { id: '12', name: 'White Heart Swirls', brand: 'Romantic Collection', price: 4.49, oldPrice: 7.99, imageUrl: '/images/uploaded_image_1_1765137556894.jpg', isNew: false },

  // Floral Collection
  { id: '13', name: 'Green Daisy Garden', brand: 'Floral Collection', price: 3.99, oldPrice: 6.99, imageUrl: '/images/uploaded_image_0_1765133212142.jpg', isNew: false },
  { id: '14', name: 'Pink Daisy Dreams', brand: 'Floral Collection', price: 3.99, oldPrice: 6.99, imageUrl: '/images/uploaded_image_3_1765133212142.jpg', isNew: false },
  { id: '15', name: 'Wildflower Garden', brand: 'Floral Collection', price: 4.49, oldPrice: 7.99, imageUrl: '/images/uploaded_image_3_1765134792716.jpg', isNew: true },
];

const Products: React.FC = () => {
  const { addToCart } = useCart();
  const [addedItems, setAddedItems] = useState<string[]>([]);
  const [activeFilter, setActiveFilter] = useState('All');

  const handleProductClick = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      imageUrl: product.imageUrl
    });

    // Show added feedback
    setAddedItems(prev => [...prev, product.id]);
    setTimeout(() => {
      setAddedItems(prev => prev.filter(id => id !== product.id));
    }, 1500);
  };

  const filteredProducts = activeFilter === 'All'
    ? products
    : products.filter(p => p.brand.includes(activeFilter));

  return (
    <div className="pt-24 pb-12 min-h-screen bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">The Shop</h1>
          <p className="text-stone-400 max-w-xl mx-auto">Premium nail art decals at unbeatable prices. <span className="text-amber-400 font-medium">Click any product to add to cart!</span></p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {['All', 'Luxury', 'Celestial', 'Romantic', 'Floral'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${activeFilter === filter
                  ? 'bg-amber-500 text-stone-900'
                  : 'bg-stone-800/80 text-stone-300 hover:bg-stone-700'
                }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group cursor-pointer"
              onClick={() => handleProductClick(product)}
            >
              <div className={`relative aspect-[3/4] overflow-hidden bg-stone-900 rounded-2xl mb-3 border transition-all duration-300 ${addedItems.includes(product.id)
                  ? 'border-green-500 ring-2 ring-green-500/50'
                  : 'border-stone-800 hover:border-amber-500/50 glow-card'
                }`}>
                {product.isNew && (
                  <span className="absolute top-3 left-3 bg-amber-500 text-stone-900 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 z-10 rounded-full">
                    New
                  </span>
                )}

                {/* Added to Cart Overlay */}
                {addedItems.includes(product.id) && (
                  <div className="absolute inset-0 bg-green-500/20 backdrop-blur-sm z-20 flex items-center justify-center">
                    <div className="bg-green-500 text-white rounded-full p-3 animate-bounce">
                      <Check size={32} />
                    </div>
                  </div>
                )}

                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Hover Overlay - Click to Add */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center pb-6">
                  <div className="bg-amber-500 text-stone-900 px-6 py-3 rounded-full font-bold uppercase tracking-wide flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    <ShoppingBag size={18} />
                    Click to Add
                  </div>
                </div>
              </div>

              <div className="text-center px-1">
                <h3 className="text-[10px] font-bold text-amber-500/80 uppercase tracking-widest mb-0.5">{product.brand}</h3>
                <h2 className="text-sm font-medium text-white mb-1.5 group-hover:text-amber-400 transition-colors truncate">{product.name}</h2>
                <div className="flex justify-center items-center space-x-1 mb-1.5">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={10} fill="currentColor" />
                    ))}
                  </div>
                  <span className="text-[10px] text-stone-500">(24)</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-amber-400 font-bold">${product.price}</span>
                  <span className="text-stone-500 text-xs line-through">${product.oldPrice}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-stone-800 text-white font-semibold rounded-full hover:bg-stone-700 transition-all border border-stone-700">
            Load More Products
          </button>
        </div>
      </div>
    </div>
  );
};

export default Products;