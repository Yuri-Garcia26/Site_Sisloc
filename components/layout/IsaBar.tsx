'use client';

import { usePathname } from 'next/navigation';
import { ISA_PATH } from '@/content/navigation';

// Barra de anúncio da ISA no topo de todas as páginas, exceto a própria página da ISA.
export function IsaBar() {
  if (`${usePathname()}/`.startsWith(ISA_PATH)) return null;
  return (
    <div className="isa-bar" role="region" aria-label="Novidade">
      <div className="wrap">
        <span className="chip-new">NOVIDADE</span>
        <span>
          Revolucione a sua rotina comercial com a ISA, a 1ª Inteligência Artificial para locadoras.
        </span>
        <a href={ISA_PATH}>Conhecer a ISA →</a>
      </div>
    </div>
  );
}
