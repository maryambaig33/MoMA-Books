import React from 'react';
import { FilterState, Category } from '../types';
import { ChevronDown } from 'lucide-react';

interface FilterBarProps {
  currentCategory: Category;
  totalResults: number;
  onSortChange: (sort: FilterState['sortOrder']) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ currentCategory, totalResults, onSortChange }) => {
  return (
    <div className="py-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-black mb-8">
      <div>
        <h1 className="text-4xl md:text-5xl font-serif font-medium mb-2">{currentCategory}</h1>
        <p className="text-sm text-gray-500 font-mono">{totalResults} ITEMS FOUND</p>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="relative group">
            <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider hover:text-moma-red transition-colors">
                Sort By <ChevronDown size={14} />
            </button>
            <div className="absolute right-0 top-full pt-2 w-40 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                <div className="bg-white border border-gray-100 shadow-xl flex flex-col py-2">
                    <button onClick={() => onSortChange('featured')} className="text-left px-4 py-2 text-sm hover:bg-gray-50 hover:text-moma-red">Featured</button>
                    <button onClick={() => onSortChange('price-asc')} className="text-left px-4 py-2 text-sm hover:bg-gray-50 hover:text-moma-red">Price: Low to High</button>
                    <button onClick={() => onSortChange('price-desc')} className="text-left px-4 py-2 text-sm hover:bg-gray-50 hover:text-moma-red">Price: High to Low</button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;