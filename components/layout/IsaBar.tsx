import { externalLinks } from '@/content/company';
import { isaBar } from '@/content/home';

// Barra de anúncio da ISA (topo de todas as páginas).
export function IsaBar() {
  return (
    <div className="sl-isa-bar" role="region" aria-label="Novidade">
      <div className="sl-wrap">
        <span className="sl-isa-bar__tag">{isaBar.tag}</span>
        <span>{isaBar.text}</span>
        <a href={externalLinks.isa} target="_blank" rel="noopener">
          {isaBar.cta} →
        </a>
      </div>
    </div>
  );
}
