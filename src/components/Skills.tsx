import { skillGroups } from '@/data/content';
import { SectionTag } from './SectionTag';

export function Skills() {
  return (
    <section id="stack" class="section skills" aria-labelledby="stack-title">
      <div class="container">
        <div class="skills__layout">
          <div class="skills__aside" data-reveal>
            <SectionTag index="03" label="Stack" />
            <h2 id="stack-title" class="section-title">
              Tecnología <span class="accent-text">a bordo.</span>
            </h2>
            <p class="section-copy">
              Herramientas que uso para construir, conectar y desplegar productos. Elijo la
              tecnología que resuelve el problema, no la que está de moda.
            </p>

            <div class="skills__note">
              <div class="skills__note-head">
                <span class="mono-label">CARGA ÚTIL / PRINCIPAL</span>
                <span class="status-dot" aria-hidden="true" />
              </div>
              <ul>
                <li>
                  <span>01</span>
                  <strong>TypeScript · JavaScript</strong>
                  <em>web y full-stack</em>
                </li>
                <li>
                  <span>02</span>
                  <strong>Kotlin · Android</strong>
                  <em>apps móviles</em>
                </li>
                <li>
                  <span>03</span>
                  <strong>Rust · Tauri</strong>
                  <em>escritorio eficiente</em>
                </li>
                <li>
                  <span>04</span>
                  <strong>Python · Datos</strong>
                  <em>automatización y análisis</em>
                </li>
              </ul>
            </div>

          </div>

          <div class="skills__grid">
            {skillGroups.map((group, index) => (
              <article
                class="skill-card"
                key={group.id}
                data-reveal
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <header class="skill-card__head">
                  <div>
                    <span class="skill-card__code">{group.code}</span>
                    <h3>{group.title}</h3>
                  </div>
                  <span class="skill-card__count">{String(group.skills.length).padStart(2, '0')}</span>
                </header>

                <ul class="skill-card__list">
                  {group.skills.map((skill) => (
                    <li class="skill-chip" key={skill.name}>
                      <span class="skill-chip__icon" aria-hidden="true">
                        {skill.icon ? (
                          <img src={skill.icon} alt="" width="22" height="22" loading="lazy" />
                        ) : (
                          <span class="skill-chip__dot" />
                        )}
                      </span>
                      <span>{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
