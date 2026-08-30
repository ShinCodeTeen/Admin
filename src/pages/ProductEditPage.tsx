import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct, useUpdateProduct } from '../hooks/useProducts';
import { ProductForm } from '../components/products/ProductForm';
import { ProductFormData } from '../types/product';
import { useAppStore } from '../store/useAppStore';
import { ArrowLeft } from 'lucide-react';

export const ProductEditPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: product, isLoading, isError } = useProduct(id);
  const updateMutation = useUpdateProduct();
  const { addToast } = useAppStore();

  useEffect(() => {
    if (product) {
      document.title = `Edit: ${product.name} | Product Studio`;
    }
  }, [product]);

  const handleSubmit = async (data: ProductFormData) => {
    if (!id) return;
    try {
      const updated = await updateMutation.mutateAsync({ id, data });
      addToast(`Updated ${updated.name} successfully!`, 'success');
      navigate(`/products/${updated.id}`);
    } catch {
      addToast('Failed to update product', 'error');
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-3xl p-8 border border-blush-200 shadow-soft max-w-3xl mx-auto">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-blush-100 rounded-xl w-1/3" />
          <div className="h-64 bg-blush-50 rounded-2xl w-full" />
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="bg-white rounded-3xl p-12 border border-rose-200 shadow-soft max-w-xl mx-auto text-center">
        <h3 className="text-xl font-bold text-slate-800 mb-2">Product Not Found</h3>
        <button
          onClick={() => navigate('/products')}
          className="px-6 py-2.5 rounded-full bg-fem-500 hover:bg-fem-600 text-white font-semibold text-sm shadow-pink-glow transition-all"
        >
          Back to Product List
        </button>
      </div>
    );
  }

  const apiError = updateMutation.error
    ? {
        message: (updateMutation.error as any).message || 'Failed to update product',
        errors: (updateMutation.error as any).errors,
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
        title={`Edit Product: ${product.name}`}
        submitButtonText="Save Changes"
        initialValues={{
          name: product.name,
          category: product.category,
          price: product.price,
          stock: product.stock,
          status: product.status,
          description: product.description,
        }}
        onSubmit={handleSubmit}
        isSubmitting={updateMutation.isPending}
        apiError={apiError}
      />
    </div>
  );
};
