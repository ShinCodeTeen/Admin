import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { Heart, Trash2, Eye, Layers, Sparkles } from 'lucide-react';

export const FavoritesPage: React.FC = () => {
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useAppStore();

  useEffect(() => {
    document.title = 'Favorite Products | Product Studio';
  }, []);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-[#190606] border border-[#3A1414] hover:border-gold-500/40 transition-colors p-6 sm:p-8 shadow-luxe flex items-center justify-between relative">
        {/* Decorative Gold Corner Lines */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-gold-500/50" />
        <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-gold-500/50" />
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-gold-500/50" />
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-gold-500/50" />

        <div>
          <div className="flex items-center gap-2 text-gold-400 font-serif text-xs uppercase tracking-[0.2em] mb-1">
            <Heart className="w-4 h-4 fill-gold-400 text-gold-400" />
            <span>Saved Catalog</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-[0.1em] text-[#E5C158]">
            Favorite Products
          </h1>
          <p className="text-stone-400 text-xs font-sans mt-1 tracking-wider">
            Products you have bookmarked for quick access and tracking.
          </p>
        </div>

        <div className="px-4 py-2 rounded-xl bg-[#0D0303] border border-stone-800 text-gold-300 font-serif text-xs uppercase tracking-wider hidden sm:block">
          {favorites.length} Saved
        </div>
      </div>

      {favorites.length === 0 ? (
        <div className="bg-[#190606] border border-[#3A1414] p-12 text-center shadow-luxe relative">
          <div className="w-16 h-16 bg-gold-500/10 text-gold-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-gold-500/30">
            <Heart className="w-8 h-8" />
          </div>
          <h3 className="font-serif text-2xl text-gold-300 mb-2">No Favorite Products Yet</h3>
          <p className="text-stone-400 text-xs font-sans max-w-md mx-auto mb-6">
            Click the heart icon on any product in the inventory table to save it here for fast reference.
          </p>
          <button
            onClick={() => navigate('/products')}
            className="px-6 py-2.5 bg-[#E5C158] hover:bg-gold-400 text-mahogany-950 font-serif font-semibold text-xs uppercase tracking-wider transition-all shadow-gold-glow"
          >
            Explore Catalog
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((product) => (
            <div
              key={product.id}
              className="bg-[#190606] border border-[#3A1414] hover:border-gold-500/50 p-6 shadow-luxe transition-all flex flex-col justify-between group relative"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#0D0303] text-gold-400 text-[10px] font-serif uppercase tracking-wider border border-stone-800">
                    {product.category}
                  </span>
                  <button
                    onClick={() => toggleFavorite(product)}
                    className="p-1.5 rounded-full text-stone-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                    title="Remove from favorites"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <h3
                  onClick={() => navigate(`/products/${product.id}`)}
                  className="font-serif text-xl font-bold text-stone-100 hover:text-gold-300 cursor-pointer line-clamp-2 mb-2 tracking-wide"
                >
                  {product.name}
                </h3>

                <p className="text-stone-400 text-xs font-sans line-clamp-2 mb-4 leading-relaxed">
                  {product.description || 'No description provided.'}
                </p>
              </div>

              <div className="pt-4 border-t border-stone-900 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-stone-500 block uppercase tracking-wider font-sans">Price</span>
                  <span className="font-serif text-xl font-bold text-gold-300">
                    ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>

                <button
                  onClick={() => navigate(`/products/${product.id}`)}
                  className="px-4 py-2 rounded-xl bg-gold-500/10 border border-gold-500/30 hover:bg-gold-500/20 text-gold-300 font-serif font-semibold text-xs uppercase tracking-wider transition-colors flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Details</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
