import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X, Sparkles } from 'lucide-react';
import { Category } from '../types';

interface HeaderProps {
  onSearch: (query: string) => void;
  onCategoryChange: (cat: Category) => void;
  onOpenCurator: () => void;
  cartCount: number;
}

const Header: React.FC<HeaderProps> = ({ onSearch, onCategoryChange, onOpenCurator, cartCount }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
      <div className="max-w-[1600px] mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        
        {/* Left: Mobile Menu & Logo */}
        <div className="flex items-center gap-4">
          <button 
            className="md:hidden p-2 hover:bg-gray-100 rounded-full"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <div className="flex flex-col cursor-pointer group" onClick={() => window.scrollTo(0,0)}>
            <span className="text-xl font-bold tracking-tight group-hover:text-moma-red transition-colors">MoMA</span>
            <span className="text-xs uppercase tracking-[0.2em] text-gray-500 group-hover:text-moma-red transition-colors">Design Store</span>
          </div>
        </div>

        {/* Center: Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {Object.values(Category).slice(0, 5).map((cat) => (
            <button 
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className="relative py-2 text-gray-600 hover:text-black transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-black after:transition-all hover:after:w-full"
            >
              {cat === Category.ALL ? 'Shop All' : cat}
            </button>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          
          {/* AI Curator Button */}
          <button 
            onClick={onOpenCurator}
            className="hidden md:flex items-center gap-2 px-4 py-2 bg-black text-white text-xs font-bold uppercase tracking-wider hover:bg-moma-red transition-colors mr-2"
          >
            <Sparkles size={14} />
            Ask Curator
          </button>

          <button 
            className="p-3 hover:bg-gray-100 rounded-full transition-colors relative"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
            <Search size={20} strokeWidth={1.5} />
          </button>
          
          <button className="p-3 hover:bg-gray-100 rounded-full transition-colors relative">
            <ShoppingBag size={20} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-moma-red rounded-full"></span>
            )}
          </button>
        </div>
      </div>

      {/* Search Bar Slide-down */}
      <div className={`overflow-hidden transition-all duration-300 ease-in-out border-b border-gray-100 bg-white ${isSearchOpen ? 'h-16 opacity-100' : 'h-0 opacity-0'}`}>
        <div className="max-w-[1600px] mx-auto px-8 h-full flex items-center">
            <Search size={18} className="text-gray-400 mr-4" />
            <input 
                type="text" 
                placeholder="Search for books, authors, or artists..." 
                className="w-full h-full outline-none text-lg font-light placeholder:text-gray-300"
                onChange={(e) => onSearch(e.target.value)}
            />
            <button onClick={() => setIsSearchOpen(false)} className="text-xs uppercase font-bold text-gray-400 hover:text-black">Close</button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-200 p-6 flex flex-col gap-4 shadow-lg">
           {Object.values(Category).map((cat) => (
            <button 
              key={cat}
              onClick={() => {
                  onCategoryChange(cat);
                  setIsMenuOpen(false);
              }}
              className="text-left text-lg font-medium py-2 border-b border-gray-50"
            >
              {cat}
            </button>
          ))}
           <button 
            onClick={() => {
                onOpenCurator();
                setIsMenuOpen(false);
            }}
            className="mt-4 flex items-center gap-2 justify-center w-full py-3 bg-black text-white font-bold uppercase"
          >
            <Sparkles size={16} />
            Ask Virtual Curator
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;