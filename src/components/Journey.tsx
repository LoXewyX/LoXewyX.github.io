import { certifications, timeline } from '@/data/content';
import { Icon } from './Icon';
import { SectionTag } from './SectionTag';

export function Journey() {
  return (
    <section id="trayectoria" class="section journey" aria-labelledby="journey-title">
      <div class="container">
        <div class="journey__head" data-reveal>
          <div>
            <SectionTag index="04" label="Trayectoria" />
            <h2 id="journey-title" class="section-title">
              Órbita <span class="accent-text">profesional.</span>
            </h2>
          </div>
          <p class="section-copy">
            Formación técnica, experiencia real y certificaciones. Una ruta que empezó en el
            desarrollo y ahora cruza hacia la ciencia de datos.
          </p>
        </div>

        <div class="journey__grid">
          <ol class="timeline">
            {timeline.map((item, index) => (
              <li
                class={`timeline__item ${item.current ? 'is-current' : ''}`}
                key={`${item.period}-${item.role}`}
                data-reveal
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <div class="timeline__rail" aria-hidden="true">
                  <span class="timeline__dot" />
                </div>
                <div class="timeline__card">
                  <div class="timeline__top">
                    <span class="timeline__period">{item.period}</span>
                    <span class={`timeline__badge ${item.type === 'Experiencia' ? 'is-work' : ''}`}>
                      {item.type}
                    </span>
                    {item.current ? <span class="timeline__now">Ahora</span> : null}
                  </div>
                  <h3>{item.role}</h3>
                  <p class="timeline__place">{item.place}</p>
                  <p class="timeline__description">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <aside class="certs" data-reveal style={{ transitionDelay: '140ms' }}>
            <header class="certs__head">
              <span class="certs__icon" aria-hidden="true">
                <Icon name="layers" size={20} />
              </span>
              <div>
                <span class="mono-label">REGISTRO / CERTIFICACIONES</span>
                <h3>Formación complementaria</h3>
              </div>
            </header>

            <ul class="certs__list">
              {certifications.map((certification) => (
                <li key={certification.title}>
                  <div class="certs__info">
                    <h4>{certification.title}</h4>
                    <p>
                      {certification.issuer}
                      {certification.meta ? <span> · {certification.meta}</span> : null}
                    </p>
                  </div>
                  <span class="certs__year">{certification.year}</span>
                </li>
              ))}
            </ul>

            <footer class="certs__footer">
              <span class="status-dot" aria-hidden="true" />
              <span>Formación verificada en LinkedIn</span>
            </footer>
          </aside>
        </div>
      </div>
    </section>
  );
}
