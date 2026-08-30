export type ProductStatus = 'active' | 'inactive';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: ProductStatus;
  description: string;
  createdAt: string;
}

export interface ProductFormData {
  name: string;
  category: string;
  price: number;
  stock: number;
  status: ProductStatus;
  description?: string;
}

export interface ProductListParams {
  search?: string;
  category?: string;
  status?: string;
  sortBy?: 'name' | 'category' | 'price' | 'stock' | 'status' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

export interface MetaPagination {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface APIListResponse {
  data: Product[];
  meta: MetaPagination;
}

export interface APIErrorResponse {
  message: string;
  errors?: Record<string, string>;
}
