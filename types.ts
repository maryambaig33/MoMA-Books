export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  category: string;
  coverUrl: string;
  description: string;
  isNew?: boolean;
  isBestSeller?: boolean;
}

export enum Category {
  ALL = 'All Books',
  ART = 'Art',
  DESIGN = 'Design',
  PHOTOGRAPHY = 'Photography',
  ARCHITECTURE = 'Architecture',
  KIDS = 'For Kids',
  FASHION = 'Fashion'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface FilterState {
  category: Category;
  searchQuery: string;
  sortOrder: 'featured' | 'price-asc' | 'price-desc';
}