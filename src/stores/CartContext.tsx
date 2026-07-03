import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import type { CartItem } from '../types/product';

type CartState = {
  items: CartItem[];
};

type CartAction =
  | { type: 'add'; item: CartItem }
  | { type: 'quantity'; lineId: string; quantity: number }
  | { type: 'remove'; lineId: string }
  | { type: 'hydrate'; items: CartItem[] };

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  grandTotal: number;
  isCartOpen: boolean;
  addItem: (item: CartItem) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  removeItem: (lineId: string) => void;
  openCart: () => void;
  closeCart: () => void;
};

const STORAGE_KEY = 'nua-mini-commerce-cart';
const CartContext = createContext<CartContextValue | null>(null);

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'hydrate':
      return { items: action.items };
    case 'add': {
      const existing = state.items.find((item) => item.lineId === action.item.lineId);
      if (!existing) return { items: [...state.items, action.item] };

      return {
        items: state.items.map((item) =>
          item.lineId === action.item.lineId
            ? {
                ...item,
                quantity: Math.min(item.maxQuantity, item.quantity + action.item.quantity)
              }
            : item
        )
      };
    }
    case 'quantity':
      return {
        items: state.items.map((item) =>
          item.lineId === action.lineId
            ? { ...item, quantity: Math.max(1, Math.min(item.maxQuantity, action.quantity)) }
            : item
        )
      };
    case 'remove':
      return { items: state.items.filter((item) => item.lineId !== action.lineId) };
    default:
      return state;
  }
}

function readStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  const [isHydrated, setIsHydrated] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    dispatch({ type: 'hydrate', items: readStoredCart() });
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    }
  }, [isHydrated, state.items]);

  const value = useMemo<CartContextValue>(() => {
    const subtotal = state.items.reduce((total, item) => total + item.unitPrice * item.quantity, 0);

    return {
      items: state.items,
      count: state.items.reduce((total, item) => total + item.quantity, 0),
      subtotal,
      grandTotal: subtotal,
      isCartOpen,
      addItem: (item) => {
        dispatch({ type: 'add', item });
        setIsCartOpen(true);
      },
      updateQuantity: (lineId, quantity) => dispatch({ type: 'quantity', lineId, quantity }),
      removeItem: (lineId) => dispatch({ type: 'remove', lineId }),
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false)
    };
  }, [isCartOpen, state.items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used inside CartProvider.');
  }
  return context;
}
