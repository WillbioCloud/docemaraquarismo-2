import React, { Suspense, lazy, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Header, Footer } from './components/Layout';
import { PageTransition } from './components/PageTransition';
import { Store } from './store';
import './styles/main.css';
import Home from './pages/Home';

const Catalog = lazy(() => import('./pages/Commerce').then(m => ({ default: m.Catalog })));
const Detail = lazy(() => import('./pages/Commerce').then(m => ({ default: m.ProductDetails })));
const Cart = lazy(() => import('./pages/Commerce').then(m => ({ default: m.Cart })));
const Favorites = lazy(() => import('./pages/Commerce').then(m => ({ default: m.Favorites })));
const Checkout = lazy(() => import('./pages/Commerce').then(m => ({ default: m.Checkout })));
const Categories = lazy(() => import('./pages/Commerce').then(m => ({ default: m.Categories })));
const Category = lazy(() => import('./pages/Commerce').then(m => ({ default: m.CategoryRoute })));
const NotFound = lazy(() => import('./pages/Commerce').then(m => ({ default: m.NotFound })));
const Universe = lazy(() => import('./pages/Content').then(m => ({ default: m.Universe })));
const About = lazy(() => import('./pages/Content').then(m => ({ default: m.About })));
const Blog = lazy(() => import('./pages/Content').then(m => ({ default: m.Blog })));
const Article = lazy(() => import('./pages/Content').then(m => ({ default: m.Article })));
const Account = lazy(() => import('./pages/Content').then(m => ({ default: m.Account })));
const Contact = lazy(() => import('./pages/Content').then(m => ({ default: m.Contact })));

const categoryRoutes: Array<[string, string, string]> = [
  ['equipamentos', 'Equipamentos', 'Equipamentos'],
  ['corais', 'Corais', 'Corais'],
  ['anemonas', 'Anêmonas', 'Anêmonas'],
  ['peixes-marinhos', 'Peixes marinhos', 'Peixes marinhos'],
  ['invertebrados', 'Invertebrados', 'Invertebrados'],
  ['plantas', 'Plantas', 'Plantas'],
  ['alimentacao', 'Rações e alimentos', 'Rações e alimentos'],
  ['rochas-e-substrato', 'Rochas e substrato', 'Rochas e substrato'],
  ['aquarios', 'Aquários', 'Equipamentos'],
  ['tratamentos', 'Tratamentos', 'Equipamentos'],
];

function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title =
      (pathname === '/'
        ? 'Doce Mar Aquarismo'
        : pathname.split('/').filter(Boolean).join(' · ').replace(/-/g, ' ')) + ' — Um universo vivo';
  }, [pathname]);

  return (
    <>
      <Header />
      <PageTransition />
      <div key={pathname} className="route-view">
        <Suspense fallback={<div className="loading">MERGULHANDO...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/produtos" element={<Catalog />} />
            <Route path="/produtos/:slug" element={<Detail />} />
            <Route path="/busca" element={<Catalog title="Busca" />} />
            <Route path="/categorias" element={<Categories />} />
            <Route path="/categorias/:slug" element={<Category />} />
            <Route path="/agua-doce" element={<Universe />} />
            <Route path="/agua-salgada" element={<Universe salt />} />
            {categoryRoutes.map(([path, title, category]) => (
              <Route key={path} path={'/' + path} element={<Catalog title={title} category={category} />} />
            ))}
            <Route path="/ofertas" element={<Catalog title="Ofertas" />} />
            <Route path="/marcas" element={<Catalog title="Marcas" />} />
            <Route path="/marcas/:slug" element={<Catalog title="Marca" />} />
            <Route path="/carrinho" element={<Cart />} />
            <Route path="/favoritos" element={<Favorites />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/login" element={<Account />} />
            <Route path="/cadastro" element={<Account register />} />
            <Route path="/minha-conta/*" element={<Account />} />
            <Route path="/sobre" element={<About />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<Article />} />
            <Route path="/contato" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </div>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Store>
        <App />
      </Store>
    </BrowserRouter>
  </React.StrictMode>
);
