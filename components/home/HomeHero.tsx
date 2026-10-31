// Hero da Home. Configuração aprovada: Âmbar suave, feixes ligados, grade desligada, velocidade 3×.
// O h1 é o único da página. Só o HeroGradient roda no cliente.
import { Button } from '@/components/ui/Button';
import { whatsappUrl } from '@/content/company';
import { hero } from '@/content/home';
import { specialistCta } from '@/content/navigation';
import HeroDashboardCard from './HeroDashboardCard';
import HeroGradient from './HeroGradient';

export function HomeHero() {
  return (
    <section className="sl-hero" aria-labelledby="hero-title">
      <div className="sl-hero__bg" aria-hidden="true">
        <HeroGradient speed={3} />
        <div className="sl-beams">
          <span className="sl-beam" />
          <span className="sl-beam" />
          <span className="sl-beam" />
        </div>
      </div>

      <div className="sl-wrap sl-hero__body">
        <div>
          <div className="sl-eyebrow">{hero.eyebrow}</div>
          <h1 id="hero-title">
            {hero.titleStart} <em>{hero.titleHighlight}</em>
          </h1>
          <p className="sl-lead">
            {hero.leadStart} <strong>{hero.leadStrong}</strong>
            {hero.leadEnd}
          </p>
          <div className="sl-ctas">
            <Button href="#fale-conosco">{hero.cta}</Button>
            <Button
              variant="link"
              href={whatsappUrl(specialistCta.message)}
              target="_blank"
              rel="noopener"
              data-contact-channel="whatsapp"
              data-contact-location="hero"
            >
              {specialistCta.label}
            </Button>
          </div>
        </div>

        <HeroDashboardCard />
      </div>
    </section>
  );
}
