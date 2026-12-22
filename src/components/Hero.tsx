import { profile } from '@/data/content';
import { Icon } from './Icon';
import { SpaceScene } from './SpaceScene';

const socials = [
  { label: 'GitHub', href: profile.github, icon: 'github' as const, external: true },
  { label: 'LinkedIn', href: profile.linkedin, icon: 'linkedin' as const, external: true },
  { label: profile.email, href: `mailto:${profile.email}`, icon: 'mail' as const, external: false },
];

export function Hero() {
  return (
    <section id="inicio" class="hero" aria-labelledby="hero-title">
      <div class="hero__backdrop" aria-hidden="true">
        <div class="hero__grid" />
        <div class="hero__beam hero__beam--one" />
        <div class="hero__beam hero__beam--two" />
        <div class="hero__horizon" />
      </div>

      <div class="container hero__inner">
        <div class="hero__copy">
          <p class="hero__eyebrow">
            <span class="status-dot" aria-hidden="true" />
            <span>Disponible para nuevos retos</span>
            <span class="hero__eyebrow-sep" aria-hidden="true">
              //
            </span>
            <span class="hero__eyebrow-year">2026</span>
          </p>

          <h1 id="hero-title" class="hero__title">
            <span class="hero__title-line">LUIS RUIZ</span>
            <span class="hero__title-line hero__title-line--accent" data-text="CARACUEL">
              CARACUEL
            </span>
          </h1>

          <div class="hero__role">
            <span class="hero__role-main">DESARROLLADOR FULL-STACK</span>
            <span class="hero__role-chip">JUNIOR</span>
          </div>

          <p class="hero__lead">
            Construyo productos digitales completos: de la interfaz a la base de datos. Código
            limpio, rendimiento real y una buena dosis de curiosidad espacial.
          </p>

          <div class="hero__actions">
            <a class="btn btn--primary" href="#proyectos">
              <span>Explorar proyectos</span>
              <Icon name="arrowDown" size={17} />
            </a>
            <a class="btn btn--ghost" href="#contacto">
              <span>Hablemos</span>
              <Icon name="arrowUpRight" size={17} />
            </a>
          </div>

          <ul class="hero__socials" aria-label="Perfiles y contacto">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  class="social-link"
                  href={social.href}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noopener noreferrer' : undefined}
                  aria-label={
                    social.icon === 'mail' ? `Enviar un correo a ${profile.email}` : social.label
                  }
                >
                  <Icon name={social.icon} size={17} />
                  <span>{social.icon === 'mail' ? 'Email' : social.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div class="hero__visual">
          <SpaceScene />

          <div class="hero-hud hero-hud--tl" aria-hidden="true">
            <span class="hero-hud__key">MISIÓN</span>
            <span class="hero-hud__value">PORTFOLIO 2026</span>
            <span class="hero-hud__value">IP 10.41.156.7/26</span>
          </div>
          <div class="hero-hud hero-hud--tr" aria-hidden="true">
            <span class="hero-hud__key">OBJ-01</span>
            <span class="hero-hud__value">NÚCLEO ORBITAL</span>
          </div>
          <div class="hero-hud hero-hud--bl" aria-hidden="true">
            <span class="signal-bars">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span class="hero-hud__value">SISTEMA ACTIVO</span>
            <span class="hero-hud__value">RTT 12 ms · 0 % LOSS</span>
          </div>
          <div class="hero-hud hero-hud--br" aria-hidden="true">
            <span class="hero-hud__key">ESPAÑA</span>
            <span class="hero-hud__value">REMOTO</span>
          </div>

          <span class="hero__corner hero__corner--tl" aria-hidden="true" />
          <span class="hero__corner hero__corner--tr" aria-hidden="true" />
          <span class="hero__corner hero__corner--bl" aria-hidden="true" />
          <span class="hero__corner hero__corner--br" aria-hidden="true" />
        </div>
      </div>

      <div class="container hero__footer">
        <a class="scroll-cue" href="#perfil">
          <span class="scroll-cue__track" aria-hidden="true">
            <span class="scroll-cue__dot" />
          </span>
          <span>Desplázate para explorar</span>
        </a>
        <p class="hero__coords">
          <span>{profile.location}</span>
        </p>
        <p class="hero__fig">FIG. 001 — SISTEMA ORBITAL</p>
      </div>
    </section>
  );
}
