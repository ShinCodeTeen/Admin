import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, Plus, Heart, Menu, Sparkles } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const currentSearchParam = searchParams.get('search') || '';
  const [searchValue, setSearchValue] = useState(currentSearchParam);
  const { toggleSidebar, favorites } = useAppStore();

  useEffect(() => {
    setSearchValue(currentSearchParam);
  }, [currentSearchParam]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchValue.trim())}`);
    } else {
      navigate('/products');
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-[#120303]/90 backdrop-blur-md border-b border-gold-500/20 transition-all shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Left section: Sidebar toggle & Branding */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-lg text-stone-400 hover:text-gold-400 hover:bg-gold-500/10 transition-colors md:hidden"
              aria-label="Toggle Navigation"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div
              onClick={() => navigate('/products')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-9 h-9 rounded-lg border border-gold-500/40 bg-gold-500/10 flex items-center justify-center text-gold-400 shadow-gold-glow group-hover:scale-105 transition-transform">
                <Sparkles className="w-5 h-5 fill-gold-500/20" />
              </div>
              <div className="hidden sm:block">
                <span className="font-serif text-2xl font-bold tracking-[0.18em] text-[#E5C158] group-hover:text-gold-300 transition-colors block">
                  TIRAN
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-stone-400 -mt-1 block font-sans">
                  Product Studio
                </span>
              </div>
            </div>
          </div>

          {/* Search bar with Search button */}
          <form
            onSubmit={handleSearchSubmit}
            className="flex-1 max-w-md mx-2 sm:mx-6 flex items-center"
          >
            <div className="relative w-full flex items-center">
              <input
                type="text"
                placeholder="Search catalog by product name..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="w-full pl-10 pr-24 py-2.5 rounded-full bg-[#0D0303] border border-stone-800 focus:border-gold-400 focus:ring-2 focus:ring-gold-500/20 text-xs font-sans text-stone-200 placeholder-stone-500 outline-none transition-all"
              />
              <Search className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <button
                type="submit"
                className="absolute right-1 top-1/2 -translate-y-1/2 px-3.5 py-1.5 bg-[#E5C158] hover:bg-gold-400 text-mahogany-950 font-serif text-xs font-bold uppercase tracking-wider rounded-full shadow-sm transition-all flex items-center gap-1.5"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Search</span>
              </button>
            </div>
          </form>

          {/* Right section: Favorites & Add Product */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/favorites')}
              className="relative p-2.5 rounded-full text-stone-400 hover:text-gold-400 hover:bg-gold-500/10 transition-colors"
              title="View Favorites"
            >
              <Heart className="w-5 h-5" />
              {favorites.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-gold-500 text-mahogany-950 text-[10px] font-bold rounded-full flex items-center justify-center border border-mahogany-900 animate-in zoom-in-50">
                  {favorites.length}
                </span>
              )}
            </button>

            <button
              onClick={() => navigate('/products/new')}
              className="px-4 py-2 rounded-full border border-gold-500/60 bg-gold-500/10 hover:bg-gold-500/20 text-gold-300 font-serif font-semibold text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-gold-glow"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Product</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
