import React from 'react';
import { Filter } from 'lucide-react';

const FilterDropdown = ({ categories, selectedCategory, setSelectedCategory }) => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex items-center text-xs font-semibold text-slate-500 uppercase tracking-wider mr-1">
        <Filter className="w-3.5 h-3.5 mr-1" />
        Filter:
      </div>
      {categories.map((category) => {
        const isActive = selectedCategory === category;
        return (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-150 cursor-pointer ${
              isActive
                ? 'bg-slate-900 text-white shadow-sm ring-1 ring-slate-900'
                : 'bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
};

export default FilterDropdown;
