import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Instagram, MessageCircle } from 'lucide-react';
import { products } from '../data/catalog';
import { buildWhatsAppUrl, optimizedStill, storeConfig } from '../data/storeConfig';
import { ProductCard } from '../components/ProductCard';

export function Universe({ salt = false }: { salt?: boolean }) {
  const title = salt ? 'Água salgada' : 'Água doce';
  const filtered = products.filter(p => p.universe === (salt ? 'salgada' : 'doce') || p.universe === 'ambos');

  return (
    <>
      <section
        className="universe-hero"
        style={{
          backgroundImage: `linear-gradient(90deg,#03121dec 5%,transparent),${optimizedStill(salt ? 'ocean' : 'hero')}`,
        }}
      >
        <div className="container">
          <div className="eyebrow">
            <span></span> EXPLORE UM NOVO MUNDO
          </div>
          <h1>
            {title}
            <em>.</em>
          </h1>
          <p>
            {salt
              ? 'Corais, anêmonas, peixes marinhos, invertebrados e equipamentos selecionados para o seu reef.'
              : 'Plantas, equipamentos e cuidados para criar um pedaço da natureza vivo dentro de casa.'}
          </p>
          <Link className="button primary" to="/produtos">
            Ver vitrine completa <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="section container">
        <div className="section-head">
          <div>
            <div className="eyebrow">
              <span></span> SELEÇÃO {title.toUpperCase()}
            </div>
            <h2>Um universo de possibilidades.</h2>
            <p>Confira os itens disponíveis para {title.toLowerCase()} e fale conosco para validar compatibilidade.</p>
          </div>
        </div>
        <div className="products-grid">
          {filtered.slice(0, 8).map(p => (
            <ProductCard product={p} key={p.id} />
          ))}
        </div>
      </section>
    </>
  );
}

export function About() {
  return (
    <>
      <section
        className="universe-hero"
        style={{
          backgroundImage: `linear-gradient(90deg,#03121df5,transparent),${optimizedStill('hero')}`,
        }}
      >
        <div className="container">
          <div className="eyebrow">
            <span></span> SOBRE A DOCE MAR
          </div>
          <h1>
            Um universo vivo<br />
            <em>dentro de casa.</em>
          </h1>
          <p>A beleza da vida está nos detalhes. E cada aquário é um mundo esperando para ser descoberto.</p>
          <Link className="button primary" to="/produtos">
            Explore esse universo <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="section container prose">
        <div className="eyebrow">
          <span></span> NOSSA INSPIRAÇÃO
        </div>
        <h2>
          Mais do que observar.<br />É sentir a vida acontecer.
        </h2>
        <p>
          A Doce Mar Aquarismo conecta aquaristas iniciantes e experientes a corais, anêmonas, peixes, invertebrados, plantas e equipamentos selecionados com transparência técnica e atendimento próximo.
        </p>
        <Link to="/contato" className="text-link">
          FALAR COM A DOCE MAR <ArrowRight size={16} />
        </Link>
      </section>
    </>
  );
}

const articles = [
  ['primeiro-aquario', 'Como começar seu primeiro aquário'],
  ['agua-doce-ou-salgada', 'Água doce ou salgada: por onde começar?'],
  ['ciclagem', 'O equilíbrio começa com a ciclagem'],
];

export function Blog() {
  return (
    <main className="container simple-page">
      <div className="eyebrow">
        <span></span> CONHECIMENTO QUE FLORESCE
      </div>
      <h1>
        Mergulhe no aquarismo<span>.</span>
      </h1>
      <p>Guias práticos para acompanhar cada etapa da sua jornada.</p>
      <div className="journal-grid">
        {articles.map(([slug, title], i) => (
          <Link to={'/blog/' + slug} key={slug}>
            <div style={{ backgroundImage: optimizedStill(i === 1 ? 'ocean' : 'hero') }} />
            <small>GUIA DE AQUARISMO</small>
            <h3>
              {title} <ArrowUpRight size={19} />
            </h3>
          </Link>
        ))}
      </div>
    </main>
  );
}

export function Article() {
  const { slug } = useParams();
  const item = articles.find(x => x[0] === slug);
  return (
    <main className="container simple-page prose">
      <div className="eyebrow">
        <span></span> GUIA DE AQUARISMO
      </div>
      <h1>
        {item?.[1] || 'Conteúdo'}
        <span>.</span>
      </h1>
      <p>
        Planejar é o primeiro passo para criar um ambiente aquático saudável. Avalie o volume do aquário, a iluminação, a circulação e a compatibilidade entre espécies antes de introduzir novos animais.
      </p>
      <p>
        Ficou com alguma dúvida sobre parâmetros, ciclagem ou escolha de corais e peixes? Nossa equipe pode ajudar você a montar a combinação ideal.
      </p>
      <Link className="text-link" to="/blog">
        VOLTAR AOS CONTEÚDOS <ArrowRight size={16} />
      </Link>
    </main>
  );
}

export function Account({ register = false }: { register?: boolean }) {
  return (
    <main className="container simple-page narrow">
      <div className="eyebrow">
        <span></span> ATENDIMENTO DIRETO
      </div>
      <h1>
        {register ? 'Faça seu pedido sem cadastro' : 'Pedidos rápidos no WhatsApp'}
        <span>.</span>
      </h1>
      <div className="form-panel">
        <p>
          Você não precisa criar conta nem senha para comprar na Doce Mar. Monte sua seleção no carrinho e envie direto para o nosso WhatsApp.
        </p>
        <Link className="button primary" to="/produtos">
          Explorar vitrine <ArrowRight size={17} />
        </Link>
      </div>
    </main>
  );
}

export function Contact() {
  const [message, setMessage] = useState('');
  const directWa = buildWhatsAppUrl(
    message.trim() || 'Olá, Doce Mar Aquarismo! Gostaria de tirar uma dúvida sobre a vitrine.'
  );

  return (
    <main className="container simple-page narrow">
      <div className="eyebrow">
        <span></span> ESTAMOS AQUI
      </div>
      <h1>
        Vamos conversar<span>.</span>
      </h1>
      <p>Tire dúvidas sobre espécies, disponibilidade, reservas sob encomenda ou envio.</p>

      <div className="contact-cards">
        <a
          href={storeConfig.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card"
        >
          <Instagram size={22} />
          <div>
            <strong>Instagram</strong>
            <span>{storeConfig.instagramHandle}</span>
          </div>
          <ArrowUpRight size={18} />
        </a>
        {directWa && (
          <a href={directWa} target="_blank" rel="noopener noreferrer" className="contact-card">
            <MessageCircle size={22} />
            <div>
              <strong>WhatsApp da loja</strong>
              <span>Atendimento direto para pedidos e dúvidas</span>
            </div>
            <ArrowUpRight size={18} />
          </a>
        )}
      </div>

      <form
        className="form-panel"
        onSubmit={e => {
          e.preventDefault();
          if (directWa) window.open(directWa, '_blank', 'noopener,noreferrer');
          else window.open(storeConfig.instagramUrl, '_blank', 'noopener,noreferrer');
        }}
      >
        <h2>Envie uma mensagem rápida</h2>
        <label>
          Como podemos ajudar?
          <input
            value={message}
            onChange={e => setMessage(e.target.value)}
            placeholder="Ex.: Quero saber sobre corais LPS fáceis para aquário de 120L..."
          />
        </label>
        <button type="submit" className="button primary">
          <MessageCircle size={18} /> {directWa ? 'Abrir no WhatsApp' : 'Chamar no Instagram'}
        </button>
      </form>
    </main>
  );
}
