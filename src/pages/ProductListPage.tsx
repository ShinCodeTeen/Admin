import React, { useMemo, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useProducts, useDeleteProduct } from '../hooks/useProducts';
import { ProductFilterBar } from '../components/products/ProductFilterBar';
import { ProductTable } from '../components/products/ProductTable';
import { ProductListParams } from '../types/product';
import { useAppStore } from '../store/useAppStore';
import { Plus, Sparkles, PackageCheck } from 'lucide-react';

export const ProductListPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToast, removeProductFromStore, pageSize: storePageSize, setPageSize: setStorePageSize } = useAppStore();

  useEffect(() => {
    document.title = 'Product Inventory | Product Studio';
  }, []);

  // Extract params from URL
  const filters: ProductListParams = useMemo(() => {
    return {
      search: searchParams.get('search') || '',
      category: searchParams.get('category') || 'all',
      status: searchParams.get('status') || 'all',
      sortBy: (searchParams.get('sortBy') as ProductListParams['sortBy']) || 'createdAt',
      sortOrder: (searchParams.get('sortOrder') as ProductListParams['sortOrder']) || 'desc',
      page: Number(searchParams.get('page')) || 1,
      pageSize: Number(searchParams.get('pageSize')) || storePageSize || 10,
    };
  }, [searchParams, storePageSize]);

  // TanStack Query
  const { data, isLoading, isError, error } = useProducts(filters);
  const deleteMutation = useDeleteProduct();

  // Handle URL Param updates
  const handleFilterChange = (newFilters: Partial<ProductListParams>) => {
    const updated = { ...filters, ...newFilters };
    if (newFilters.pageSize && newFilters.pageSize !== storePageSize) {
      setStorePageSize(newFilters.pageSize);
    }
    const params = new URLSearchParams();

    if (updated.search) params.set('search', updated.search);
    if (updated.category && updated.category !== 'all') params.set('category', updated.category);
    if (updated.status && updated.status !== 'all') params.set('status', updated.status);
    if (updated.sortBy) params.set('sortBy', updated.sortBy);
    if (updated.sortOrder) params.set('sortOrder', updated.sortOrder);
    if (updated.page && updated.page > 1) params.set('page', updated.page.toString());
    if (updated.pageSize && updated.pageSize !== 10) params.set('pageSize', updated.pageSize.toString());

    setSearchParams(params);
  };

  const handleReset = () => {
    setSearchParams(new URLSearchParams());
  };

  const handleDelete = async (id: number | string) => {
    try {
      await deleteMutation.mutateAsync(id);
      removeProductFromStore(id);
      addToast('Product deleted successfully', 'success');
    } catch {
      addToast('Failed to delete product', 'error');
    }
  };

  // Derive unique categories from data or defaults
  const categories = useMemo(() => {
    const defaultCats = [
      'Accessories',
      'Audio',
      'Computers',
      'Displays',
      'Networking',
      'Office',
      'Storage',
      'Wearables',
    ];
    if (!data?.data) return defaultCats;
    const fromApi = Array.from(new Set(data.data.map((p) => p.category).filter(Boolean)));
    return Array.from(new Set([...defaultCats, ...fromApi]));
  }, [data]);

  return (
    <div className="space-y-6">
      {/* Page Heading Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#190606] border border-[#3A1414] hover:border-gold-500/40 transition-colors p-6 shadow-luxe relative">
        {/* Decorative Gold Corner Lines */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-gold-500/50" />
        <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-gold-500/50" />
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-gold-500/50" />
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-gold-500/50" />

        <div>
          <div className="flex items-center gap-2 text-gold-400 font-serif text-xs uppercase tracking-[0.2em] mb-1">
            <PackageCheck className="w-4 h-4 text-gold-400" />
            <span>TIRAN Catalog Studio</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-[0.1em] text-[#E5C158]">
            Product Management
          </h1>
          <p className="text-stone-400 text-xs font-sans mt-1 tracking-wider">
            Search, filter, manage, and audit your organization's fine product catalog.
          </p>
        </div>

        <button
          onClick={() => navigate('/products/new')}
          className="px-5 py-2.5 bg-[#E5C158] hover:bg-gold-400 text-mahogany-950 font-serif font-semibold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shrink-0 shadow-gold-glow"
        >
          <Plus className="w-4 h-4" />
          <span>Create Product</span>
        </button>
      </div>

      {/* Filter Bar */}
      <ProductFilterBar
        filters={filters}
        categories={categories}
        onChange={handleFilterChange}
        onReset={handleReset}
      />

      {/* Product Table */}
      <ProductTable
        products={data?.data || []}
        isLoading={isLoading}
        isError={isError}
        errorMessage={error instanceof Error ? error.message : undefined}
        onDelete={handleDelete}
        page={data?.meta?.page || filters.page || 1}
        totalPages={data?.meta?.totalPages || 1}
        total={data?.meta?.total || 0}
        pageSize={data?.meta?.pageSize || filters.pageSize || 10}
        onPageChange={(newPage) => handleFilterChange({ page: newPage })}
      />
    </div>
  );
};
