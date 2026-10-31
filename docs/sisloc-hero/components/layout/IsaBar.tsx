// Barra de anúncio da ISA (topo de todas as páginas). Server component.
export default function IsaBar() {
  return (
    <div className="sl-isa-bar" role="region" aria-label="Novidade">
      <div className="sl-wrap">
        <span className="sl-isa-bar__tag">NOVIDADE</span>
        <span>Revolucione a sua rotina comercial com a ISA, a 1ª Inteligência Artificial para locadoras.</span>
        <a href="https://lp.sisloc.com.br/sisloc-isa-assistente-de-vendas" target="_blank" rel="noopener">
          Conhecer a ISA →
        </a>
      </div>
    </div>
  );
}
