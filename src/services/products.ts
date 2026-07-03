import type { ApiProduct } from '../types/product';

const API_URL = 'https://fakestoreapi.com/products';

export async function fetchProducts(signal?: AbortSignal): Promise<ApiProduct[]> {
  const response = await fetch(API_URL, { signal });
  if (!response.ok) {
    throw new Error('Products could not be loaded.');
  }
  return response.json();
}

export async function fetchProduct(id: string, signal?: AbortSignal): Promise<ApiProduct> {
  const response = await fetch(`${API_URL}/${id}`, { signal });
  if (!response.ok) {
    throw new Error('Product could not be loaded.');
  }
  return response.json();
}

export async function mockAddToCart() {
  await new Promise((resolve) => window.setTimeout(resolve, 450));

  if (Math.random() < 0.08) {
    throw new Error('Could not add item. Please try again.');
  }
}
