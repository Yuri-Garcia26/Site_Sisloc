'use client';

import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { externalLinks } from '@/content/company';
import {
  CONTACT_PATH,
  ISA_PATH,
  isaLink,
  mainLinks,
  solutionsMenu,
  specialistCta,
  type NavLink,
} from '@/content/navigation';

const linkProps = (href: string) =>
  href.startsWith('https://') ? { target: '_blank', rel: 'noopener' } : {};

function MegaMenu({ id, label, links }: { id: string; label: string; links: NavLink[] }) {
  return (
    <li>
      <button type="button" data-menu-toggle aria-expanded="false" aria-controls={id}>
        {label}
        <ChevronDown aria-hidden="true" width={16} height={16} />
      </button>
      <div id={id} data-menu-panel hidden className="nav-mega">
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} {...linkProps(link.href)} data-desc={link.desc ? '' : undefined}>
                {link.desc ? (
                  <b>
                    {link.label}
                    {link.badge && <span className="badge-ia">{link.badge}</span>}
                  </b>
                ) : (
                  <>
                    {link.label}
                    {link.badge && <span className="badge-ia">{link.badge}</span>}
                  </>
                )}
                {link.desc && <small>{link.desc}</small>}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function MobileGroup({ label, links }: { label: string; links: NavLink[] }) {
  return (
    <details>
      <summary>
        {label}
        <ChevronDown aria-hidden="true" width={20} height={20} />
      </summary>
      {links.map((link) => (
        <a key={link.href} href={link.href} {...linkProps(link.href)}>
          {link.label}
          {link.badge && <span className="badge-ia">{link.badge}</span>}
        </a>
      ))}
    </details>
  );
}

function BurgerIcon({ className, path }: { className: string; path: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <path d={path} stroke="#1a1d26" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </svg>
  );
}

// Transparente sobre o hero e com vidro fosco ao rolar (classe aplicada em lib/chrome-behavior.ts).
export function SiteHeader() {
  const pathname = `${usePathname()}/`;
  // Páginas com topo escuro: texto claro até rolar, e o CTA leva ao formulário da própria página.
  const onDark = pathname.startsWith(ISA_PATH) || pathname.startsWith('/sobre-nos/');
  const contactHref = pathname.startsWith(ISA_PATH) ? '#contato' : CONTACT_PATH;
  const active = (href: string) =>
    pathname.startsWith(href)
      ? ({ className: 'active', 'aria-current': 'page' } as const)
      : undefined;

  return (
    <header
      id="site-header"
      data-scroll-header
      className={`sisloc-chrome site-header${onDark ? ' on-dark' : ''}`}
    >
      <div className="wrap">
        <a className="logo" href="/" aria-label="Sisloc, página inicial">
          <Image
            className="logo-color"
            src="/logos/sisloc-site.svg"
            alt="Sisloc"
            width={158}
            height={44}
            priority
            unoptimized
          />
          {onDark && (
            <Image
              className="logo-light"
              src="/logos/sisloc-site-branco.svg"
              alt="Sisloc"
              width={158}
              height={44}
              priority
              unoptimized
            />
          )}
        </a>
        <nav className="nav" aria-label="Principal">
          <ul>
            <MegaMenu id="menu-solucoes" label="Soluções" links={solutionsMenu} />
            <li>
              <a href={isaLink.href} {...active(isaLink.href)}>
                {isaLink.label}
                <span className="badge-ia">{isaLink.badge}</span>
              </a>
            </li>
            {mainLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} {...active(link.href)} {...linkProps(link.href)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="h-right">
          <a className="h-client" href={externalLinks.customerArea} target="_blank" rel="noopener">
            Área do Cliente
          </a>
          <a className="btn btn-dark" href={contactHref}>
            {specialistCta}
          </a>
          <button
            className="burger"
            type="button"
            data-drawer-open
            aria-label="Abrir menu"
            aria-expanded="false"
            aria-controls="menu-mobile"
          >
            <BurgerIcon className="burger-open" path="M3 6h14M3 10h14M3 14h14" />
            <BurgerIcon className="burger-close" path="M5 5l10 10M15 5L5 15" />
          </button>
        </div>
      </div>
      <div id="menu-mobile" data-drawer hidden className="mmenu">
        <nav aria-label="Menu móvel">
          <MobileGroup label="Soluções" links={solutionsMenu} />
          <a href={isaLink.href}>
            {isaLink.label}
            <span className="badge-ia">{isaLink.badge}</span>
          </a>
          {mainLinks.map((link) => (
            <a key={link.href} href={link.href} {...linkProps(link.href)}>
              {link.label}
            </a>
          ))}
          <a href={externalLinks.customerArea} target="_blank" rel="noopener">
            Área do Cliente
          </a>
          <a className="btn btn-primary" href={contactHref}>
            {specialistCta}
          </a>
        </nav>
      </div>
    </header>
  );
}
