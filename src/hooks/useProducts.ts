import { useEffect, useState } from 'react';
import { fetchProduct, fetchProducts } from '../services/products';
import type { ApiProduct } from '../types/product';

type AsyncState<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};

export function useProducts() {
  const [state, setState] = useState<AsyncState<ApiProduct[]>>({
    data: null,
    loading: true,
    error: null
  });

  useEffect(() => {
    const controller = new AbortController();
    setState({ data: null, loading: true, error: null });

    fetchProducts(controller.signal)
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((error: Error) => {
        if (error.name !== 'AbortError') {
          setState({ data: null, loading: false, error: error.message });
        }
      });

    return () => controller.abort();
  }, []);

  return state;
}

export function useProduct(id?: string) {
  const [state, setState] = useState<AsyncState<ApiProduct>>({
    data: null,
    loading: true,
    error: null
  });

  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();
    setState({ data: null, loading: true, error: null });

    fetchProduct(id, controller.signal)
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((error: Error) => {
        if (error.name !== 'AbortError') {
          setState({ data: null, loading: false, error: error.message });
        }
      });

    return () => controller.abort();
  }, [id]);

  return state;
}
