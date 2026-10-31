import type { ReactNode } from 'react';
import { RdForm } from './RdForm';

type LeadFormSectionProps = {
  id: string;
  title: string;
  /** Identificador estável por página, enviado em form_submission. */
  formId: string;
  formName: string;
  tone?: 'surface' | 'dark';
  action?: ReactNode;
  children: ReactNode;
};

export function LeadFormSection({
  id,
  title,
  formId,
  formName,
  tone = 'surface',
  action,
  children,
}: LeadFormSectionProps) {
  const headingId = `${id}-titulo`;
  const dark = tone === 'dark';
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`px-4 py-section sm:px-6 ${dark ? 'bg-navy text-white' : 'bg-surface'}`}
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
        <div>
          <h2 id={headingId} className="text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>
          <div className={`mt-4 text-lg ${dark ? 'text-slate-200' : 'text-ink-soft'}`}>
            {children}
          </div>
          {action}
        </div>
        <div id="formulario" className="rounded-card border border-line bg-white p-6 shadow-card">
          <RdForm formId={formId} formName={formName} />
          <p className="mt-4 text-sm text-muted">
            Ao enviar, você concorda com a nossa{' '}
            <a href="/politica-de-privacidade/" className="underline">
              Política de Privacidade
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
