import { ChevronDown, Menu, X } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import {
  erpMenu,
  mainLinks,
  solutionsMenu,
  specialistCta,
  type NavLink,
} from '@/content/navigation';

function Badge({ label }: { label: string }) {
  return (
    <span className="ml-2 rounded-full bg-brand-500 px-2 py-0.5 text-xs font-bold text-ink">
      {label}
    </span>
  );
}

function MegaMenu({ id, label, links }: { id: string; label: string; links: NavLink[] }) {
  return (
    <li className="relative">
      <button
        type="button"
        data-menu-toggle
        aria-expanded="false"
        aria-controls={id}
        className="inline-flex min-h-control items-center gap-1 rounded-control px-3 font-semibold hover:text-brand-800"
      >
        {label}
        <ChevronDown aria-hidden="true" className="size-4" />
      </button>
      <div id={id} data-menu-panel hidden className="absolute top-full left-0 z-50 pt-2">
        <ul className="w-80 rounded-card border border-line bg-white p-2 shadow-card-hover">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="flex min-h-control items-center rounded-control px-3 py-2 hover:bg-brand-50"
              >
                {link.label}
                {link.badge && <Badge label={link.badge} />}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function DrawerGroup({ label, links }: { label: string; links: NavLink[] }) {
  return (
    <details className="border-b border-line">
      <summary className="flex min-h-control items-center justify-between py-3 text-lg font-semibold">
        {label}
        <ChevronDown aria-hidden="true" className="size-5" />
      </summary>
      <ul className="pb-3">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="flex min-h-control items-center py-2">
              {link.label}
              {link.badge && <Badge label={link.badge} />}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function SiteHeader() {
  return (
    <header
      id="site-header"
      className="sisloc-chrome sticky top-0 z-40 border-b border-line bg-white"
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="/" aria-label="Sisloc, página inicial" className="shrink-0">
          <Image src="/logos/sisloc-orange.png" alt="Sisloc" width={126} height={36} />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center">
            <MegaMenu id="menu-sistema" label="Sistema de Gestão" links={erpMenu} />
            <MegaMenu id="menu-solucoes" label="Soluções" links={solutionsMenu} />
            {mainLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-control items-center rounded-control px-3 font-semibold hover:text-brand-800"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <Button href={specialistCta.href}>{specialistCta.label}</Button>
        </div>

        <button
          type="button"
          data-drawer-open
          aria-expanded="false"
          aria-controls="menu-mobile"
          aria-label="Abrir menu"
          className="grid size-12 place-items-center lg:hidden"
        >
          <Menu aria-hidden="true" className="size-6" />
        </button>
      </div>

      <div
        id="menu-mobile"
        data-drawer
        hidden
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="fixed inset-0 z-50 overflow-y-auto bg-white px-4 pb-8 lg:hidden"
      >
        <div className="flex h-18 items-center justify-between">
          <Image src="/logos/sisloc-orange.png" alt="" width={126} height={36} />
          <button
            type="button"
            data-drawer-close
            aria-label="Fechar menu"
            className="grid size-12 place-items-center"
          >
            <X aria-hidden="true" className="size-6" />
          </button>
        </div>
        <nav aria-label="Menu móvel">
          <DrawerGroup label="Sistema de Gestão" links={erpMenu} />
          <DrawerGroup label="Soluções" links={solutionsMenu} />
          <ul>
            {mainLinks.map((link) => (
              <li key={link.href} className="border-b border-line">
                <a
                  href={link.href}
                  className="flex min-h-control items-center py-3 text-lg font-semibold"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Button href={specialistCta.href} className="mt-6 w-full">
          {specialistCta.label}
        </Button>
      </div>
    </header>
  );
}
