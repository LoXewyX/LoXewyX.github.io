import { useEffect, useRef, useState } from 'preact/hooks';
import { profile } from '@/data/content';
import { Icon } from './Icon';
import { SectionTag } from './SectionTag';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [mailOpening, setMailOpening] = useState(false);
  const copyTimer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    },
    [],
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = (event: Event) => {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    const subject = encodeURIComponent(`Contacto desde el portfolio — ${name}`);
    const body = encodeURIComponent(`Hola Luis,\n\n${message}\n\n— ${name}\n${email}`);
    setMailOpening(true);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contacto" class="section contact" aria-labelledby="contact-title">
      <div class="container">
        <div class="contact__panel" data-reveal>
          <div class="contact__decor" aria-hidden="true">
            <span class="contact__orbit contact__orbit--one" />
            <span class="contact__orbit contact__orbit--two" />
            <span class="contact__planet" data-parallax="0.1" />
            <span class="contact__grid" />
          </div>

          <div class="contact__copy">
            <SectionTag index="05" label="Contacto" />
            <h2 id="contact-title" class="section-title">
              ¿Listo para el <span class="accent-text">lanzamiento?</span>
            </h2>
            <p class="contact__lead">
              Estoy abierto a oportunidades como desarrollador full-stack junior, proyectos
              freelance y colaboraciones interesantes. Si tienes una idea, escríbeme.
            </p>

            <div class="contact__email-box">
              <span class="mono-label">CORREO DIRECTO</span>
              <div class="contact__email-row">
                <a class="contact__email" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
                <button
                  type="button"
                  class="copy-btn"
                  onClick={copyEmail}
                  aria-label={copied ? 'Correo copiado' : 'Copiar correo electrónico'}
                >
                  <Icon name={copied ? 'check' : 'copy'} size={17} />
                  <span>{copied ? 'Copiado' : 'Copiar'}</span>
                </button>
              </div>
            </div>

            <div class="contact__socials">
              <a
                class="social-card"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span class="social-card__icon">
                  <Icon name="github" size={20} />
                </span>
                <span class="social-card__text">
                  <small>PROYECTOS Y CÓDIGO</small>
                  <strong>github.com/loxewyx</strong>
                </span>
                <Icon name="arrowUpRight" size={18} />
              </a>
              <a
                class="social-card"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span class="social-card__icon">
                  <Icon name="linkedin" size={20} />
                </span>
                <span class="social-card__text">
                  <small>TRAYECTORIA PROFESIONAL</small>
                  <strong>linkedin.com/in/loxewyx</strong>
                </span>
                <Icon name="arrowUpRight" size={18} />
              </a>
            </div>
          </div>

          <form class="contact-form" onSubmit={handleSubmit} aria-label="Formulario de contacto">
            <div class="contact-form__head">
              <span class="mono-label">TRANSMISIÓN / MENSAJE</span>
              <span class="contact-form__status">
                <span class="status-dot" aria-hidden="true" />
                CANAL ABIERTO
              </span>
            </div>

            <label class="field">
              <span class="field__label">Nombre</span>
              <input
                class="field__input"
                type="text"
                name="name"
                placeholder="¿Cómo te llamas?"
                autocomplete="name"
                required
              />
            </label>

            <label class="field">
              <span class="field__label">Email</span>
              <input
                class="field__input"
                type="email"
                name="email"
                placeholder="tu@email.com"
                autocomplete="email"
                required
              />
            </label>

            <label class="field">
              <span class="field__label">Mensaje</span>
              <textarea
                class="field__input field__input--area"
                name="message"
                rows={4}
                placeholder="Cuéntame qué tienes en mente…"
                required
              />
            </label>

            <button class="btn btn--primary contact-form__submit" type="submit">
              <span>Preparar mensaje</span>
              <Icon name="send" size={17} />
            </button>

            <p class="contact-form__note" role="status" aria-live="polite">
              {mailOpening
                ? 'Abriendo tu aplicación de correo con el mensaje preparado…'
                : 'Se abrirá tu aplicación de correo con el mensaje listo para enviar.'}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
