import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import BookCard from './components/BookCard';
import CuratorChat from './components/CuratorChat';
import FilterBar from './components/FilterBar';
import { BOOKS } from './constants';
import { Book, Category, FilterState } from './types';
import { ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  const [filter, setFilter] = useState<FilterState>({
    category: Category.ALL,
    searchQuery: '',
    sortOrder: 'featured'
  });
  
  const [isCuratorOpen, setIsCuratorOpen] = useState(false);
  const [cart, setCart] = useState<Book[]>([]);

  // Derived state for filtered books
  const filteredBooks = useMemo(() => {
    let result = [...BOOKS];

    // 1. Filter by Category
    if (filter.category !== Category.ALL) {
      result = result.filter(b => b.category === filter.category);
    }

    // 2. Filter by Search
    if (filter.searchQuery) {
      const q = filter.searchQuery.toLowerCase();
      result = result.filter(b => 
        b.title.toLowerCase().includes(q) || 
        b.author.toLowerCase().includes(q)
      );
    }

    // 3. Sort
    if (filter.sortOrder === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (filter.sortOrder === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }
    // Featured assumes default order is featured

    return result;
  }, [filter]);

  const handleAddToCart = (book: Book) => {
    setCart(prev => [...prev, book]);
    // Could add toast notification here
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header 
        onSearch={(q) => setFilter(prev => ({ ...prev, searchQuery: q }))}
        onCategoryChange={(c) => setFilter(prev => ({ ...prev, category: c }))}
        onOpenCurator={() => setIsCuratorOpen(true)}
        cartCount={cart.length}
      />

      <main className="flex-grow">
        
        {/* Hero Section (Only show on Home/All) */}
        {filter.category === Category.ALL && !filter.searchQuery && (
            <div className="w-full bg-[#f1f1f1] px-4 md:px-12 py-16 md:py-24 mb-12 flex flex-col md:flex-row items-center justify-between gap-12">
                <div className="max-w-2xl">
                    <span className="text-xs font-bold uppercase tracking-widest text-moma-red mb-4 block">New Exhibition Catalog</span>
                    <h2 className="text-5xl md:text-7xl font-serif mb-6 leading-[0.9]">Ed Ruscha / Now Then</h2>
                    <p className="text-lg text-gray-600 mb-8 max-w-md leading-relaxed">
                        The most comprehensive presentation of the artist's work to date, capturing his sixty-year career of exploring the ordinary.
                    </p>
                    <button className="bg-black text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-moma-red transition-colors flex items-center gap-2">
                        Shop the collection <ArrowRight size={16} />
                    </button>
                </div>
                <div className="w-full md:w-1/3 aspect-[3/4] bg-white shadow-2xl p-4 rotate-3 transform transition-transform hover:rotate-0 duration-500">
                     <img src="https://picsum.photos/seed/ruscha/600/800" className="w-full h-full object-cover" alt="Hero Book" />
                </div>
            </div>
        )}

        <div className="max-w-[1600px] mx-auto px-4 md:px-12 pb-24">
            
            <FilterBar 
                currentCategory={filter.category} 
                totalResults={filteredBooks.length}
                onSortChange={(sort) => setFilter(prev => ({ ...prev, sortOrder: sort }))}
            />

            {filteredBooks.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
                    {filteredBooks.map(book => (
                        <BookCard 
                            key={book.id} 
                            book={book} 
                            onAddToCart={handleAddToCart}
                        />
                    ))}
                </div>
            ) : (
                <div className="py-24 text-center">
                    <p className="text-xl text-gray-400 font-serif italic">No books found matching your criteria.</p>
                    <button 
                        onClick={() => setFilter({ category: Category.ALL, searchQuery: '', sortOrder: 'featured' })}
                        className="mt-4 text-sm underline hover:text-moma-red"
                    >
                        Clear filters
                    </button>
                </div>
            )}
        </div>
      </main>

      <CuratorChat 
        isOpen={isCuratorOpen} 
        onClose={() => setIsCuratorOpen(false)} 
      />

      <footer className="bg-black text-white py-12 border-t border-gray-800">
          <div className="max-w-[1600px] mx-auto px-4 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 text-sm">
             <div>
                 <h4 className="font-bold uppercase tracking-widest mb-6">MoMA Design Store</h4>
                 <p className="text-gray-400 leading-relaxed">
                     Every purchase supports the Museum of Modern Art's groundbreaking exhibitions and educational programs.
                 </p>
             </div>
             <div>
                 <h4 className="font-bold uppercase tracking-widest mb-6">Customer Care</h4>
                 <ul className="space-y-3 text-gray-400">
                     <li className="hover:text-white cursor-pointer">Contact Us</li>
                     <li className="hover:text-white cursor-pointer">Shipping Information</li>
                     <li className="hover:text-white cursor-pointer">Returns Policy</li>
                 </ul>
             </div>
              <div>
                 <h4 className="font-bold uppercase tracking-widest mb-6">About</h4>
                 <ul className="space-y-3 text-gray-400">
                     <li className="hover:text-white cursor-pointer">About the Store</li>
                     <li className="hover:text-white cursor-pointer">Museum Membership</li>
                     <li className="hover:text-white cursor-pointer">Careers</li>
                 </ul>
             </div>
             <div>
                 <h4 className="font-bold uppercase tracking-widest mb-6">Stay in the know</h4>
                 <div className="flex border-b border-gray-600 pb-2">
                     <input type="email" placeholder="Enter your email" className="bg-transparent w-full outline-none placeholder:text-gray-600" />
                     <button className="uppercase font-bold text-xs hover:text-gray-300">Join</button>
                 </div>
             </div>
          </div>
      </footer>
    </div>
  );
};

export default App;