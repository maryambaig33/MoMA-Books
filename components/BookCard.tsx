import React from 'react';
import { Book } from '../types';
import { Plus } from 'lucide-react';

interface BookCardProps {
  book: Book;
  onAddToCart: (book: Book) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onAddToCart }) => {
  return (
    <div className="group cursor-pointer flex flex-col h-full">
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-50 mb-4">
        <img 
          src={book.coverUrl} 
          alt={book.title} 
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        
        {/* Badges */}
        <div className="absolute top-0 left-0 p-3 flex flex-col gap-2 items-start">
            {book.isNew && <span className="bg-white/90 backdrop-blur text-[10px] uppercase font-bold px-2 py-1 tracking-wider">New</span>}
            {book.isBestSeller && <span className="bg-moma-red/90 text-white text-[10px] uppercase font-bold px-2 py-1 tracking-wider">Best Seller</span>}
        </div>

        {/* Quick Add Overlay */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-4">
             <button 
                onClick={(e) => {
                    e.stopPropagation();
                    onAddToCart(book);
                }}
                className="bg-white text-black p-3 rounded-full hover:bg-black hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 shadow-lg"
                title="Add to Cart"
             >
                 <Plus size={20} />
             </button>
        </div>
      </div>

      <div className="flex-grow flex flex-col gap-1">
        <span className="text-xs text-gray-500 uppercase tracking-wider">{book.category}</span>
        <h3 className="font-serif text-lg leading-tight group-hover:underline decoration-1 underline-offset-2">{book.title}</h3>
        <p className="text-sm text-gray-500">{book.author}</p>
        <div className="mt-auto pt-2 text-sm font-medium">
            ${book.price.toFixed(2)}
        </div>
      </div>
    </div>
  );
};

export default BookCard;