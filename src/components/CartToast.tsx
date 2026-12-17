import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, X } from 'lucide-react';
import { products } from '../data/catalog';
import { useStore } from '../store';

export function CartToast() {
  const { lastAdded, cart, dismissToast } = useStore();

  useEffect(() => {
    if (!lastAdded) return;
    const t = window.setTimeout(dismissToast, 2800);
    return () => window.clearTimeout(t);
  }, [lastAdded, dismissToast]);

  if (!lastAdded) return null;
  const product = products.find(p => p.id === lastAdded.id);
  if (!product) return null;

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <div key={lastAdded.ts} className="cart-toast" role="status" aria-live="polite">
      <span className="cart-toast-icon" aria-hidden="true">
        <Check size={16} />
      </span>
      <div className="cart-toast-body">
        <strong>{product.name}</strong>
        <small>Adicionado ao pedido ({totalItems} {totalItems === 1 ? 'item' : 'itens'})</small>
      </div>
      <Link to="/carrinho" className="cart-toast-link" onClick={dismissToast}>
        Ver <ArrowRight size={14} />
      </Link>
      <button type="button" className="cart-toast-close" onClick={dismissToast} aria-label="Fechar aviso">
        <X size={14} />
      </button>
    </div>
  );
}
