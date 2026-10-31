import { LeadFormSection } from '@/components/forms/LeadFormSection';
import { BrazilMap } from '@/components/home/BrazilMap';
import { HomeHero } from '@/components/home/HomeHero';
import { StatsStrip } from '@/components/home/StatsStrip';
import { JsonLd } from '@/components/seo/JsonLd';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { Section } from '@/components/ui/Section';
import { TestimonialsCarousel } from '@/components/ui/TestimonialsCarousel';
import { Check } from 'lucide-react';
import {
  contact,
  expertise,
  faq,
  highlight,
  presence,
  service,
  solution,
  testimonials,
  testimonialsIntro,
} from '@/content/home';
import { homeSolutions } from '@/content/products';
import { pages } from '@/content/seo';
import { buildMetadata } from '@/lib/metadata';
import { faqSchema, localBusinessSchema, organizationSchema, websiteSchema } from '@/lib/schema';

export const metadata = buildMetadata(pages.home);

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="space-y-4">
      {items.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={localBusinessSchema()} />
      <JsonLd data={websiteSchema()} />
      <JsonLd data={faqSchema(faq)} />

      <HomeHero />
      <StatsStrip />

      <p className="mx-auto max-w-3xl px-4 pt-section text-center text-2xl font-bold tracking-tight sm:text-3xl">
        {highlight}
      </p>

      <Section
        id="solucao"
        title={solution.title}
        intro={<Paragraphs items={solution.paragraphs} />}
      >
        <ul className="mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {solution.items.map((item) => (
            <li key={item} className="flex items-center gap-2 font-semibold">
              <Check aria-hidden="true" className="size-5 shrink-0 text-brand-700" />
              {item}
            </li>
          ))}
        </ul>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {homeSolutions.map((item) => (
            <Card key={item.title} title={item.title} href={item.href}>
              {item.text}
            </Card>
          ))}
        </div>
      </Section>

      <Section
        id="atendimento"
        title={service.title}
        tone="surface"
        intro={<Paragraphs items={service.paragraphs} />}
      />
      <Section
        id="necessidade"
        title={expertise.title}
        intro={<Paragraphs items={expertise.paragraphs} />}
      />
      <Section
        id="depoimentos"
        title={testimonialsIntro.title}
        tone="surface"
        intro={testimonialsIntro.text}
      >
        <TestimonialsCarousel items={testimonials} />
      </Section>

      <Section id="presenca" title={presence.title} intro={presence.text}>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Button href="#fale-conosco" className="justify-self-start">
            Solicite uma apresentação
          </Button>
          <BrazilMap />
        </div>
      </Section>

      <Section id="faq" title="FAQ" tone="surface">
        <FaqAccordion items={faq} />
      </Section>

      <LeadFormSection
        id="fale-conosco"
        title={contact.title}
        formId="home"
        formName="Home"
        tone="dark"
        action={
          <Button href="#formulario" className="mt-6">
            {contact.cta}
          </Button>
        }
      >
        <Paragraphs items={contact.paragraphs} />
      </LeadFormSection>
    </>
  );
}
