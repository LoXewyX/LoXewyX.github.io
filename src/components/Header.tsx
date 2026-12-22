import { useEffect, useRef, useState } from 'preact/hooks';
import { navItems, profile } from '@/data/content';
import { Icon } from './Icon';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#inicio');
  const progressRef = useRef<HTMLDivElement>(null);
  const logoClicks = useRef(0);
  const logoTimer = useRef<number | undefined>(undefined);

  // Easter egg: click the logo seven times.
  const onLogoClick = () => {
    logoClicks.current += 1;
    if (logoClicks.current < 7) return;
    logoClicks.current = 0;
    const mark = document.querySelector<HTMLElement>('.site-header .brand__mark');
    if (!mark) return;
    mark.classList.add('is-spin');
    if (logoTimer.current) window.clearTimeout(logoTimer.current);
    logoTimer.current = window.setTimeout(() => mark.classList.remove('is-spin'), 950);
    window.dispatchEvent(
      new CustomEvent('loxe:toast', { detail: 'LOGO DESBLOQUEADO: GRAVEDAD CERO' }),
    );
  };

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      setScrolled(window.scrollY > 24);
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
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
  }, []);

  useEffect(() => {
    const sectionIds = ['inicio', 'perfil', ...navItems.map((item) => item.href.slice(1))];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveHref(`#${visible.target.id}`);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    const onResize = () => {
      if (window.innerWidth >= 960) setMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  useEffect(
    () => () => {
      document.body.classList.remove('menu-open');
      if (logoTimer.current) window.clearTimeout(logoTimer.current);
    },
    [],
  );

  return (
    <header class={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-open' : ''}`}>
      <div class="site-header__progress" ref={progressRef} aria-hidden="true" />
      <div class="container site-header__inner">
        <a
          class="brand"
          href="#inicio"
          aria-label="LoXewyX, volver al inicio"
          onClick={() => {
            setMenuOpen(false);
            onLogoClick();
          }}
        >
          <span class="brand__mark">
            <img src="/logo.svg" alt="" width="36" height="36" />
          </span>
          <span class="brand__text">
            <span class="brand__name">LOXEWYX</span>
          </span>
        </a>

        <nav class="site-nav" aria-label="Navegación principal">
          {navItems.map((item) => (
            <a
              key={item.href}
              class={`site-nav__link ${activeHref === item.href ? 'is-active' : ''}`}
              href={item.href}
              aria-current={activeHref === item.href ? 'location' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a class="header-cta" href="#contacto">
          <span class="status-dot" aria-hidden="true" />
          <span>Hablemos</span>
          <Icon name="arrowUpRight" size={16} />
        </a>

        <button
          class="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={24} />
        </button>
      </div>

      <div
        id="mobile-menu"
        class={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <nav class="mobile-menu__nav" aria-label="Navegación móvil">
          {navItems.map((item, index) => (
            <a
              key={item.href}
              class="mobile-menu__link"
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              <span class="mobile-menu__index">0{index + 1}</span>
              <span>{item.label}</span>
              <Icon name="arrowUpRight" size={22} />
            </a>
          ))}
        </nav>

        <div class="mobile-menu__footer">
          <p class="mono-label">CANAL DE CONTACTO</p>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <div class="mobile-menu__socials">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
