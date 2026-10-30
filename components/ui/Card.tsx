import type { ReactNode } from 'react';

type CardProps = { title: string; href?: string; icon?: ReactNode; children: ReactNode };

export function Card({ title, href, icon, children }: CardProps) {
  const body = (
    <>
      {icon && <span className="mb-4 block text-brand-700">{icon}</span>}
      <h3 className="text-lg font-bold">{title}</h3>
      <div className="mt-2 text-ink-soft">{children}</div>
    </>
  );
  const frame =
    'block h-full rounded-card border border-line bg-white p-6 shadow-card transition-shadow';
  return href ? (
    <a href={href} className={`${frame} lg:hover:shadow-card-hover`}>
      {body}
    </a>
  ) : (
    <article className={frame}>{body}</article>
  );
}
