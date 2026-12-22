import { Icon, type IconName } from './Icon';
import { SectionTag } from './SectionTag';

const pillars: Array<{ icon: IconName; index: string; title: string; text: string }> = [
  {
    icon: 'layers',
    index: '01',
    title: 'Producto completo',
    text: 'Pienso en la experiencia, la arquitectura y los datos como partes de lo mismo.',
  },
  {
    icon: 'terminal',
    index: '02',
    title: 'Código legible',
    text: 'Prefiero soluciones claras y mantenibles antes que atajos difíciles de heredar.',
  },
  {
    icon: 'orbit',
    index: '03',
    title: 'Aprendizaje constante',
    text: 'De DAM a Ciencia de Datos Aplicada: cada nuevo campo me da otra forma de mirar un problema.',
  },
];

const profileRows = [
  ['Nombre', 'Luis Ruiz Caracuel'],
  ['Alias', 'LoXewyX'],
  ['Rol', 'Full-Stack Junior'],
  ['Base', 'España · Remoto'],
  ['Estudios', 'Ciencia de Datos Aplicada · UOC'],
  ['Foco', 'Web · Android · Datos'],
];

function OperatorCard() {
  return (
    <aside class="id-card" data-reveal aria-label="Ficha de perfil del operador">
      <div class="id-card__bar">
        <span>PERFIL / OPERADOR</span>
        <span>ID LR-2026</span>
      </div>

      <div class="id-card__visual" data-parallax="0.035">
        <div class="id-card__frame">
          <img
            class="id-card__portrait"
            src="/img/operator.webp"
            alt="Retrato holográfico de un operador joven con sudadera, dibujado con líneas cian y violeta sobre fondo azul oscuro"
            width="860"
            height="860"
            loading="lazy"
            decoding="async"
          />
          <span class="id-card__shade" aria-hidden="true" />
          <span class="id-card__scan" aria-hidden="true" />
          <span class="id-card__corner id-card__corner--tl" aria-hidden="true" />
          <span class="id-card__corner id-card__corner--tr" aria-hidden="true" />
          <span class="id-card__corner id-card__corner--bl" aria-hidden="true" />
          <span class="id-card__corner id-card__corner--br" aria-hidden="true" />
          <div class="id-card__overlay">
            <span class="id-card__tag">
              <span class="status-dot" aria-hidden="true" />
              Operador en línea
            </span>
            <span class="id-card__id">LR-2026</span>
          </div>
        </div>
      </div>

      <dl class="id-card__data">
        {profileRows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <div class="id-card__net" aria-label="Red del nodo">
        <div>
          <span>IP</span>
          <b>10.41.156.7</b>
        </div>
        <div>
          <span>SUBRED</span>
          <b>/26</b>
        </div>
        <div>
          <span>LATENCIA</span>
          <b>12 ms</b>
        </div>
      </div>

      <div class="id-card__status">
        <span class="status-dot" aria-hidden="true" />
        <span>ESTADO: DISPONIBLE</span>
        <span class="id-card__status-end">ONLINE</span>
      </div>
    </aside>
  );
}

export function About() {
  return (
    <section id="perfil" class="section about" aria-labelledby="about-title">
      <div class="container">
        <div class="section-heading about__heading" data-reveal>
          <SectionTag index="01" label="Perfil" />
          <h2 id="about-title" class="section-title">
            Del código al <span class="accent-text">espacio digital.</span>
          </h2>
        </div>

        <div class="about__grid">
          <OperatorCard />

          <div class="about__content" data-reveal style={{ transitionDelay: '110ms' }}>
            <p class="about__lead">
              Soy Luis, desarrollador full-stack junior. Disfruto convirtiendo problemas complejos
              en productos claros, rápidos y fáciles de usar.
            </p>
            <p class="about__text">
              En <strong>Inetum</strong> pasé de becario a interno y trabajé dos años en desarrollo
              full-stack y servicios cloud en Azure. Después completé el ciclo de{' '}
              <strong>Desarrollo de Aplicaciones Multiplataforma</strong> y este 2026 estoy
              cursando <strong>Ciencia de Datos Aplicada</strong> en la UOC.
            </p>
            <p class="about__text">
              Me muevo con naturalidad entre web, móvil, escritorio y datos. Cuando algo no existe,
              lo construyo; cuando existe, intento dejarlo mejor.
            </p>

            <blockquote class="about__quote">
              <span class="about__quote-mark" aria-hidden="true">
                “
              </span>
              <p>
                La curiosidad te lleva a órbita. La disciplina te mantiene ahí.
              </p>
            </blockquote>

            <div class="about__pillars">
              {pillars.map((pillar) => (
                <article class="pillar" key={pillar.index}>
                  <div class="pillar__top">
                    <span class="pillar__icon">
                      <Icon name={pillar.icon} size={19} />
                    </span>
                    <span class="pillar__index">{pillar.index}</span>
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
