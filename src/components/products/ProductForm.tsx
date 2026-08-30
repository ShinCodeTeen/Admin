import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProductFormData, ProductStatus } from '../../types/product';
import { Loader2, Save, X, Sparkles, AlertCircle } from 'lucide-react';

interface ProductFormProps {
  initialValues?: ProductFormData;
  onSubmit: (data: ProductFormData) => Promise<void>;
  isSubmitting: boolean;
  apiError?: { message: string; errors?: Record<string, string> } | null;
  title: string;
  submitButtonText: string;
}

const DEFAULT_CATEGORIES = [
  'Accessories',
  'Audio',
  'Computers',
  'Displays',
  'Networking',
  'Office',
  'Storage',
  'Wearables',
];

export const ProductForm: React.FC<ProductFormProps> = ({
  initialValues,
  onSubmit,
  isSubmitting,
  apiError,
  title,
  submitButtonText,
}) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: initialValues?.name || '',
    category: initialValues?.category || 'Accessories',
    price: initialValues?.price !== undefined ? String(initialValues.price) : '',
    stock: initialValues?.stock !== undefined ? String(initialValues.stock) : '',
    status: initialValues?.status || ('active' as ProductStatus),
    description: initialValues?.description || '',
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialValues) {
      setFormData({
        name: initialValues.name || '',
        category: initialValues.category || 'Accessories',
        price: initialValues.price !== undefined ? String(initialValues.price) : '',
        stock: initialValues.stock !== undefined ? String(initialValues.stock) : '',
        status: initialValues.status || 'active',
        description: initialValues.description || '',
      });
    }
  }, [initialValues]);

  const validate = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.name.trim()) {
      errors.name = 'Product name is required';
    } else if (formData.name.trim().length < 3) {
      errors.name = 'Name must be at least 3 characters long';
    }

    if (!formData.category.trim()) {
      errors.category = 'Category is required';
    }

    const priceNum = Number(formData.price);
    if (!formData.price.trim() || isNaN(priceNum)) {
      errors.price = 'Price is required';
    } else if (priceNum <= 0) {
      errors.price = 'Price must be greater than 0';
    }

    const stockNum = Number(formData.stock);
    if (!formData.stock.trim() || isNaN(stockNum)) {
      errors.stock = 'Stock count is required';
    } else if (stockNum < 0) {
      errors.stock = 'Stock must be greater than or equal to 0';
    } else if (!Number.isInteger(stockNum)) {
      errors.stock = 'Stock must be an integer';
    }

    if (formData.description && formData.description.length > 500) {
      errors.description = 'Description cannot exceed 500 characters';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await onSubmit({
        name: formData.name.trim(),
        category: formData.category,
        price: Number(formData.price),
        stock: Number(formData.stock),
        status: formData.status,
        description: formData.description,
      });
    } catch {
      // API error handled via apiError prop
    }
  };

  return (
    <div className="bg-[#190606] border border-[#3A1414] shadow-luxe p-6 sm:p-10 max-w-3xl mx-auto relative font-sans">
      {/* Decorative Gold Corner Lines */}
      <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-gold-500/50" />
      <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-gold-500/50" />
      <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-gold-500/50" />
      <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-gold-500/50" />

      <div className="flex items-center justify-between pb-6 mb-6 border-b border-gold-500/20">
        <div>
          <h2 className="font-serif text-3xl md:text-4xl text-[#E5C158] tracking-[0.1em] flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-gold-400" />
            {title}
          </h2>
          <p className="text-stone-400 text-xs mt-1 tracking-wider uppercase font-sans">
            Fill in product information carefully. Fields marked with * are required.
          </p>
        </div>
      </div>

      {/* API Level Error Banner */}
      {apiError && (
        <div className="mb-6 p-4 rounded-xl bg-rose-950/60 border border-rose-800/60 text-rose-300 text-xs flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold font-serif text-sm text-rose-200">{apiError.message}</p>
            {apiError.errors && (
              <ul className="list-disc list-inside mt-1 space-y-0.5 text-xs text-rose-300">
                {Object.entries(apiError.errors).map(([k, v]) => (
                  <li key={k}>
                    <span className="capitalize font-medium">{k}</span>: {v}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 text-xs">
        {/* Name Field */}
        <div>
          <label className="block text-stone-300 uppercase tracking-wider mb-1.5 font-medium">
            Product Name <span className="text-gold-400">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. Wireless Ergonomic Keyboard"
            value={formData.name}
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value });
              if (fieldErrors.name) setFieldErrors({ ...fieldErrors, name: '' });
            }}
            className={`w-full px-4 py-3 rounded-xl border font-sans text-xs text-stone-200 transition-all outline-none ${
              fieldErrors.name || apiError?.errors?.name
                ? 'border-rose-700 bg-rose-950/30 focus:border-rose-500'
                : 'border-stone-800 bg-[#0D0303] focus:border-gold-400 focus:ring-2 focus:ring-gold-500/20'
            }`}
          />
          {(fieldErrors.name || apiError?.errors?.name) && (
            <p className="text-rose-400 text-[11px] mt-1.5 font-sans">
              {fieldErrors.name || apiError?.errors?.name}
            </p>
          )}
        </div>

        {/* Category & Status Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Category */}
          <div>
            <label className="block text-stone-300 uppercase tracking-wider mb-1.5 font-medium">
              Category <span className="text-gold-400">*</span>
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-stone-800 bg-[#0D0303] focus:border-gold-400 text-xs font-sans text-stone-200 outline-none cursor-pointer"
            >
              {DEFAULT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat} className="bg-[#150404] text-stone-200">
                  {cat}
                </option>
              ))}
            </select>
            {fieldErrors.category && (
              <p className="text-rose-400 text-[11px] mt-1.5 font-sans">{fieldErrors.category}</p>
            )}
          </div>

          {/* Status */}
          <div>
            <label className="block text-stone-300 uppercase tracking-wider mb-1.5 font-medium">
              Status <span className="text-gold-400">*</span>
            </label>
            <div className="flex gap-3">
              {(['active', 'inactive'] as ProductStatus[]).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setFormData({ ...formData, status: st })}
                  className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-serif uppercase tracking-wider border transition-all flex items-center justify-center gap-2 ${
                    formData.status === st
                      ? st === 'active'
                        ? 'bg-emerald-950/80 text-emerald-300 border-emerald-600 shadow-sm'
                        : 'bg-stone-800 text-stone-200 border-stone-600 shadow-sm'
                      : 'bg-[#0D0303] text-stone-400 border-stone-800 hover:border-stone-700'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      st === 'active' ? 'bg-emerald-400' : 'bg-stone-500'
                    }`}
                  />
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Price & Stock Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Price */}
          <div>
            <label className="block text-stone-300 uppercase tracking-wider mb-1.5 font-medium">
              Price ($) <span className="text-gold-400">*</span>
            </label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              placeholder="e.g. 79.99"
              value={formData.price}
              onChange={(e) => {
                setFormData({ ...formData, price: e.target.value });
                if (fieldErrors.price) setFieldErrors({ ...fieldErrors, price: '' });
              }}
              className={`w-full px-4 py-3 rounded-xl border font-sans text-xs text-stone-200 transition-all outline-none ${
                fieldErrors.price || apiError?.errors?.price
                  ? 'border-rose-700 bg-rose-950/30 focus:border-rose-500'
                  : 'border-stone-800 bg-[#0D0303] focus:border-gold-400 focus:ring-2 focus:ring-gold-500/20'
              }`}
            />
            {(fieldErrors.price || apiError?.errors?.price) && (
              <p className="text-rose-400 text-[11px] mt-1.5 font-sans">
                {fieldErrors.price || apiError?.errors?.price}
              </p>
            )}
          </div>

          {/* Stock */}
          <div>
            <label className="block text-stone-300 uppercase tracking-wider mb-1.5 font-medium">
              Stock Quantity <span className="text-gold-400">*</span>
            </label>
            <input
              type="number"
              min="0"
              placeholder="e.g. 24"
              value={formData.stock}
              onChange={(e) => {
                setFormData({ ...formData, stock: e.target.value });
                if (fieldErrors.stock) setFieldErrors({ ...fieldErrors, stock: '' });
              }}
              className={`w-full px-4 py-3 rounded-xl border font-sans text-xs text-stone-200 transition-all outline-none ${
                fieldErrors.stock || apiError?.errors?.stock
                  ? 'border-rose-700 bg-rose-950/30 focus:border-rose-500'
                  : 'border-stone-800 bg-[#0D0303] focus:border-gold-400 focus:ring-2 focus:ring-gold-500/20'
              }`}
            />
            {(fieldErrors.stock || apiError?.errors?.stock) && (
              <p className="text-rose-400 text-[11px] mt-1.5 font-sans">
                {fieldErrors.stock || apiError?.errors?.stock}
              </p>
            )}
          </div>
        </div>

        {/* Description Field */}
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="block text-stone-300 uppercase tracking-wider font-medium">
              Description
            </label>
            <span className="text-[10px] text-stone-500">
              {formData.description?.length || 0}/500 chars
            </span>
          </div>
          <textarea
            rows={4}
            placeholder="Detailed description of the product features..."
            value={formData.description || ''}
            onChange={(e) => {
              setFormData({ ...formData, description: e.target.value });
              if (fieldErrors.description) setFieldErrors({ ...fieldErrors, description: '' });
            }}
            className={`w-full px-4 py-3 rounded-xl border font-sans text-xs text-stone-200 transition-all outline-none resize-y ${
              fieldErrors.description
                ? 'border-rose-700 bg-rose-950/30'
                : 'border-stone-800 bg-[#0D0303] focus:border-gold-400 focus:ring-2 focus:ring-gold-500/20'
            }`}
          />
          {fieldErrors.description && (
            <p className="text-rose-400 text-[11px] mt-1.5 font-sans">
              {fieldErrors.description}
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-6 border-t border-gold-500/20 font-serif text-xs">
          <button
            type="button"
            onClick={() => navigate('/products')}
            disabled={isSubmitting}
            className="px-6 py-2.5 rounded-xl border border-stone-800 text-stone-400 hover:text-stone-200 hover:bg-stone-900 transition-colors uppercase tracking-wider flex items-center gap-2"
          >
            <X className="w-4 h-4" />
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2.5 bg-[#E5C158] hover:bg-gold-400 text-mahogany-950 font-bold uppercase tracking-wider shadow-gold-glow transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                {submitButtonText}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
