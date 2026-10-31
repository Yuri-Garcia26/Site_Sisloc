// Barra de anúncio da ISA no topo de todas as páginas.
export default function IsaBar() {
  return (
    <div className="isa-bar" role="region" aria-label="Novidade">
      <div className="wrap">
        <span className="chip-new">NOVIDADE</span>
        <span>Revolucione a sua rotina comercial com a ISA, a 1ª Inteligência Artificial para locadoras.</span>
        <a href="https://lp.sisloc.com.br/sisloc-isa-assistente-de-vendas" target="_blank" rel="noopener">
          Conhecer a ISA →
        </a>
      </div>
    </div>
  );
}
