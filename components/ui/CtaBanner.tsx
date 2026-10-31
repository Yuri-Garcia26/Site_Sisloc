import type { ReactNode } from 'react';

type CtaBannerProps = { id: string; title: string; children: ReactNode; action?: ReactNode };

export function CtaBanner({ id, title, children, action }: CtaBannerProps) {
  const headingId = `${id}-titulo`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="bg-navy px-4 py-section text-white sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <h2 id={headingId} className="max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
        <div className="mt-4 max-w-3xl text-lg text-slate-200">{children}</div>
        {action && <div className="mt-8">{action}</div>}
      </div>
    </section>
  );
}
