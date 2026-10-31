import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { whatsappUrl, externalLinks } from '@/content/company';
import {
  erpMenu,
  isaLink,
  mainLinks,
  solutionsMenu,
  specialistCta,
  type NavLink,
} from '@/content/navigation';

function isExternal(href: string) {
  return href.startsWith('https://');
}

function linkProps(href: string) {
  return isExternal(href) ? { target: '_blank', rel: 'noopener' } : {};
}

function SpecialistButton({ className, location }: { className: string; location: string }) {
  return (
    <a
      className={className}
      href={whatsappUrl(specialistCta.message)}
      target="_blank"
      rel="noopener"
      data-contact-channel="whatsapp"
      data-contact-location={location}
    >
      {specialistCta.label}
    </a>
  );
}

function MegaMenu({ id, label, links }: { id: string; label: string; links: NavLink[] }) {
  return (
    <li>
      <button type="button" data-menu-toggle aria-expanded="false" aria-controls={id}>
        {label}
        <ChevronDown aria-hidden="true" className="size-4" />
      </button>
      <div id={id} data-menu-panel hidden className="sl-mega">
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} {...linkProps(link.href)}>
                {link.label}
                {link.badge && <span className="sl-badge-ia">{link.badge}</span>}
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
        <ChevronDown aria-hidden="true" className="size-5" />
      </summary>
      {links.map((link) => (
        <a key={link.href} href={link.href} {...linkProps(link.href)}>
          {link.label}
          {link.badge && <span className="sl-badge-ia">{link.badge}</span>}
        </a>
      ))}
    </details>
  );
}

export function SiteHeader() {
  return (
    <header id="site-header" className="sisloc-chrome sl-header">
      <div className="sl-wrap">
        <a href="/" className="sl-logo" aria-label="Sisloc, página inicial">
          <Image src="/logos/sisloc-orange.png" alt="Sisloc" width={123} height={34} priority />
        </a>

        <nav className="sl-nav" aria-label="Principal">
          <ul>
            <MegaMenu id="menu-sistema" label="Sistema de Gestão" links={erpMenu} />
            <MegaMenu id="menu-solucoes" label="Soluções" links={solutionsMenu} />
            <li>
              <a href={isaLink.href} {...linkProps(isaLink.href)}>
                {isaLink.label}
                <span className="sl-badge-ia">{isaLink.badge}</span>
              </a>
            </li>
            {mainLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sl-header__right">
          <a
            className="sl-header__client"
            href={externalLinks.customerArea}
            target="_blank"
            rel="noopener"
          >
            Área do Cliente
          </a>
          <SpecialistButton className="sl-btn sl-btn--dark" location="header" />
          <button
            className="sl-burger"
            type="button"
            data-drawer-open
            aria-label="Abrir menu"
            aria-expanded="false"
            aria-controls="menu-mobile"
          >
            <svg
              className="sl-burger__open"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path
                d="M3 6h14M3 10h14M3 14h14"
                stroke="#1a1d26"
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <svg
              className="sl-burger__close"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path
                d="M5 5l10 10M15 5L5 15"
                stroke="#1a1d26"
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </button>
        </div>
      </div>

      <div id="menu-mobile" data-drawer hidden className="sl-mobile-menu">
        <nav aria-label="Menu móvel">
          <MobileGroup label="Sistema de Gestão" links={erpMenu} />
          <MobileGroup label="Soluções" links={solutionsMenu} />
          <a href={isaLink.href} {...linkProps(isaLink.href)}>
            {isaLink.label}
            <span className="sl-badge-ia">{isaLink.badge}</span>
          </a>
          {mainLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a href={externalLinks.customerArea} target="_blank" rel="noopener">
            Área do Cliente
          </a>
          <SpecialistButton className="sl-btn sl-btn--primary" location="menu-mobile" />
        </nav>
      </div>
    </header>
  );
}
