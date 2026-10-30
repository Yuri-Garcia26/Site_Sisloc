import type { Metadata } from 'next';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Página não encontrada | Sisloc',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section aria-labelledby="erro-titulo" className="px-4 py-section sm:px-6">
      <div className="mx-auto max-w-3xl">
        <h1 id="erro-titulo" className="text-4xl font-extrabold tracking-tight">
          Página não encontrada
        </h1>
        <p className="mt-4 text-lg text-ink-soft">O endereço pode ter mudado. Continue por aqui:</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Button href="/">Home</Button>
          <Button href="/solucoes/" variant="outline">
            Soluções
          </Button>
          <Button href="/blog/" variant="outline">
            Blog
          </Button>
        </div>
      </div>
    </section>
  );
}
