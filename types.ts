export interface NailDesign {
  id: string;
  title: string;
  artist: string;
  category: 'Minimal' | 'Glam' | '3D Art' | 'French' | 'Bridal' | 'Seasonal';
  imageUrl: string;
  likes: number;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  imageUrl: string;
  tags: string[];
}

export interface Tutorial {
  id: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  imageUrl: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  imageUrl: string;
  isNew: boolean;
}
