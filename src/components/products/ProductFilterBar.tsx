import React, { useState, useEffect } from 'react';
import { Search, Filter, ArrowUpDown, RotateCcw, Rows } from 'lucide-react';
import { ProductListParams } from '../../types/product';

interface ProductFilterBarProps {
  filters: ProductListParams;
  categories: string[];
  onChange: (newFilters: Partial<ProductListParams>) => void;
  onReset: () => void;
}

export const ProductFilterBar: React.FC<ProductFilterBarProps> = ({
  filters,
  categories,
  onChange,
  onReset,
}) => {
  const [searchTerm, setSearchTerm] = useState(filters.search || '');

  // Keep local search state synced when filters change externally
  useEffect(() => {
    setSearchTerm(filters.search || '');
  }, [filters.search]);

  // Debounce search changes by 350ms
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm !== (filters.search || '')) {
        onChange({ search: searchTerm, page: 1 });
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [searchTerm, filters.search, onChange]);

  return (
    <div className="bg-[#190606] border border-[#3A1414] hover:border-gold-500/40 transition-colors p-5 shadow-luxe mb-6 space-y-4 relative">
      {/* Decorative Gold Corner Lines */}
      <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-gold-500/50" />
      <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-gold-500/50" />
      <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-gold-500/50" />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-gold-500/50" />

      <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
        {/* Search Input */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search catalog by product name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0D0303] border border-stone-800 focus:border-gold-400 focus:ring-2 focus:ring-gold-500/20 text-xs font-sans text-stone-200 placeholder-stone-500 outline-none transition-all"
          />
        </div>

        {/* Dropdown Filters & Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Category Filter */}
          <div className="flex items-center gap-2 bg-[#0D0303] px-3 py-1.5 rounded-xl border border-stone-800 focus-within:border-gold-500/40">
            <Filter className="w-3.5 h-3.5 text-gold-400 shrink-0" />
            <select
              value={filters.category || 'all'}
              onChange={(e) => onChange({ category: e.target.value, page: 1 })}
              className="bg-transparent text-xs font-sans text-stone-200 outline-none cursor-pointer pr-1"
            >
              <option value="all" className="bg-[#150404] text-stone-200">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat} className="bg-[#150404] text-stone-200">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2 bg-[#0D0303] px-3 py-1.5 rounded-xl border border-stone-800 focus-within:border-gold-500/40">
            <span className="w-2 h-2 rounded-full bg-gold-400"></span>
            <select
              value={filters.status || 'all'}
              onChange={(e) => onChange({ status: e.target.value, page: 1 })}
              className="bg-transparent text-xs font-sans text-stone-200 outline-none cursor-pointer pr-1"
            >
              <option value="all" className="bg-[#150404] text-stone-200">All Status</option>
              <option value="active" className="bg-[#150404] text-stone-200">Active</option>
              <option value="inactive" className="bg-[#150404] text-stone-200">Inactive</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="flex items-center gap-2 bg-[#0D0303] px-3 py-1.5 rounded-xl border border-stone-800 focus-within:border-gold-500/40">
            <ArrowUpDown className="w-3.5 h-3.5 text-stone-400 shrink-0" />
            <select
              value={filters.sortBy || 'createdAt'}
              onChange={(e) =>
                onChange({
                  sortBy: e.target.value as ProductListParams['sortBy'],
                  page: 1,
                })
              }
              className="bg-transparent text-xs font-sans text-stone-200 outline-none cursor-pointer pr-1"
            >
              <option value="createdAt" className="bg-[#150404] text-stone-200">Date Created</option>
              <option value="price" className="bg-[#150404] text-stone-200">Price</option>
              <option value="stock" className="bg-[#150404] text-stone-200">Stock</option>
              <option value="name" className="bg-[#150404] text-stone-200">Name</option>
              <option value="category" className="bg-[#150404] text-stone-200">Category</option>
              <option value="status" className="bg-[#150404] text-stone-200">Status</option>
            </select>
          </div>

          {/* Page Size Selector */}
          <div className="flex items-center gap-2 bg-[#0D0303] px-3 py-1.5 rounded-xl border border-stone-800 focus-within:border-gold-500/40">
            <Rows className="w-3.5 h-3.5 text-stone-400 shrink-0" />
            <select
              value={filters.pageSize || 10}
              onChange={(e) =>
                onChange({
                  pageSize: Number(e.target.value),
                  page: 1,
                })
              }
              className="bg-transparent text-xs font-sans text-stone-200 outline-none cursor-pointer pr-1"
              title="Items per page"
            >
              <option value={5} className="bg-[#150404] text-stone-200">5 / page</option>
              <option value={10} className="bg-[#150404] text-stone-200">10 / page</option>
              <option value={20} className="bg-[#150404] text-stone-200">20 / page</option>
              <option value={50} className="bg-[#150404] text-stone-200">50 / page</option>
            </select>
          </div>

          {/* Sort Order Toggle */}
          <button
            onClick={() =>
              onChange({
                sortOrder: filters.sortOrder === 'asc' ? 'desc' : 'asc',
                page: 1,
              })
            }
            className="px-3.5 py-2 rounded-xl bg-[#0D0303] border border-stone-800 text-xs font-serif tracking-wider text-stone-300 hover:text-gold-300 hover:border-gold-500/40 transition-colors flex items-center gap-1.5"
            title="Toggle sort direction"
          >
            <span>{filters.sortOrder === 'asc' ? 'Ascending (A-Z)' : 'Descending (Z-A)'}</span>
          </button>

          {/* Reset button */}
          <button
            onClick={onReset}
            className="p-2 rounded-xl border border-stone-800 text-stone-400 hover:text-gold-400 hover:bg-gold-500/10 transition-colors"
            title="Reset Filters"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
