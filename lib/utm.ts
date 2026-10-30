const PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'gclid',
  'fbclid',
] as const;

type Param = (typeof PARAMS)[number];
type Touch = Partial<Record<Param, string>>;
export type Attribution = Touch & { first_touch?: Touch };

const FIRST_TOUCH_COOKIE = 'sisloc_ft';
const LAST_TOUCH_COOKIE = 'sisloc_lt';
const FIRST_TOUCH_MAX_AGE = 60 * 60 * 24 * 90;
const DECORATED_HOSTS = ['lp.sisloc.com.br'];

function readCookie(name: string): Touch | null {
  try {
    const row = document.cookie.split('; ').find((c) => c.startsWith(`${name}=`));
    return row ? JSON.parse(decodeURIComponent(row.slice(name.length + 1))) : null;
  } catch {
    return null;
  }
}

function writeCookie(name: string, value: Touch, maxAge?: number) {
  try {
    const age = maxAge ? `; max-age=${maxAge}` : '';
    document.cookie = `${name}=${encodeURIComponent(JSON.stringify(value))}; path=/; SameSite=Lax${age}`;
  } catch {
    // Cookies bloqueados: o site segue funcionando sem atribuição.
  }
}

export function captureAttribution() {
  const query = new URLSearchParams(window.location.search);
  const found: Touch = {};
  for (const param of PARAMS) {
    const value = query.get(param);
    if (value) found[param] = value;
  }
  if (Object.keys(found).length === 0) return;
  if (!readCookie(FIRST_TOUCH_COOKIE)) writeCookie(FIRST_TOUCH_COOKIE, found, FIRST_TOUCH_MAX_AGE);
  writeCookie(LAST_TOUCH_COOKIE, found);
}

export function getAttribution(): Attribution {
  const first = readCookie(FIRST_TOUCH_COOKIE);
  return { ...readCookie(LAST_TOUCH_COOKIE), ...(first ? { first_touch: first } : {}) };
}

/** Parâmetros da sessão têm prioridade sobre os fixos do link, para não trocar a origem do lead. */
export function decorateLink(anchor: HTMLAnchorElement) {
  const session = readCookie(LAST_TOUCH_COOKIE);
  if (!session) return;
  const sameSite = anchor.host === window.location.host;
  if (!sameSite && !DECORATED_HOSTS.includes(anchor.host)) return;
  const url = new URL(anchor.href);
  for (const [key, value] of Object.entries(session)) url.searchParams.set(key, value);
  anchor.href = url.toString();
}

export function fillHiddenFields(form: HTMLFormElement) {
  const session = readCookie(LAST_TOUCH_COOKIE) ?? {};
  for (const [name, value] of Object.entries(session)) {
    if (form.elements.namedItem(name)) continue;
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = name;
    input.value = value;
    form.append(input);
  }
}
