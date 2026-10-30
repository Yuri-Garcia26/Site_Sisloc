import { Sparkles } from 'lucide-react';
import { externalLinks } from '@/content/company';
import { isaHighlight } from '@/content/home';
import { Button } from './Button';

export function IsaHighlight() {
  return (
    <section aria-labelledby="isa-titulo" className="px-4 sm:px-6">
      <div className="relative mx-auto grid max-w-6xl gap-6 overflow-hidden rounded-card bg-ink p-8 text-white shadow-mockup sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center">
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-20 size-96 rounded-full bg-brand-500/40 blur-3xl"
        />
        <div className="relative">
          <p className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-3 py-1 text-sm font-bold text-ink">
            <Sparkles aria-hidden="true" className="size-4" />
            {isaHighlight.eyebrow}
          </p>
          <h2 id="isa-titulo" className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            {isaHighlight.title}
          </h2>
          <p className="mt-3 text-lg text-slate-200">{isaHighlight.text}</p>
        </div>
        <Button href={externalLinks.isa} className="relative">
          {isaHighlight.cta}
        </Button>
      </div>
    </section>
  );
}
