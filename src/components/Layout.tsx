import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, Heart, ShoppingBag, Menu, X, MessageCircle, Instagram } from 'lucide-react';
import { useStore } from '../store';
import { buildWhatsAppUrl, storeConfig } from '../data/storeConfig';
import { CartToast } from './CartToast';

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Doce Mar Aquarismo, início">
      <span className="logo-mark"><i></i><i></i><i></i></span>
      <span><b>DOCE MAR</b><small>AQUARISMO</small></span>
    </Link>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState('');
  const [bumping, setBumping] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const nav = useNavigate();
  const { cart, favorites, cartPulse } = useStore();

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  useEffect(() => {
    if (!cartPulse) return;
    setBumping(true);
    const t = window.setTimeout(() => setBumping(false), 520);
    return () => window.clearTimeout(t);
  }, [cartPulse]);

  useEffect(() => {
    if (!search) return;
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearch(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onKey);
    };
  }, [search]);

  const count = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <header className={'header header-enter ' + (scrolled ? 'scrolled' : '')}>
      <div className="header-inner">
        <Logo />
        <nav className={menu ? 'nav open' : 'nav'} aria-label="Navegação principal">
          {[
            ['Início', '/'],
            ['Produtos', '/produtos'],
            ['Água doce', '/agua-doce'],
            ['Água salgada', '/agua-salgada'],
            ['Equipamentos', '/equipamentos'],
            ['Contato', '/contato'],
          ].map(([n, l]) => (
            <NavLink key={l} onClick={() => setMenu(false)} to={l} end={l === '/'}>
              {n}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <button
            type="button"
            className={search ? 'is-active' : undefined}
            aria-label={search ? 'Fechar busca' : 'Pesquisar'}
            aria-expanded={search}
            onClick={() => setSearch(s => !s)}
          >
            {search ? <X size={19} /> : <Search size={20} />}
          </button>
          <Link className="desktop-action" aria-label={`Favoritos, ${favorites.length} itens`} to="/favoritos">
            <Heart size={19} />
            {favorites.length > 0 && <em>{favorites.length}</em>}
          </Link>
          <Link
            className={'cart-btn' + (bumping ? ' cart-bump' : '')}
            aria-label={`Pedido, ${count} itens`}
            to="/carrinho"
          >
            <ShoppingBag size={19} />
            {count > 0 && <em key={count}>{count}</em>}
          </Link>
          <button
            type="button"
            className="menu-button"
            aria-label={menu ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <form
        className={'search-bar' + (search ? ' open' : '')}
        aria-hidden={!search}
        onSubmit={e => {
          e.preventDefault();
          nav('/busca?q=' + encodeURIComponent(q));
          setSearch(false);
        }}
      >
        <Search size={19} />
        <input
          ref={inputRef}
          tabIndex={search ? 0 : -1}
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Busque por corais, peixes, marcas..."
          aria-label="Pesquisar produtos"
        />
        <button type="submit" tabIndex={search ? 0 : -1}>
          Buscar <ArrowRight size={17} />
        </button>
      </form>
    </header>
  );
}

export function Footer() {
  const waUrl = buildWhatsAppUrl('Olá, Doce Mar Aquarismo! Vim pelo site e gostaria de falar com a loja.');

  return (
    <>
      <footer>
        <div className="footer-top container">
          <div>
            <Logo />
            <p>
              Um universo vivo, feito para quem<br />
              ama a vida em cada detalhe.
            </p>
          </div>
          <div>
            <h4>EXPLORE</h4>
            <Link to="/produtos">Todos os produtos</Link>
            <Link to="/agua-doce">Água doce</Link>
            <Link to="/agua-salgada">Água salgada</Link>
            <Link to="/categorias">Categorias</Link>
          </div>
          <div>
            <h4>DOCE MAR</h4>
            <Link to="/sobre">Sobre nós</Link>
            <Link to="/blog">Conteúdos</Link>
            <Link to="/contato">Contato</Link>
          </div>
          <div>
            <h4>SEU PEDIDO</h4>
            <Link to="/carrinho">Meu pedido</Link>
            <Link to="/favoritos">Favoritos</Link>
            <a href={storeConfig.instagramUrl} target="_blank" rel="noopener noreferrer">
              Instagram {storeConfig.instagramHandle}
            </a>
          </div>
          <div className="footer-note">
            <h4>ATENDIMENTO</h4>
            <p>Dúvidas sobre espécies, compatibilidade ou envio? Fale direto com a loja.</p>
            {waUrl ? (
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                Chamar no WhatsApp <ArrowRight size={15} />
              </a>
            ) : (
              <Link to="/contato" className="text-link">
                Falar com a Doce Mar <ArrowRight size={15} />
              </Link>
            )}
          </div>
        </div>
        <div className="footer-bottom container">
          <span>© {new Date().getFullYear()} DOCE MAR AQUARISMO</span>
          <a href={storeConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="footer-social">
            <Instagram size={13} /> {storeConfig.instagramHandle}
          </a>
          <span>FEITO PARA QUEM AMA A VIDA.</span>
        </div>
      </footer>
      <CartToast />
      {waUrl && (
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="floating-wa"
          aria-label="Falar com a Doce Mar no WhatsApp"
        >
          <MessageCircle size={22} />
          <span>WhatsApp</span>
        </a>
      )}
    </>
  );
}
