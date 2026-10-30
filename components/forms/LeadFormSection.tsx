import type { ReactNode } from 'react';
import { RdForm } from './RdForm';

type LeadFormSectionProps = {
  id: string;
  title: string;
  /** Identificador estável por página, enviado em form_submission. */
  formId: string;
  formName: string;
  children: ReactNode;
};

export function LeadFormSection({ id, title, formId, formName, children }: LeadFormSectionProps) {
  const headingId = `${id}-titulo`;
  return (
    <section id={id} aria-labelledby={headingId} className="bg-surface px-4 py-section sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
        <div>
          <h2 id={headingId} className="text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>
          <div className="mt-4 text-lg text-ink-soft">{children}</div>
        </div>
        <div className="rounded-card border border-line bg-white p-6 shadow-card">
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
