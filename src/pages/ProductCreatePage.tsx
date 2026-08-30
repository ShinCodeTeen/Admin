import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateProduct } from '../hooks/useProducts';
import { ProductForm } from '../components/products/ProductForm';
import { ProductFormData } from '../types/product';
import { useAppStore } from '../store/useAppStore';
import { ArrowLeft } from 'lucide-react';

export const ProductCreatePage: React.FC = () => {
  const navigate = useNavigate();
  const createMutation = useCreateProduct();
  const { addToast } = useAppStore();

  useEffect(() => {
    document.title = 'Create New Product | Product Studio';
  }, []);

  const handleSubmit = async (data: ProductFormData) => {
    try {
      const created = await createMutation.mutateAsync(data);
      addToast(`Successfully created ${created.name}!`, 'success');
      navigate(`/products/${created.id}`);
    } catch {
      addToast('Failed to create product', 'error');
    }
  };

  const apiError = createMutation.error
    ? {
        message: (createMutation.error as any).message || 'Failed to create product',
        errors: (createMutation.error as any).errors,
      }
    : null;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white border border-blush-200 text-slate-600 hover:text-fem-600 hover:bg-blush-50 text-sm font-medium transition-all shadow-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back</span>
      </button>

      <ProductForm
        title="Create New Product"
        submitButtonText="Create Product"
        onSubmit={handleSubmit}
        isSubmitting={createMutation.isPending}
        apiError={apiError}
      />
    </div>
  );
};
