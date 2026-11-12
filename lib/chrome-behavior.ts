import { trackClickContact, type ContactChannel } from './tracking';
import { captureAttribution, decorateLink } from './utm';

/**
 * Comportamento do header, footer e rastreamento em DOM puro. A mesma função roda no Next e no
 * dist-chrome/chrome.js usado pelo tema do blog, sem duas implementações para manter.
 */
const FOCUSABLE =
  'a[href], button:not([disabled]), summary, input, [tabindex]:not([tabindex="-1"])';

function closeMenus(except?: HTMLElement) {
  document
    .querySelectorAll<HTMLElement>('[data-menu-toggle][aria-expanded="true"]')
    .forEach((button) => {
      if (button === except) return;
      button.setAttribute('aria-expanded', 'false');
      document
        .getElementById(button.getAttribute('aria-controls') ?? '')
        ?.setAttribute('hidden', '');
    });
}

function setDrawer(open: boolean) {
  const drawer = document.querySelector<HTMLElement>('[data-drawer]');
  const opener = document.querySelector<HTMLElement>('[data-drawer-open]');
  if (!drawer || !opener) return;
  drawer.toggleAttribute('hidden', !open);
  opener.setAttribute('aria-expanded', String(open));
  opener.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  document.documentElement.style.overflow = open ? 'hidden' : '';
  if (open) drawer.querySelector<HTMLElement>(FOCUSABLE)?.focus();
  else opener.focus();
}

function drawerIsOpen() {
  const drawer = document.querySelector<HTMLElement>('[data-drawer]');
  return Boolean(drawer && !drawer.hasAttribute('hidden'));
}

function trapFocus(event: KeyboardEvent) {
  const drawer = document.querySelector<HTMLElement>('[data-drawer]');
  if (!drawer) return;
  const items = [...drawer.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
    (el) => el.offsetParent !== null,
  );
  const first = items[0];
  const last = items[items.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last?.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first?.focus();
  }
}

/** Links para a seção de contato precisam mostrar o formulário, que começa recolhido. */
function openLeadForm(hash: string) {
  const target = document.getElementById(hash.slice(1));
  const form = target?.matches('[data-lead-form]')
    ? target
    : target?.querySelector('[data-lead-form]');
  if (form) (form as HTMLDetailsElement).open = true;
}

function onClick(event: MouseEvent) {
  const target = event.target as Element;

  const toggle = target.closest<HTMLElement>('[data-menu-toggle]');
  if (toggle) {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    closeMenus(toggle);
    toggle.setAttribute('aria-expanded', String(!open));
    document
      .getElementById(toggle.getAttribute('aria-controls') ?? '')
      ?.toggleAttribute('hidden', open);
  } else if (!target.closest('[data-menu-panel]')) {
    closeMenus();
  }

  if (target.closest('[data-drawer-open]')) setDrawer(!drawerIsOpen());

  const anchor = target.closest<HTMLAnchorElement>('a[href]');
  if (!anchor) return;
  decorateLink(anchor);
  if (anchor.hash && anchor.pathname === window.location.pathname) openLeadForm(anchor.hash);
  if (drawerIsOpen() && anchor.closest('[data-drawer]')) setDrawer(false);
  if (anchor.dataset.contactChannel) {
    trackClickContact({
      channel: anchor.dataset.contactChannel as ContactChannel,
      location: anchor.dataset.contactLocation ?? 'desconhecido',
      page_path: window.location.pathname,
    });
  }
}

function onAuxClick(event: MouseEvent) {
  const anchor = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
  if (anchor) decorateLink(anchor);
}

function onScroll() {
  document.querySelector('[data-scroll-header]')?.classList.toggle('scrolled', window.scrollY > 40);
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    closeMenus();
    if (drawerIsOpen()) setDrawer(false);
  }
  if (event.key === 'Tab' && drawerIsOpen()) trapFocus(event);
}

export function initChrome() {
  captureAttribution();
  if (window.location.hash) openLeadForm(window.location.hash);

  document.querySelectorAll('[data-current-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      entry.target.toggleAttribute('data-paused', !entry.isIntersecting);
    }
  });
  document.querySelectorAll('[data-pause-offscreen]').forEach((el) => observer.observe(el));

  document.addEventListener('click', onClick);
  document.addEventListener('auxclick', onAuxClick);
  document.addEventListener('keydown', onKeydown);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  // Sinal de que os ouvintes (inclusive o click_contact) já estão ativos; os testes esperam por ele.
  document.documentElement.dataset.chrome = 'ready';

  return () => {
    observer.disconnect();
    document.removeEventListener('click', onClick);
    document.removeEventListener('auxclick', onAuxClick);
    document.removeEventListener('keydown', onKeydown);
    window.removeEventListener('scroll', onScroll);
  };
}
