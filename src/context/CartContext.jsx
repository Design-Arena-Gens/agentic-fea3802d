'use client';
import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

const STORAGE_KEY = 'clothify-cart-v1';

function loadInitialState() {
  if (typeof window === 'undefined') return { items: [] };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { items: [] };
  } catch {
    return { items: [] };
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.find((i) => i.product.slug === action.product.slug);
      let items;
      if (existing) {
        items = state.items.map((i) => i.product.slug === action.product.slug ? { ...i, quantity: i.quantity + action.quantity } : i);
      } else {
        items = [...state.items, { product: action.product, quantity: action.quantity }];
      }
      return { ...state, items };
    }
    case 'REMOVE': {
      return { ...state, items: state.items.filter((i) => i.product.slug !== action.slug) };
    }
    case 'UPDATE_QTY': {
      const items = state.items.map((i) => i.product.slug === action.slug ? { ...i, quantity: action.quantity } : i);
      return { ...state, items };
    }
    case 'CLEAR': {
      return { items: [] };
    }
    case 'HYDRATE': {
      return action.state;
    }
    default:
      return state;
  }
}

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadInitialState);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }, [state]);

  const api = useMemo(() => ({
    items: state.items,
    addToCart: (product, quantity = 1) => dispatch({ type: 'ADD', product, quantity }),
    removeFromCart: (slug) => dispatch({ type: 'REMOVE', slug }),
    updateQuantity: (slug, quantity) => dispatch({ type: 'UPDATE_QTY', slug, quantity }),
    clearCart: () => dispatch({ type: 'CLEAR' }),
    count: () => state.items.reduce((sum, i) => sum + i.quantity, 0),
    subtotal: () => state.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  }), [state]);

  return (
    <CartContext.Provider value={api}>{children}</CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
