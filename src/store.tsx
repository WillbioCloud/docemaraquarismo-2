import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

type LastAdded = { id: string; ts: number };
type State = {
  cart: Record<string, number>;
  favorites: string[];
  cartPulse: number;
  lastAdded: LastAdded | null;
  add: (id: string) => void;
  change: (id: string, n: number) => void;
  toggle: (id: string) => void;
  clear: () => void;
  dismissToast: () => void;
};

const C = createContext<State | null>(null);

export function Store({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Record<string, number>>(() => {
    try {
      return JSON.parse(localStorage.getItem('dm-cart') || '{}');
    } catch {
      return {};
    }
  });
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('dm-favorites') || '[]');
    } catch {
      return [];
    }
  });
  const [cartPulse, setCartPulse] = useState(0);
  const [lastAdded, setLastAdded] = useState<LastAdded | null>(null);

  useEffect(() => localStorage.setItem('dm-cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('dm-favorites', JSON.stringify(favorites)), [favorites]);

  const add = useCallback((id: string) => {
    setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 }));
    setCartPulse(n => n + 1);
    setLastAdded({ id, ts: Date.now() });
  }, []);

  const change = useCallback((id: string, n: number) => {
    setCart(c => {
      const next = { ...c };
      if (n <= 0) delete next[id];
      else next[id] = n;
      return next;
    });
  }, []);

  const toggle = useCallback((id: string) => {
    setFavorites(f => (f.includes(id) ? f.filter(x => x !== id) : [...f, id]));
  }, []);

  const clear = useCallback(() => setCart({}), []);
  const dismissToast = useCallback(() => setLastAdded(null), []);

  return (
    <C.Provider value={{ cart, favorites, cartPulse, lastAdded, add, change, toggle, clear, dismissToast }}>
      {children}
    </C.Provider>
  );
}

export function useStore() {
  const s = useContext(C);
  if (!s) throw Error('Store missing');
  return s;
}
