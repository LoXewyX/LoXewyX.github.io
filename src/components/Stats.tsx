import { stats } from '@/data/content';

export function Stats() {
  return (
    <section class="stats" aria-label="Resumen profesional">
      <div class="container">
        <dl class="stats__grid">
          {stats.map((stat, index) => (
            <div class="stat" key={stat.code} data-reveal style={{ transitionDelay: `${index * 70}ms` }}>
              <div class="stat__top">
                <span class="stat__code">{stat.code}</span>
                <span class="stat__index">0{index + 1} / 04</span>
              </div>
              <dt class="stat__value">{stat.value}</dt>
              <dd class="stat__label">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
