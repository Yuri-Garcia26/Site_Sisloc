import { stats } from '@/content/products';

export function StatsStrip() {
  return (
    <section className="sl-stats" aria-label="Números da Sisloc">
      <div className="sl-wrap">
        <ul>
          {stats.map((stat) => (
            <li key={stat.value}>
              <strong>
                {stat.value.replace('+', '')}
                <span>+</span>
              </strong>
              <p>{stat.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
