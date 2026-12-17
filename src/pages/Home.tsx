import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ShieldCheck, Truck, Headphones, Waves } from 'lucide-react';
import { categories, products } from '../data/catalog';
import { optimizedStill } from '../data/storeConfig';
import { ProductCard } from '../components/ProductCard';
import { HeroAquarium } from '../components/aquarium/HeroAquarium';

const SectionHead = ({
  eyebrow,
  title,
  desc,
  link,
  to,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
  link?: string;
  to?: string;
}) => (
  <div className="section-head">
    <div>
      <div className="eyebrow">
        <span></span>
        {eyebrow}
      </div>
      <h2>{title}</h2>
      {desc && <p>{desc}</p>}
    </div>
    {link && (
      <Link className="outline-link" to={to || '/produtos'}>
        {link}
        <ArrowUpRight size={16} />
      </Link>
    )}
  </div>
);

export default function Home() {
  const region = useRef<HTMLDivElement>(null);

  return (
    <main>
      <div className="aquarium-region" ref={region}>
        <HeroAquarium region={region} />
        <div className="benefits">
          <div className="container benefits-inner">
            <div>
              <Waves />
              <span>
                <b>Vitrine selecionada</b>
                <small>corais, peixes e equipamentos</small>
              </span>
            </div>
            <div>
              <ShieldCheck />
              <span>
                <b>Ficha técnica completa</b>
                <small>parâmetros para sua escolha</small>
              </span>
            </div>
            <div>
              <Truck />
              <span>
                <b>Pedido direto no WhatsApp</b>
                <small>atendimento rápido e humano</small>
              </span>
            </div>
            <div>
              <Headphones />
              <span>
                <b>Paixão por aquarismo</b>
                <small>suporte em cada descoberta</small>
              </span>
            </div>
          </div>
        </div>
        <div className="aquarium-tint">
          <section className="section container" id="explorar">
            <SectionHead
              eyebrow="ENCONTRE SEU ELEMENTO"
              title="Explore seu universo."
              desc="Cada detalhe importa na criação de um mundo extraordinário."
              link="Todas as categorias"
              to="/categorias"
            />
            <div className="category-grid">
              {categories.slice(0, 6).map((c, i) => (
                <Link
                  className={'category-card cat-' + i}
                  key={c.slug}
                  to={i < 2 ? '/' + c.slug : '/categorias/' + c.slug}
                  style={{
                    backgroundImage: `linear-gradient(180deg, transparent 25%, rgba(1,12,18,.9)), ${optimizedStill(c.image)}`,
                  }}
                >
                  <span className="cat-num">{c.number} / 06</span>
                  <div>
                    <small>EXPLORE</small>
                    <h3>{c.name}</h3>
                    <span className="round-arrow">
                      <ArrowUpRight size={19} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
        <section className="section featured">
          <div className="container">
            <SectionHead
              eyebrow="ESCOLHIDOS PARA VOCÊ"
              title="A vida está nos detalhes."
              desc="Destaques da vitrine com ficha técnica e disponibilidade atualizada."
              link="Ver todos os produtos"
            />
            <div className="products-grid">
              {products.filter(p => p.featured).map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
        <div className="aquarium-tint">
          <section className="section container worlds">
            <SectionHead
              eyebrow="ESCOLHA SEU CAMINHO"
              title="Dois mundos. Uma paixão."
              desc="Não importa o seu universo, existe sempre algo novo para descobrir."
            />
            <div className="world-grid">
              <Link
                to="/agua-doce"
                className="world"
                style={{
                  backgroundImage: `linear-gradient(90deg,rgba(0,16,19,.75),transparent),${optimizedStill('hero')}`,
                }}
              >
                <span>01 / UM MUNDO NATURAL</span>
                <h3>
                  Água<br />
                  <em>doce.</em>
                </h3>
                <p>Natureza em sua forma mais viva.</p>
                <b>
                  EXPLORAR UNIVERSO <ArrowUpRight size={16} />
                </b>
              </Link>
              <Link
                to="/agua-salgada"
                className="world"
                style={{
                  backgroundImage: `linear-gradient(90deg,rgba(0,16,30,.8),transparent),${optimizedStill('ocean')}`,
                }}
              >
                <span>02 / UM MAR DE POSSIBILIDADES</span>
                <h3>
                  Água<br />
                  <em>salgada.</em>
                </h3>
                <p>As cores e a imensidão do oceano.</p>
                <b>
                  EXPLORAR UNIVERSO <ArrowUpRight size={16} />
                </b>
              </Link>
            </div>
          </section>
        </div>
      </div>
      <section className="manifesto">
        <div className="manifesto-image" style={{ backgroundImage: optimizedStill('hero') }} />
        <div className="manifesto-copy">
          <div className="eyebrow">
            <span></span> MAIS QUE UM HOBBY
          </div>
          <h2>
            Um mundo inteiro<br />
            em <em>suas mãos.</em>
          </h2>
          <p>
            Observar a vida acontecer. Encontrar beleza nos detalhes. Criar um pequeno universo que transforma o seu espaço e a sua forma de ver o mundo.
          </p>
          <Link to="/sobre" className="text-link">
            CONHEÇA A DOCE MAR <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="section container journal">
        <SectionHead
          eyebrow="CONHECIMENTO QUE FLORESCE"
          title="Mergulhe no aquarismo."
          desc="Inspiração para acompanhar cada etapa da sua jornada."
          link="Explorar conteúdos"
          to="/blog"
        />
        <div className="journal-grid">
          {[
            'Como começar seu primeiro aquário',
            'Água doce ou salgada: por onde começar?',
            'O equilíbrio começa com a ciclagem',
          ].map((x, i) => (
            <Link to={'/blog/' + ['primeiro-aquario', 'agua-doce-ou-salgada', 'ciclagem'][i]} key={x}>
              <div
                style={{
                  backgroundImage: `linear-gradient(0deg,rgba(0,10,15,.3),transparent),${optimizedStill(i === 1 ? 'ocean' : 'hero')}`,
                }}
              />
              <small>GUIA DE AQUARISMO &nbsp; / &nbsp; LEITURA</small>
              <h3>
                {x} <ArrowUpRight size={19} />
              </h3>
            </Link>
          ))}
        </div>
      </section>
      <section className="newsletter">
        <div className="container newsletter-inner">
          <div>
            <div className="eyebrow">
              <span></span> FAÇA PARTE DESTE UNIVERSO
            </div>
            <h2>Continue explorando.</h2>
            <p>Acompanhe novidades, chegadas de corais e dicas da Doce Mar.</p>
          </div>
          <Link className="button primary" to="/produtos">
            Ver vitrine completa <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
