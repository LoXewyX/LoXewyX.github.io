import { useEffect, useRef, useState } from 'preact/hooks';
import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Journey } from '@/components/Journey';
import { Projects, type ProjectFilter } from '@/components/Projects';
import { Skills } from '@/components/Skills';
import { Stats } from '@/components/Stats';
import { BackgroundDoodles, TelemetryTicker } from '@/components/TechDecor';

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

export function App() {
  const [filter, setFilter] = useState<ProjectFilter>('Todos');
  const [toast, setToast] = useState('');
  const [signalLost, setSignalLost] = useState(false);
  const toastTimer = useRef<number | undefined>(undefined);

  // Parallax: pointer position feeds the hero layers, scroll feeds the fixed background.
  useEffect(() => {
    const root = document.documentElement;
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const hero = document.getElementById('inicio');
      const heroHeight = hero?.offsetHeight || window.innerHeight;
      root.style.setProperty('--scroll-y', String(window.scrollY));
      root.style.setProperty(
        '--hero-progress',
        Math.min(1, Math.max(0, window.scrollY / heroHeight)).toFixed(4),
      );
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateScroll);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = (event.clientY / window.innerHeight) * 2 - 1;
      root.style.setProperty('--px', x.toFixed(3));
      root.style.setProperty('--py', y.toFixed(3));
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  // Scroll-linked reveal and parallax: content fades and slides while you scroll
  // down or up, so every section appears progressively in both directions.
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealElements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const parallaxElements = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));

    if (reduceMotion) {
      revealElements.forEach((element) => {
        element.style.setProperty('--reveal', '1');
        element.style.setProperty('--reveal-y', '0px');
      });
      parallaxElements.forEach((element) => element.style.setProperty('--parallax-y', '0px'));
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const viewport = window.innerHeight;

      revealElements.forEach((element) => {
        const rect = element.getBoundingClientRect();
        const raw = (viewport - rect.top) / (viewport * 0.34);
        const progress = Math.min(1, Math.max(0, raw));
        element.style.setProperty('--reveal', progress.toFixed(3));
        element.style.setProperty('--reveal-y', `${((1 - progress) * 30).toFixed(1)}px`);
      });

      parallaxElements.forEach((element) => {
        const rect = element.getBoundingClientRect();
        const speed = Number(element.dataset.parallax || '0.08');
        const offset = rect.top + rect.height / 2 - viewport / 2;
        const y = Math.max(-90, Math.min(90, -offset * speed));
        element.style.setProperty('--parallax-y', `${y.toFixed(2)}px`);
      });
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [filter]);

  // Easter eggs: Konami sequence, three clicks on the planet, hidden console hint.
  useEffect(() => {
    console.log('%c🛰 LoXewyX // sistema orbital en línea', 'color:#6fe8ff;font-weight:700;font-size:12px');
    console.log(
      '%cPista: prueba el código Konami (↑ ↑ ↓ ↓ ← → ← → B A) o pulsa el planeta tres veces.',
      'color:#8fa9bf',
    );

    const showToast = (message: string, duration = 3600) => {
      setToast(message);
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
      toastTimer.current = window.setTimeout(() => setToast(''), duration);
    };

    const onToast = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (detail) showToast(detail);
    };

    let konamiIndex = 0;
    let hyperTimer: number | undefined;

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      if (key === KONAMI[konamiIndex]) {
        konamiIndex += 1;
        if (konamiIndex === KONAMI.length) {
          konamiIndex = 0;
          document.documentElement.classList.add('is-hyperdrive');
          window.dispatchEvent(new CustomEvent('loxe:hyperdrive', { detail: { on: true } }));
          showToast('MODO HIPERESPACIO ACTIVADO', 6000);
          if (hyperTimer) window.clearTimeout(hyperTimer);
          hyperTimer = window.setTimeout(() => {
            document.documentElement.classList.remove('is-hyperdrive');
            window.dispatchEvent(new CustomEvent('loxe:hyperdrive', { detail: { on: false } }));
          }, 6500);
        }
      } else {
        konamiIndex = key === KONAMI[0] ? 1 : 0;
      }
    };

    let planetClicks = 0;
    let clickTimer: number | undefined;
    const heroVisual = document.querySelector<HTMLElement>('.hero__visual');
    const onPlanetClick = () => {
      planetClicks += 1;
      window.dispatchEvent(new CustomEvent('loxe:pulse'));
      if (clickTimer) window.clearTimeout(clickTimer);
      if (planetClicks >= 3) {
        planetClicks = 0;
        showToast('SEÑAL RECIBIDA DESDE ÓRBITA', 3800);
      } else {
        clickTimer = window.setTimeout(() => {
          planetClicks = 0;
        }, 1400);
      }
    };
    heroVisual?.addEventListener('click', onPlanetClick);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('loxe:toast', onToast);

    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
      if (hyperTimer) window.clearTimeout(hyperTimer);
      if (clickTimer) window.clearTimeout(clickTimer);
      document.documentElement.classList.remove('is-hyperdrive');
      window.dispatchEvent(new CustomEvent('loxe:hyperdrive', { detail: { on: false } }));
      heroVisual?.removeEventListener('click', onPlanetClick);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('loxe:toast', onToast);
    };
  }, []);

  // Occasional "signal lost" glitch burst.
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    let showTimer: number | undefined;
    let hideTimer: number | undefined;
    let cancelled = false;

    const schedule = () => {
      const delay = 14000 + Math.random() * 10000;
      showTimer = window.setTimeout(() => {
        if (cancelled) return;
        setSignalLost(true);
        hideTimer = window.setTimeout(
          () => {
            if (cancelled) return;
            setSignalLost(false);
            schedule();
          },
          320 + Math.random() * 260,
        );
      }, delay);
    };

    schedule();
    return () => {
      cancelled = true;
      if (showTimer) window.clearTimeout(showTimer);
      if (hideTimer) window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div class="site-shell">
      <a class="skip-link" href="#contenido">
        Saltar al contenido
      </a>

      <div class="site-bg" aria-hidden="true">
        <div class="site-bg__nebula site-bg__nebula--cyan" />
        <div class="site-bg__nebula site-bg__nebula--purple" />
        <div class="site-bg__nebula site-bg__nebula--magenta" />
        <div class="site-bg__stars" />
        <div class="site-bg__stars site-bg__stars--dense" />
        <div class="site-bg__glow site-bg__glow--one" />
        <div class="site-bg__glow site-bg__glow--two" />
        <div class="site-bg__scan" />
      </div>

      <BackgroundDoodles />

      <Header />

      <main id="contenido">
        <Hero />
        <Stats />
        <TelemetryTicker />
        <About />
        <Projects filter={filter} onFilter={setFilter} />
        <Skills />
        <Journey />
        <Contact />
      </main>

      <Footer signalLost={signalLost} />

      <div class={`egg-toast ${toast ? 'is-visible' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </div>
  );
}
