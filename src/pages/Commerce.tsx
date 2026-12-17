import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, Minus, Plus, Trash2, Search, Heart, MessageCircle, Copy, Check } from 'lucide-react';
import { categories, money, products } from '../data/catalog';
import {
  buildOrderMessage,
  buildProductQuestionMessage,
  buildWhatsAppUrl,
  optimizedStill,
  storeConfig,
} from '../data/storeConfig';
import { ProductArt, ProductCard } from '../components/ProductCard';
import { useStore } from '../store';

export function Catalog({ title = 'Produtos', category }: { title?: string; category?: string }) {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const filter = params.get('categoria') || category || '';
  const sort = params.get('ordem') || 'relevancia';

  const set = (k: string, v: string) => {
    const n = new URLSearchParams(params);
    if (v) n.set(k, v);
    else n.delete(k);
    setParams(n);
  };

  const result = useMemo(() => {
    const query = q.trim().toLowerCase();
    const list = products.filter(p => {
      if (title === 'Ofertas' && !p.oldPrice) return false;
      if (filter && p.category.toLowerCase() !== filter.toLowerCase()) return false;
      if (query) {
        const hay = `${p.name} ${p.scientificName || ''} ${p.brand} ${p.category} ${p.description}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
    if (sort === 'menor') return [...list].sort((a, b) => a.price - b.price);
    if (sort === 'maior') return [...list].sort((a, b) => b.price - a.price);
    if (sort === 'novidades') return [...list].sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
    return list;
  }, [q, filter, sort, title]);

  const availableCategories = useMemo(
    () => Array.from(new Set(products.map(p => p.category))),
    []
  );

  return (
    <>
      <section
        className="page-hero"
        style={{
          backgroundImage: `linear-gradient(90deg,#03121def,#03121d55),${optimizedStill('ocean')}`,
        }}
      >
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">INÍCIO</Link> / {title.toUpperCase()}
          </div>
          <h1>
            {title}
            <em>.</em>
          </h1>
          <p>Corais, peixes, invertebrados, plantas e equipamentos com ficha técnica e atendimento direto.</p>
          <div className="catalog-search">
            <Search size={18} />
            <input
              value={q}
              onChange={e => set('q', e.target.value)}
              placeholder="Busque por espécie, nome científico, marca..."
              aria-label="Buscar produtos"
            />
          </div>
        </div>
      </section>
      <section className="container catalog">
        <aside>
          <div className="filter-title">
            FILTROS <button type="button" onClick={() => setParams({})}>Limpar</button>
          </div>
          <h4>Categoria</h4>
          {availableCategories.map(c => (
            <label className="check" key={c}>
              <input
                type="checkbox"
                checked={filter.toLowerCase() === c.toLowerCase()}
                onChange={() => set('categoria', filter.toLowerCase() === c.toLowerCase() ? '' : c)}
              />
              {c}
            </label>
          ))}
          <h4>Atendimento</h4>
          <p className="muted">
            Monte seu pedido no carrinho e finalize direto no WhatsApp com a equipe da Doce Mar.
          </p>
        </aside>
        <div className="catalog-main">
          <div className="catalog-toolbar">
            <div>
              <span>EXPLORE A VITRINE</span>
              <h2>
                {filter || 'Todos os produtos'} <small>({result.length})</small>
              </h2>
            </div>
            <label>
              Ordenar por
              <select value={sort} onChange={e => set('ordem', e.target.value)}>
                <option value="relevancia">Relevância</option>
                <option value="novidades">Novidades</option>
                <option value="menor">Menor preço</option>
                <option value="maior">Maior preço</option>
              </select>
            </label>
          </div>
          <div className="products-grid catalog-grid">
            {result.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          {!result.length && (
            <div className="empty">
              <Search />
              <h2>Nenhum produto encontrado.</h2>
              <p>Tente outra busca ou remova os filtros.</p>
              <button type="button" className="button primary" onClick={() => setParams({})}>
                Limpar filtros
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export function ProductDetails() {
  const { slug } = useParams();
  const p = products.find(x => x.id === slug);
  const { add, toggle, favorites } = useStore();
  const [justAdded, setJustAdded] = useState(false);
  if (!p) return <NotFound />;

  const isFav = favorites.includes(p.id);
  const waQuestionUrl = buildWhatsAppUrl(buildProductQuestionMessage(p.name, money(p.price)));
  const stockLabel =
    p.stock === 1
      ? 'Última unidade disponível'
      : p.stock && p.stock <= 3
        ? `Últimas ${p.stock} unidades`
        : 'Pronta entrega · consulte envio';

  return (
    <main className="container detail">
      <div className="breadcrumb">
        <Link to="/">INÍCIO</Link> / <Link to="/produtos">PRODUTOS</Link> / {p.name.toUpperCase()}
      </div>
      <div className="detail-grid">
        <div className="detail-image">
          {p.imageUrl ? (
            <img src={p.imageUrl} alt={p.name} className="product-photo" />
          ) : (
            <ProductArt type={p.image} />
          )}
          <span>{p.imageUrl ? 'FOTO DA ESPÉCIE / PRODUTO' : 'IMAGEM DE REFERÊNCIA'}</span>
        </div>
        <div>
          <div className="eyebrow">
            <span></span> {p.category.toUpperCase()}
          </div>
          <h1>{p.name}</h1>
          {p.scientificName && <p className="detail-sci">{p.scientificName}</p>}
          <p className="muted">
            {p.brand} · {stockLabel}
          </p>
          <p className="detail-price">{money(p.price)}</p>
          <p className="detail-description">{p.description}</p>
          <div className="detail-actions">
            <button
              type="button"
              className={'button primary' + (justAdded ? ' btn-added' : '')}
              onClick={() => {
                add(p.id);
                setJustAdded(true);
                window.setTimeout(() => setJustAdded(false), 950);
              }}
            >
              {justAdded ? (
                <>Adicionado ao pedido <Check size={18} /></>
              ) : (
                <>Adicionar ao pedido <Plus size={18} /></>
              )}
            </button>
            <button
              type="button"
              className="icon-outline"
              onClick={() => toggle(p.id)}
              aria-label={isFav ? 'Remover dos favoritos' : 'Favoritar'}
            >
              <Heart fill={isFav ? 'currentColor' : 'none'} />
            </button>
          </div>
          <div className="detail-links">
            {waQuestionUrl ? (
              <a href={waQuestionUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                <MessageCircle size={16} /> DÚVIDA? CHAMA NO WHATSAPP
              </a>
            ) : (
              <Link className="text-link" to="/contato">
                <MessageCircle size={16} /> TIRAR DÚVIDA COM A LOJA
              </Link>
            )}
            <Link className="text-link" to="/carrinho">
              VER MEU PEDIDO <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>

      {p.specs && Object.keys(p.specs).length > 0 && (
        <div className="detail-extra">
          <h2>Ficha técnica</h2>
          <dl className="specs-grid">
            {Object.entries(p.specs).map(([k, v]) => (
              <div key={k} className="spec-item">
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      <h2>Continue explorando.</h2>
      <div className="products-grid">
        {products
          .filter(x => x.id !== p.id)
          .slice(0, 4)
          .map(x => (
            <ProductCard key={x.id} product={x} />
          ))}
      </div>
    </main>
  );
}

export function Cart() {
  const { cart, change } = useStore();
  const [removingId, setRemovingId] = useState<string | null>(null);
  const items = products.filter(p => cart[p.id]);
  const total = items.reduce((s, p) => s + p.price * cart[p.id], 0);

  const removeWithMotion = (id: string) => {
    setRemovingId(id);
    window.setTimeout(() => {
      change(id, 0);
      setRemovingId(curr => (curr === id ? null : curr));
    }, 240);
  };

  return (
    <main className="container simple-page">
      <div className="eyebrow">
        <span></span> SUA SELEÇÃO
      </div>
      <h1>
        Seu pedido<span>.</span>
      </h1>
      {items.length ? (
        <div className="cart-layout">
          <div>
            {items.map((p, idx) => (
              <div
                className={'cart-item' + (removingId === p.id ? ' removing' : '')}
                style={{ animationDelay: `${idx * 45}ms` }}
                key={p.id}
              >
                <Link to={'/produtos/' + p.id}>
                  {p.imageUrl ? (
                    <img src={p.imageUrl} alt={p.name} className="product-photo" />
                  ) : (
                    <ProductArt type={p.image} />
                  )}
                </Link>
                <div>
                  <small>{p.category}</small>
                  <h3>{p.name}</h3>
                  <strong>{money(p.price)}</strong>
                </div>
                <div className="quantity">
                  <button
                    type="button"
                    aria-label="Diminuir quantidade"
                    onClick={() => (cart[p.id] <= 1 ? removeWithMotion(p.id) : change(p.id, cart[p.id] - 1))}
                  >
                    <Minus size={15} />
                  </button>
                  <span key={cart[p.id]} className="qty-pop">{cart[p.id]}</span>
                  <button type="button" aria-label="Aumentar quantidade" onClick={() => change(p.id, cart[p.id] + 1)}>
                    <Plus size={15} />
                  </button>
                </div>
                <button type="button" className="plain" aria-label="Remover" onClick={() => removeWithMotion(p.id)}>
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
          <aside className="summary">
            <h2>Resumo do pedido</h2>
            <p>
              Subtotal <strong>{money(total)}</strong>
            </p>
            <p>
              Entrega <span>Combinar no WhatsApp</span>
            </p>
            <hr />
            <p>
              Total estimado <strong>{money(total)}</strong>
            </p>
            <Link className="button primary" to="/checkout">
              Finalizar no WhatsApp <ArrowRight size={17} />
            </Link>
            <small>Confirmamos disponibilidade, frete e pagamento direto com você.</small>
          </aside>
        </div>
      ) : (
        <div className="empty">
          <h2>Seu pedido está vazio.</h2>
          <p>Escolha espécies ou equipamentos na vitrine para montar seu pedido.</p>
          <Link className="button primary" to="/produtos">
            Explorar produtos <ArrowRight size={17} />
          </Link>
        </div>
      )}
    </main>
  );
}

export function Favorites() {
  const { favorites } = useStore();
  return (
    <main className="container simple-page">
      <div className="eyebrow">
        <span></span> SUA COLEÇÃO
      </div>
      <h1>
        Favoritos<span>.</span>
      </h1>
      {favorites.length ? (
        <div className="products-grid">
          {products
            .filter(p => favorites.includes(p.id))
            .map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
        </div>
      ) : (
        <div className="empty">
          <Heart />
          <h2>Seus favoritos estão esperando.</h2>
          <p>Salve aqui as espécies e equipamentos que chamaram sua atenção.</p>
          <Link className="button primary" to="/produtos">
            Explorar produtos <ArrowRight size={17} />
          </Link>
        </div>
      )}
    </main>
  );
}

export function Checkout() {
  const { cart, clear } = useStore();
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [delivery, setDelivery] = useState('Retirada na loja');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const items = products.filter(p => cart[p.id]);
  const total = items.reduce((s, p) => s + p.price * cart[p.id], 0);

  const orderSummary = useMemo(
    () =>
      buildOrderMessage(
        items.map(p => ({ name: p.name, qty: cart[p.id], subtotal: money(p.price * cart[p.id]) })),
        money(total),
        { name, city, delivery, notes }
      ),
    [items, cart, total, name, city, delivery, notes]
  );

  const waUrl = buildWhatsAppUrl(orderSummary);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(orderSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (!items.length && !sent) {
    return (
      <main className="container simple-page narrow empty">
        <div className="eyebrow">
          <span></span> FINALIZAÇÃO
        </div>
        <h1>
          Seu pedido está vazio<span>.</span>
        </h1>
        <p>Adicione itens na vitrine antes de enviar seu pedido para a loja.</p>
        <Link className="button primary" to="/produtos">
          Explorar vitrine <ArrowRight size={17} />
        </Link>
      </main>
    );
  }

  return (
    <main className="container simple-page narrow">
      <div className="eyebrow">
        <span></span> PEDIDO VIA WHATSAPP
      </div>
      <h1>
        Finalizar pedido<span>.</span>
      </h1>
      {sent ? (
        <div className="empty">
          <h2>Pedido preparado para envio.</h2>
          <p>
            Caso a janela do WhatsApp não tenha aberto automaticamente, você pode copiar o resumo abaixo ou chamar no Instagram {storeConfig.instagramHandle}.
          </p>
          <Link className="button primary" to="/produtos">
            Voltar à vitrine
          </Link>
        </div>
      ) : (
        <form
          className="form-panel"
          onSubmit={e => {
            e.preventDefault();
            if (waUrl) {
              window.open(waUrl, '_blank', 'noopener,noreferrer');
              clear();
              setSent(true);
            } else {
              handleCopy();
            }
          }}
        >
          <h2>Seus dados para atendimento</h2>
          <p>
            Seu resumo com {items.length} {items.length === 1 ? 'item' : 'itens'} ({money(total)}) será enviado diretamente para a equipe da Doce Mar confirmar estoque, embalagem e envio.
          </p>
          <label>
            Seu nome
            <input required value={name} onChange={e => setName(e.target.value)} placeholder="Como podemos te chamar?" />
          </label>
          <label>
            Cidade / CEP
            <input required value={city} onChange={e => setCity(e.target.value)} placeholder="Ex.: Goiânia - GO ou 74000-000" />
          </label>
          <label>
            Preferência de recebimento
            <select value={delivery} onChange={e => setDelivery(e.target.value)}>
              <option value="Retirada na loja">Retirada na loja</option>
              <option value="Entrega local">Entrega local</option>
              <option value="Envio / transportadora">Envio / transportadora</option>
            </select>
          </label>
          <label>
            Observações (opcional)
            <input
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Ex.: tamanho do aquário, melhor horário para contato..."
            />
          </label>
          <div className="checkout-actions">
            {waUrl ? (
              <button type="submit" className="button primary">
                <MessageCircle size={18} /> Enviar pedido no WhatsApp
              </button>
            ) : (
              <button type="button" className="button primary" onClick={handleCopy}>
                {copied ? <Check size={18} /> : <Copy size={18} />}
                {copied ? 'Resumo copiado!' : 'Copiar resumo do pedido'}
              </button>
            )}
            <button type="button" className="outline-link" onClick={handleCopy}>
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? 'Copiado' : 'Copiar texto'}
            </button>
          </div>
          {!waUrl && (
            <p className="muted">
              Configure <code>VITE_WHATSAPP_NUMBER</code> na Vercel para abrir o WhatsApp automaticamente, ou envie o resumo copiado para{' '}
              <a href={storeConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-accent">
                {storeConfig.instagramHandle}
              </a>.
            </p>
          )}
        </form>
      )}
    </main>
  );
}

export function Categories() {
  return (
    <main className="container simple-page">
      <div className="eyebrow">
        <span></span> ENCONTRE SEU ELEMENTO
      </div>
      <h1>
        Explore categorias<span>.</span>
      </h1>
      <div className="category-grid">
        {categories.map((c, i) => (
          <Link
            className={'category-card cat-' + (i % 6)}
            to={i < 2 ? '/' + c.slug : '/categorias/' + c.slug}
            key={c.slug}
            style={{
              backgroundImage: `linear-gradient(0deg,#03121d,transparent),${optimizedStill(c.image)}`,
            }}
          >
            <span className="cat-num">{c.number}</span>
            <div>
              <small>EXPLORE</small>
              <h3>{c.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}

export function CategoryRoute() {
  const { slug } = useParams();
  const c = categories.find(x => x.slug === slug);
  return <Catalog title={c?.name || 'Categorias'} category={c?.name} />;
}

export function NotFound() {
  return (
    <main className="container simple-page empty">
      <div className="eyebrow">
        <span></span> 404 / ÁGUAS DESCONHECIDAS
      </div>
      <h1>
        Essa página se perdeu no mar<span>.</span>
      </h1>
      <p>Vamos encontrar um novo caminho?</p>
      <Link className="button primary" to="/">
        Voltar ao início <ArrowRight size={17} />
      </Link>
    </main>
  );
}
