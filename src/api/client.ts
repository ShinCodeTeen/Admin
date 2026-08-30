import { Product, ProductFormData, ProductListParams, APIListResponse, APIErrorResponse } from '../types/product';

const API_BASE_URL = 'https://187.127.214.49';

class APIClientError extends Error {
  errors?: Record<string, string>;
  status?: number;

  constructor(message: string, status?: number, errors?: Record<string, string>) {
    super(message);
    this.name = 'APIClientError';
    this.status = status;
    this.errors = errors;
  }
}

export async function fetchProducts(params: ProductListParams = {}): Promise<APIListResponse> {
  const query = new URLSearchParams();
  if (params.search) query.set('search', params.search);
  if (params.category && params.category !== 'all') query.set('category', params.category);
  if (params.status && params.status !== 'all') query.set('status', params.status);
  if (params.sortBy) query.set('sortBy', params.sortBy);
  if (params.sortOrder) query.set('sortOrder', params.sortOrder);
  if (params.page) query.set('page', params.page.toString());
  if (params.pageSize) query.set('pageSize', params.pageSize.toString());

  const url = `${API_BASE_URL}/products?${query.toString()}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new APIClientError(`Failed to fetch products (${response.status})`, response.status);
  }

  return response.json();
}

export async function fetchProductById(id: number | string): Promise<Product> {
  const response = await fetch(`${API_BASE_URL}/products/${id}`);

  if (!response.ok) {
    if (response.status === 404) {
      throw new APIClientError('Product not found', 404);
    }
    throw new APIClientError(`Failed to fetch product details (${response.status})`, response.status);
  }

  return response.json();
}

export async function createProduct(data: ProductFormData): Promise<Product> {
  const response = await fetch(`${API_BASE_URL}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData: APIErrorResponse = await response.json().catch(() => ({ message: 'Validation failed' }));
    throw new APIClientError(
      errorData.message || 'Failed to create product',
      response.status,
      errorData.errors
    );
  }

  return response.json();
}

export async function updateProduct(id: number | string, data: ProductFormData): Promise<Product> {
  const response = await fetch(`${API_BASE_URL}/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData: APIErrorResponse = await response.json().catch(() => ({ message: 'Validation failed' }));
    throw new APIClientError(
      errorData.message || 'Failed to update product',
      response.status,
      errorData.errors
    );
  }

  return response.json();
}

export async function deleteProduct(id: number | string): Promise<{ success: boolean; id: number | string }> {
  const response = await fetch(`${API_BASE_URL}/products/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new APIClientError(`Failed to delete product (${response.status})`, response.status);
  }

  return { success: true, id };
}
