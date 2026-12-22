import { profile } from '@/data/content';
import { Icon } from './Icon';

export function Footer({ signalLost = false }: { signalLost?: boolean }) {
  return (
    <footer class="site-footer">
      <div class="container site-footer__inner">
        <a class="brand" href="#inicio" aria-label="LoXewyX, volver al inicio">
          <span class="brand__mark brand__mark--small">
            <img src="/logo.svg" alt="" width="28" height="28" />
          </span>
          <span class="brand__text">
            <span class="brand__name">LOXEWYX</span>
          </span>
        </a>

        <p class="site-footer__copy">
          © 2026 Luis Ruiz Caracuel. Construido con Preact, Three.js y Vite.
        </p>

        <div class="site-footer__meta">
          <span class={`signal-status ${signalLost ? 'is-lost' : ''}`} aria-hidden="true">
            <span class="signal-status__dot" />
            <span>{signalLost ? 'Señal perdida' : 'Señal estable'}</span>
          </span>
          <span>{profile.location}</span>
          <a href="#inicio" class="site-footer__top">
            <span>Volver arriba</span>
            <Icon name="arrowDown" size={15} class="site-footer__top-icon" />
          </a>
        </div>
      </div>
    </footer>
  );
}
