import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Product } from '../../types/product';
import { useAppStore } from '../../store/useAppStore';
import { DeleteConfirmModal } from '../ui/DeleteConfirmModal';
import {
  Eye,
  Edit2,
  Trash2,
  Heart,
  Calendar,
  Layers,
  DollarSign,
  Box,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

interface ProductTableProps {
  products: Product[];
  isLoading: boolean;
  isError: boolean;
  errorMessage?: string;
  onDelete: (id: number | string) => Promise<void>;
  page: number;
  totalPages: number;
  total: number;
  pageSize: number;
  onPageChange: (newPage: number) => void;
}

export const ProductTable: React.FC<ProductTableProps> = ({
  products,
  isLoading,
  isError,
  errorMessage,
  onDelete,
  page,
  totalPages,
  total,
  pageSize,
  onPageChange,
}) => {
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite } = useAppStore();
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      setIsDeleting(true);
      await onDelete(deleteTarget.id);
      setDeleteTarget(null);
    } finally {
      setIsDeleting(false);
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  if (isLoading) {
    return (
      <div className="bg-[#190606] border border-[#3A1414] p-8 shadow-luxe relative">
        <div className="animate-pulse space-y-4">
          <div className="h-10 bg-gold-500/10 rounded w-full" />
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-14 bg-stone-900/60 rounded w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-[#190606] border border-rose-900/60 p-12 text-center shadow-luxe relative">
        <div className="w-16 h-16 bg-rose-950/40 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-rose-800/50">
          <Trash2 className="w-8 h-8" />
        </div>
        <h3 className="font-serif text-2xl text-stone-100 mb-2">Unable to Load Products</h3>
        <p className="text-stone-400 text-xs font-sans max-w-md mx-auto mb-6">
          {errorMessage || 'There was a network or server issue connecting to the product database.'}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-2.5 bg-[#E5C158] hover:bg-gold-400 text-mahogany-950 font-serif font-semibold text-xs uppercase tracking-wider transition-all shadow-gold-glow"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="bg-[#190606] border border-[#3A1414] p-12 text-center shadow-luxe relative">
        <div className="w-16 h-16 bg-gold-500/10 text-gold-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-gold-500/30">
          <Sparkles className="w-8 h-8" />
        </div>
        <h3 className="font-serif text-2xl text-gold-300 mb-2">No Products Found</h3>
        <p className="text-stone-400 text-xs font-sans max-w-md mx-auto mb-6">
          No items match your current search filters or category parameters. Try adjusting your query or add a new product.
        </p>
        <button
          onClick={() => navigate('/products/new')}
          className="px-6 py-2.5 bg-[#E5C158] hover:bg-gold-400 text-mahogany-950 font-serif font-semibold text-xs uppercase tracking-wider transition-all shadow-gold-glow"
        >
          Create New Product
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="bg-[#190606] border border-[#3A1414] shadow-luxe overflow-hidden relative">
        {/* Decorative Gold Corner Lines */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-gold-500/50" />
        <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-gold-500/50" />
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-gold-500/50" />
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-gold-500/50" />

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gold-500/20 bg-[#120303] text-[11px] font-serif uppercase tracking-[0.18em] font-bold text-gold-400">
                <th className="py-4 px-6">Product</th>
                <th className="py-4 px-4">Category</th>
                <th className="py-4 px-4">Price</th>
                <th className="py-4 px-4">Stock</th>
                <th className="py-4 px-4">Status</th>
                <th className="py-4 px-4">Created Date</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-900 text-xs font-sans">
              {products.map((product) => {
                const favorited = isFavorite(product.id);
                return (
                  <tr
                    key={product.id}
                    className="hover:bg-[#220707] transition-colors group"
                  >
                    <td className="py-4 px-6 font-medium text-stone-200">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => toggleFavorite(product)}
                          className={`p-1.5 rounded-full transition-all ${
                            favorited
                              ? 'text-gold-400 bg-gold-500/20'
                              : 'text-stone-600 hover:text-gold-300 hover:bg-gold-500/10'
                          }`}
                          title={favorited ? 'Remove from favorites' : 'Add to favorites'}
                        >
                          <Heart
                            className={`w-4 h-4 ${favorited ? 'fill-gold-400' : ''}`}
                          />
                        </button>
                        <span
                          onClick={() => navigate(`/products/${product.id}`)}
                          className="hover:text-gold-300 cursor-pointer font-semibold transition-colors line-clamp-1 text-sm font-serif tracking-wide"
                        >
                          {product.name}
                        </span>
                      </div>
                    </td>

                    <td className="py-4 px-4 text-stone-400">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0D0303] text-stone-300 text-[11px] font-sans border border-stone-800">
                        <Layers className="w-3 h-3 text-gold-400" />
                        {product.category}
                      </span>
                    </td>

                    <td className="py-4 px-4 font-serif text-base font-bold text-gold-300">
                      ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>

                    <td className="py-4 px-4 text-stone-400">
                      <div className="flex items-center gap-1.5 font-medium">
                        <Box className="w-3.5 h-3.5 text-stone-500" />
                        <span>{product.stock} units</span>
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider border ${
                          product.status === 'active'
                            ? 'bg-emerald-950/60 text-emerald-300 border-emerald-800/60'
                            : 'bg-stone-900/60 text-stone-400 border-stone-800'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            product.status === 'active' ? 'bg-emerald-400' : 'bg-stone-500'
                          }`}
                        />
                        {product.status === 'active' ? 'Active' : 'Inactive'}
                      </span>
                    </td>

                    <td className="py-4 px-4 text-stone-400 text-[11px]">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-stone-500" />
                        {formatDate(product.createdAt)}
                      </div>
                    </td>

                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => navigate(`/products/${product.id}`)}
                          className="p-2 rounded-lg text-stone-400 hover:text-gold-300 hover:bg-gold-500/10 transition-colors"
                          title="View Product"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => navigate(`/products/${product.id}/edit`)}
                          className="p-2 rounded-lg text-stone-400 hover:text-gold-300 hover:bg-gold-500/10 transition-colors"
                          title="Edit Product"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(product)}
                          className="p-2 rounded-lg text-stone-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Responsive Cards */}
        <div className="block md:hidden divide-y divide-stone-900">
          {products.map((product) => {
            const favorited = isFavorite(product.id);
            return (
              <div key={product.id} className="p-4 space-y-3 bg-[#190606]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#0D0303] text-gold-400 text-[10px] uppercase font-bold border border-stone-800 mb-1">
                      {product.category}
                    </span>
                    <h4
                      onClick={() => navigate(`/products/${product.id}`)}
                      className="font-serif text-lg font-bold text-stone-100 hover:text-gold-300 cursor-pointer"
                    >
                      {product.name}
                    </h4>
                  </div>
                  <button
                    onClick={() => toggleFavorite(product)}
                    className={`p-2 rounded-full ${
                      favorited ? 'text-gold-400 bg-gold-500/20' : 'text-stone-600'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${favorited ? 'fill-gold-400' : ''}`} />
                  </button>
                </div>

                <div className="flex items-center justify-between text-sm pt-1">
                  <span className="font-serif text-xl font-bold text-gold-300">
                    ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold ${
                      product.status === 'active'
                        ? 'bg-emerald-950/60 text-emerald-300'
                        : 'bg-stone-900/60 text-stone-400'
                    }`}
                  >
                    {product.status === 'active' ? 'Active' : 'Inactive'}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-stone-900 text-[11px] text-stone-400 font-sans">
                  <span>Stock: {product.stock} units</span>
                  <span>{formatDate(product.createdAt)}</span>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    onClick={() => navigate(`/products/${product.id}`)}
                    className="px-3 py-1 rounded border border-stone-800 text-stone-300 text-xs font-serif hover:border-gold-500/40"
                  >
                    View
                  </button>
                  <button
                    onClick={() => navigate(`/products/${product.id}/edit`)}
                    className="px-3 py-1 rounded bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs font-serif"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => setDeleteTarget(product)}
                    className="px-3 py-1 rounded bg-rose-950/40 border border-rose-900/40 text-rose-400 text-xs font-serif"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination Bar */}
        <div className="p-4 sm:px-6 border-t border-gold-500/20 bg-[#120303] flex flex-col sm:flex-row items-center justify-between gap-4 font-sans">
          <p className="text-xs text-stone-400">
            Showing <span className="font-bold text-stone-200">{(page - 1) * pageSize + 1}</span> to{' '}
            <span className="font-bold text-stone-200">{Math.min(page * pageSize, total)}</span> of{' '}
            <span className="font-bold text-stone-200">{total}</span> products
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onPageChange(page - 1)}
              disabled={page <= 1}
              className="p-2 rounded-xl border border-stone-800 text-stone-400 hover:bg-gold-500/10 hover:text-gold-300 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-stone-400 transition-colors"
              title="Previous Page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="text-xs font-serif tracking-wider text-gold-300 px-3.5 py-1.5 rounded-xl bg-[#0D0303] border border-stone-800">
              Page {page} of {totalPages || 1}
            </span>

            <button
              onClick={() => onPageChange(page + 1)}
              disabled={page >= totalPages}
              className="p-2 rounded-xl border border-stone-800 text-stone-400 hover:bg-gold-500/10 hover:text-gold-300 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-stone-400 transition-colors"
              title="Next Page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Delete confirmation modal */}
      <DeleteConfirmModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        productName={deleteTarget?.name}
        isDeleting={isDeleting}
      />
    </>
  );
};
