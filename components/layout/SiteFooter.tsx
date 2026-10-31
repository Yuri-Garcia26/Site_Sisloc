import { Phone } from 'lucide-react';
import Image from 'next/image';
import { BrandIcon } from '@/components/ui/BrandIcon';
import { company, fullAddress } from '@/content/company';
import { footerColumns } from '@/content/navigation';

export function SiteFooter() {
  return (
    <footer
      id="site-footer"
      className="sisloc-chrome bg-navy px-4 pt-14 pb-24 text-slate-200 sm:px-6 lg:pb-10"
    >
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Image src="/logos/sisloc-white.png" alt="Sisloc" width={123} height={34} />
          <p className="mt-5 font-semibold text-white">Fale com nossa equipe</p>
          <a
            href={`tel:${company.phone.e164}`}
            data-contact-channel="phone"
            data-contact-location="footer"
            className="inline-flex min-h-control items-center gap-2 underline"
          >
            <Phone aria-hidden="true" className="size-4" />
            {company.phone.display}
          </a>
          <address className="mt-3 not-italic">{fullAddress}</address>
          {company.social.length > 0 && (
            <ul className="mt-3 flex gap-1">
              {company.social.map((item) => (
                <li key={item.network}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener"
                    aria-label={`Sisloc no ${item.network}`}
                    className="grid size-12 place-items-center"
                  >
                    <BrandIcon name={item.network} className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        {footerColumns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="font-bold text-white">{column.title}</h2>
            <ul className="mt-2">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-control items-center hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-wrap justify-between gap-2 border-t border-white/15 pt-5 text-sm">
        <p>
          © Copyright {company.foundingYear} –{' '}
          <span data-current-year suppressHydrationWarning>
            {new Date().getFullYear()}
          </span>{' '}
          | {company.name}. Todos os direitos reservados.
        </p>
        <a
          href="/politica-de-privacidade/"
          className="inline-flex min-h-control items-center underline"
        >
          Política de Privacidade
        </a>
      </div>
    </footer>
  );
}
