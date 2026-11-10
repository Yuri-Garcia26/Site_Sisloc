import { getAttribution, type Attribution } from './utm';

/**
 * Evento que o acionador "Envio de formulário" do GTM escuta hoje. Falta a Matriz de Acionadores:
 * ao receber o nome, preencher aqui para disparar os dois até o marketing migrar o GTM.
 */
const LEGACY_FORM_EVENT: string | null = null;

export type ContactChannel = 'whatsapp' | 'chat' | 'phone' | 'email';

/** Dados do lead para as conversões otimizadas do Google Ads e a correspondência avançada da Meta. */
export type UserData = { email?: string; phone_number?: string };

type FormSubmission = {
  form_id: string;
  form_name: string;
  page_path: string;
  /** Único por envio: deduplica o lead entre o pixel e a API de Conversões da Meta. */
  event_id: string;
  user_data?: UserData;
} & Attribution;
type ClickContact = { channel: ContactChannel; location: string; page_path: string };

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

function push(payload: Record<string, unknown>) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

export function trackFormSubmission(data: FormSubmission) {
  // Limpa o user_data do envio anterior: o dataLayer mescla chaves e o GTM leria o lead antigo.
  push({ user_data: undefined });
  push({ event: 'form_submission', ...data });
  if (LEGACY_FORM_EVENT) push({ event: LEGACY_FORM_EVENT, ...data });
}

export function trackClickContact(data: ClickContact) {
  push({ event: 'click_contact', ...data });
}

function newEventId() {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/** Telefone no formato E.164 (+55...), como pedem Google e Meta. Sem DDD válido, não envia. */
export function toE164(raw: string) {
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.length === 10 || digits.length === 11) digits = `55${digits}`;
  return digits.length >= 12 && digits.length <= 13 ? `+${digits}` : undefined;
}

/** Lê e-mail e telefone do formulário do RD no momento do envio. */
export function readUserData(form: HTMLFormElement): UserData | undefined {
  const value = (selector: string) =>
    form.querySelector<HTMLInputElement>(selector)?.value.trim() ?? '';
  const email = value('input[type="email"], input[name="email"]').toLowerCase();
  const phone = toE164(value('input[type="tel"], input[name*="phone"]'));
  const data: UserData = {
    ...(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? { email } : {}),
    ...(phone ? { phone_number: phone } : {}),
  };
  return Object.keys(data).length ? data : undefined;
}

export function trackLead(formId: string, formName: string, userData?: UserData) {
  trackFormSubmission({
    form_id: formId,
    form_name: formName,
    page_path: window.location.pathname,
    event_id: newEventId(),
    ...(userData ? { user_data: userData } : {}),
    ...getAttribution(),
  });
}
