import Image from 'next/image';
import { company, externalLinks, fullAddress } from '@/content/company';
import { footerColumns } from '@/content/navigation';

// Rodapé: mantém todos os links do site atual (malha de links internos) e o NAP do Google Meu Negócio.
export function SiteFooter() {
  return (
    <footer id="site-footer" className="sisloc-chrome">
      <div className="wrap">
        <div className="f-grid">
          <div className="f-brand">
            <span className="logo">
              <Image src="/logos/sisloc-branco.svg" alt="Sisloc" width={117} height={34} />
            </span>
            <span>Fale com nossa equipe</span>
            <a
              className="f-phone"
              href={`tel:${company.phone.e164}`}
              data-contact-channel="phone"
              data-contact-location="footer"
            >
              {company.phone.display}
            </a>
            <span>{fullAddress}</span>
          </div>
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h2>{column.title}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(link.href.startsWith('https://') &&
                      link.href !== externalLinks.reformaTributaria
                        ? { target: '_blank', rel: 'noopener' }
                        : {})}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="f-bottom">
          <span>
            © Copyright {company.foundingYear} –{' '}
            <span data-current-year suppressHydrationWarning>
              {new Date().getFullYear()}
            </span>{' '}
            | {company.name}. Todos os direitos reservados.
          </span>
          <a href="/politica-de-privacidade/">Política de Privacidade</a>
        </div>
      </div>
    </footer>
  );
}
