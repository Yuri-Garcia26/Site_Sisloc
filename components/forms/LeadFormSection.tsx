import { ChevronDown } from 'lucide-react';
import type { ReactNode } from 'react';
import { RdForm } from './RdForm';

type LeadFormSectionProps = {
  id: string;
  title: string;
  /** Identificador estável por página, enviado em form_submission. */
  formId: string;
  formName: string;
  /** Rótulo do card recolhido, que expande o formulário. */
  cta: string;
  tone?: 'surface' | 'dark';
  children: ReactNode;
};

export function LeadFormSection({
  id,
  title,
  formId,
  formName,
  cta,
  tone = 'surface',
  children,
}: LeadFormSectionProps) {
  const headingId = `${id}-titulo`;
  const dark = tone === 'dark';
  const card = dark
    ? 'border-white/20 bg-white/5 text-white open:border-line open:bg-white open:text-ink'
    : 'border-line bg-white text-ink';
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`px-4 py-section sm:px-6 ${dark ? 'bg-navy text-white' : 'bg-surface'}`}
    >
      <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-2">
        <div>
          <h2 id={headingId} className="text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>
          <div className={`mt-4 text-lg ${dark ? 'text-slate-200' : 'text-ink-soft'}`}>
            {children}
          </div>
        </div>
        <details
          id="formulario"
          data-lead-form
          className={`group rounded-card border transition-colors ${card}`}
        >
          <summary className="flex min-h-16 items-center justify-between gap-4 px-6 py-3 font-semibold group-open:text-lg group-open:font-bold sm:px-7">
            {cta}
            <ChevronDown
              aria-hidden="true"
              className="size-5 shrink-0 transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="px-6 pt-1 pb-6 sm:px-7 sm:pb-7">
            <RdForm formId={formId} formName={formName} />
            <p className="mt-4 text-center text-sm text-muted">
              Ao enviar, você concorda com a nossa{' '}
              <a href="/politica-de-privacidade/" className="underline">
                Política de Privacidade
              </a>
              .
            </p>
          </div>
        </details>
      </div>
    </section>
  );
}
