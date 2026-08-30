import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct, useDeleteProduct } from '../hooks/useProducts';
import { useAppStore } from '../store/useAppStore';
import { DeleteConfirmModal } from '../components/ui/DeleteConfirmModal';
import {
  ArrowLeft,
  Heart,
  Edit2,
  Trash2,
  Calendar,
  Box,
  Tag,
  Clock,
  Sparkles,
  ShieldCheck,
  CheckCircle,
} from 'lucide-react';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: product, isLoading, isError, error } = useProduct(id);
  const deleteMutation = useDeleteProduct();
  const { addRecentlyViewed, toggleFavorite, isFavorite, addToast, removeProductFromStore } = useAppStore();

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Record item in recently viewed & set title
  useEffect(() => {
    if (product) {
      addRecentlyViewed(product);
      document.title = `${product.name} | Product Studio`;
    }
  }, [product, addRecentlyViewed]);

  const handleDelete = async () => {
    if (!product) return;
    try {
      setIsDeleting(true);
      await deleteMutation.mutateAsync(product.id);
      removeProductFromStore(product.id);
      addToast(`Deleted ${product.name}`, 'success');
      navigate('/products');
    } catch {
      addToast('Failed to delete product', 'error');
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-3xl p-8 border border-blush-200 shadow-soft max-w-3xl mx-auto">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-blush-100 rounded-xl w-1/3" />
          <div className="h-12 bg-blush-50 rounded-2xl w-3/4" />
          <div className="h-32 bg-blush-50/70 rounded-2xl w-full" />
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="bg-white rounded-3xl p-12 border border-rose-200 shadow-soft max-w-xl mx-auto text-center">
        <h3 className="text-xl font-bold text-slate-800 mb-2">Product Not Found</h3>
        <p className="text-slate-500 text-sm mb-6">
          {error instanceof Error ? error.message : 'The requested product could not be located.'}
        </p>
        <button
          onClick={() => navigate('/products')}
          className="px-6 py-2.5 rounded-full bg-fem-500 hover:bg-fem-600 text-white font-semibold text-sm shadow-pink-glow transition-all"
        >
          Back to Product List
        </button>
      </div>
    );
  }

  const favorited = isFavorite(product.id);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top navigation */}
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#190606] border border-stone-800 text-stone-400 hover:text-gold-300 hover:border-gold-500/40 text-xs font-serif uppercase tracking-wider transition-all shadow-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back</span>
      </button>

      {/* Main product detail card */}
      <div className="bg-[#190606] border border-[#3A1414] shadow-luxe p-6 sm:p-10 relative overflow-hidden">
        {/* Decorative Gold Corner Lines */}
        <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-gold-500/50" />
        <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-gold-500/50" />
        <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-gold-500/50" />
        <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-gold-500/50" />

        {/* Category & Actions Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="px-3.5 py-1 rounded-full bg-[#0D0303] text-gold-400 text-xs font-serif uppercase font-bold border border-stone-800">
              {product.category}
            </span>
            <span
              className={`px-3.5 py-1 rounded-full text-xs font-serif uppercase font-bold border ${
                product.status === 'active'
                  ? 'bg-emerald-950/60 text-emerald-300 border-emerald-800/60'
                  : 'bg-stone-900/60 text-stone-400 border-stone-800'
              }`}
            >
              {product.status === 'active' ? 'Active' : 'Inactive'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleFavorite(product)}
              className={`p-2.5 rounded-xl border transition-all ${
                favorited
                  ? 'bg-gold-500/20 border-gold-500/40 text-gold-400'
                  : 'bg-[#0D0303] border-stone-800 text-stone-400 hover:text-gold-300'
              }`}
              title={favorited ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Heart className={`w-5 h-5 ${favorited ? 'fill-gold-400' : ''}`} />
            </button>

            <button
              onClick={() => navigate(`/products/${product.id}/edit`)}
              className="px-4 py-2.5 rounded-xl bg-gold-500/10 border border-gold-500/40 text-gold-300 font-serif font-semibold text-xs uppercase tracking-wider hover:bg-gold-500/20 transition-colors flex items-center gap-2"
            >
              <Edit2 className="w-4 h-4" />
              <span>Edit</span>
            </button>

            <button
              onClick={() => setShowDeleteModal(true)}
              className="px-4 py-2.5 rounded-xl bg-rose-950/60 border border-rose-800/60 text-rose-300 font-serif font-semibold text-xs uppercase tracking-wider hover:bg-rose-900 transition-colors flex items-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete</span>
            </button>
          </div>
        </div>

        {/* Product Title & Price */}
        <div className="mb-8">
          <h1 className="font-serif text-3xl sm:text-5xl font-medium tracking-[0.1em] text-[#E5C158] mb-3">
            {product.name}
          </h1>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-4xl font-bold text-gold-300">
              ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
            <span className="text-xs text-stone-400 font-sans tracking-widest">USD</span>
          </div>
        </div>

        {/* Detailed Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 font-sans">
          <div className="p-4 rounded-xl bg-[#0D0303] border border-stone-800 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gold-500/10 text-gold-400 flex items-center justify-center border border-gold-500/20">
              <Box className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-stone-400 block">Stock Level</span>
              <span className="text-base font-bold text-stone-200">{product.stock} Units</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#0D0303] border border-stone-800 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gold-500/10 text-gold-400 flex items-center justify-center border border-gold-500/20">
              <Tag className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-stone-400 block">Product ID</span>
              <span className="text-base font-bold text-stone-200">#{product.id}</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#0D0303] border border-stone-800 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gold-500/10 text-gold-400 flex items-center justify-center border border-gold-500/20">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-stone-400 block">Created At</span>
              <span className="text-sm font-bold text-stone-200">
                {new Date(product.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="p-6 rounded-xl bg-[#0D0303] border border-stone-800 space-y-2 font-sans">
          <h3 className="text-xs font-serif uppercase tracking-widest text-gold-400 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-gold-400" />
            Description
          </h3>
          <p className="text-stone-300 leading-relaxed text-xs whitespace-pre-line">
            {product.description || 'No description provided for this product.'}
          </p>
        </div>
      </div>

      <DeleteConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        productName={product.name}
        isDeleting={isDeleting}
      />
    </div>
  );
};
