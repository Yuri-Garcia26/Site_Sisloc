import { Plus } from 'lucide-react';

export function FaqAccordion({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="max-w-3xl divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex min-h-control items-center justify-between gap-4 py-4">
            <h3 className="font-semibold">{item.question}</h3>
            <Plus
              aria-hidden="true"
              className="size-5 shrink-0 text-brand-700 transition-transform group-open:rotate-45"
            />
          </summary>
          <p className="pb-5 text-ink-soft">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
