import React from 'react';
import { BlogPost } from '../types';

const posts: BlogPost[] = [
  {
    id: '1',
    title: 'The Return of the 90s: Grunge Nails',
    excerpt: 'Deep plums, chipped effects, and matte finishes are making a massive comeback this fall.',
    author: 'Mia Chen',
    date: 'Oct 12, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1595854341656-e41f02d579c3?auto=format&fit=crop&w=800&q=80',
    tags: ['Trends', 'Editorial']
  },
  {
    id: '2',
    title: 'Why "Glass Skin" Nails are Taking Over Korea',
    excerpt: 'The K-Beauty trend that focuses on extreme high-shine and translucency.',
    author: 'Soo-Jin Park',
    date: 'Oct 10, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1632733711679-5298847015d6?auto=format&fit=crop&w=800&q=80',
    tags: ['Trends', 'Global']
  },
  {
    id: '3',
    title: '5 Tools Every At-Home Artist Needs',
    excerpt: 'Stop wasting money on kits. Here are the 5 essentials for professional results.',
    author: 'Elena Vance',
    date: 'Oct 08, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1612028726880-602951433224?auto=format&fit=crop&w=800&q=80',
    tags: ['Education', 'Product Review']
  },
  {
    id: '4',
    title: 'Color Theory for Nail Techs',
    excerpt: 'Understanding undertones can change your client retention rate.',
    author: 'James Doi',
    date: 'Oct 05, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1596492790998-1025a72df29d?auto=format&fit=crop&w=800&q=80',
    tags: ['Education', 'Pro Tips']
  }
];

const Blog: React.FC = () => {
  return (
    <div className="pt-24 pb-12 min-h-screen bg-stone-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20 border-b border-stone-800 pb-10">
          <span className="text-rose-400 font-bold tracking-widest uppercase text-sm mb-2 block">The Magazine</span>
          <h1 className="text-6xl font-serif text-white mb-6">NAIL EDIT</h1>
          <p className="text-stone-400">Industry news, trend forecasting, and expert opinions.</p>
        </div>

        <div className="space-y-16">
          {posts.map((post, index) => (
            <article key={post.id} className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-12 items-center group cursor-pointer`}>
              <div className="w-full md:w-1/2 overflow-hidden rounded-xl shadow-lg ring-1 ring-white/10">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="w-full md:w-1/2">
                <div className="flex space-x-2 mb-4">
                  {post.tags.map(tag => (
                    <span key={tag} className="text-xs font-bold uppercase tracking-widest text-rose-400">{tag}</span>
                  ))}
                </div>
                <h2 className="text-3xl font-serif font-bold text-white mb-4 group-hover:text-rose-400 transition-colors">
                  {post.title}
                </h2>
                <p className="text-stone-400 leading-relaxed mb-6">
                  {post.excerpt}
                </p>
                <div className="flex items-center text-xs text-stone-500 uppercase tracking-wide">
                  <span>By {post.author}</span>
                  <span className="mx-2">•</span>
                  <span>{post.date}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;