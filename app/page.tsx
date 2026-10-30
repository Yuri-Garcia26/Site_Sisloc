import { JsonLd } from '@/components/seo/JsonLd';
import { Button } from '@/components/ui/Button';
import { IsaHighlight } from '@/components/ui/IsaHighlight';
import { hero } from '@/content/home';
import { ERP_PATH } from '@/content/navigation';
import { pages } from '@/content/seo';
import { buildMetadata } from '@/lib/metadata';
import { localBusinessSchema, organizationSchema, websiteSchema } from '@/lib/schema';

export const metadata = buildMetadata(pages.home);

// Base da Fase 0: as demais seções entram na Fase 1, depois da aprovação do /styleguide/.
export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={localBusinessSchema()} />
      <JsonLd data={websiteSchema()} />
      <section
        aria-labelledby="hero-titulo"
        className="relative px-4 pt-20 pb-28 sm:px-6 lg:pt-28 lg:pb-40"
      >
        <div data-pause-offscreen className="mesh" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="relative mx-auto max-w-6xl">
          <p className="font-bold tracking-widest text-brand-800">{hero.eyebrow}</p>
          <h1
            id="hero-titulo"
            className="mt-3 max-w-3xl text-4xl leading-tight font-extrabold tracking-tight sm:text-6xl"
          >
            {hero.title}
          </h1>
          <p className="mt-5 max-w-2xl text-xl text-ink-soft">{hero.subtitle}</p>
          <Button href={ERP_PATH} className="mt-8">
            {hero.cta}
          </Button>
        </div>
      </section>
      <div className="pb-section">
        <IsaHighlight />
      </div>
    </>
  );
}
