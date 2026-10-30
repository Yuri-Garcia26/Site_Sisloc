import type { ReactNode } from 'react';

type SectionProps = {
  id: string;
  title: string;
  intro?: ReactNode;
  tone?: 'white' | 'surface';
  children?: ReactNode;
};

export function Section({ id, title, intro, tone = 'white', children }: SectionProps) {
  const headingId = `${id}-titulo`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`px-4 py-section sm:px-6 ${tone === 'surface' ? 'bg-surface' : 'bg-white'}`}
    >
      <div className="mx-auto max-w-6xl">
        <h2 id={headingId} className="max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {intro && <div className="mt-4 max-w-3xl text-lg text-ink-soft">{intro}</div>}
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}
