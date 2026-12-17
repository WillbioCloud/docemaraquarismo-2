import { useState } from 'react';
import { Heart, Plus, Check, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { money, type Product } from '../data/catalog';
import { useStore } from '../store';

export function ProductArt({ type }: { type: string }) {
  return (
    <div className={'product-art ' + type}>
      <div className="product-object">
        <span>{type === 'food' ? 'TROPICAL' : type === 'bottle' ? 'AQUA' : type === 'filter' ? 'AQUA FLOW' : 'DOCE MAR'}</span>
        <small>{type === 'food' ? 'NUTRITION' : type === 'bottle' ? 'CARE' : 'AQUARISMO'}</small>
      </div>
    </div>
  );
}

export function ProductCard({ product: p }: { product: Product }) {
  const { add, toggle, favorites } = useStore();
  const [justAdded, setJustAdded] = useState(false);
  const isFav = favorites.includes(p.id);
  const stockLabel =
    p.stock === 1
      ? 'Última unidade!'
      : p.stock && p.stock <= 3
        ? `Últimas ${p.stock} unidades`
        : 'Pronta entrega';

  const handleAdd = () => {
    add(p.id);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 850);
  };

  return (
    <article className="product-card">
      <div className="product-image">
        <Link to={'/produtos/' + p.id} aria-label={'Ver ' + p.name}>
          {p.imageUrl ? (
            <img src={p.imageUrl} alt={p.name} loading="lazy" className="product-photo" />
          ) : (
            <ProductArt type={p.image} />
          )}
        </Link>
        {p.oldPrice ? (
          <span className="sale">OFERTA</span>
        ) : p.isNew ? (
          <span className="sale badge-new">NOVO</span>
        ) : null}
        <button
          type="button"
          className={'favorite ' + (isFav ? 'active' : '')}
          onClick={() => toggle(p.id)}
          aria-label={isFav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        >
          <Heart size={18} fill={isFav ? 'currentColor' : 'none'} />
        </button>
        <Link className="product-view" to={'/produtos/' + p.id}>
          VER FICHA <ArrowUpRight size={15} />
        </Link>
      </div>
      <div className="product-info">
        <span className="product-brand">{p.category}</span>
        <Link className="product-name" to={'/produtos/' + p.id}>
          {p.name}
          {p.scientificName && <em className="product-sci">{p.scientificName}</em>}
        </Link>
        <div className="product-bottom">
          <div>
            {p.oldPrice && <del>{money(p.oldPrice)}</del>}
            <strong>{money(p.price)}</strong>
            <small className={p.stock === 1 ? 'stock-low' : undefined}>{stockLabel}</small>
          </div>
          <button
            type="button"
            className={'add' + (justAdded ? ' added' : '')}
            aria-label={'Adicionar ' + p.name + ' ao pedido'}
            onClick={handleAdd}
          >
            {justAdded ? <Check size={19} /> : <Plus size={19} />}
          </button>
        </div>
      </div>
    </article>
  );
}
