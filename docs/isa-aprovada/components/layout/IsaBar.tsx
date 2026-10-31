"use client";

// Barra de anúncio da ISA no topo de todas as páginas, exceto a própria página da ISA.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ISA_URL } from "./nav";

export default function IsaBar() {
  const pathname = usePathname();
  if (pathname?.startsWith(ISA_URL)) return null;
  return (
    <div className="isa-bar" role="region" aria-label="Novidade">
      <div className="wrap">
        <span className="chip-new">NOVIDADE</span>
        <span>Revolucione a sua rotina comercial com a ISA, a 1ª Inteligência Artificial para locadoras.</span>
        <Link href={ISA_URL}>Conhecer a ISA →</Link>
      </div>
    </div>
  );
}
