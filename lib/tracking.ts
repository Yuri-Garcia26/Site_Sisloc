import { getAttribution, type Attribution } from './utm';

/**
 * Evento que o acionador "Envio de formulário" do GTM escuta hoje. Falta a Matriz de Acionadores:
 * ao receber o nome, preencher aqui para disparar os dois até o marketing migrar o GTM.
 */
const LEGACY_FORM_EVENT: string | null = null;

export type ContactChannel = 'whatsapp' | 'chat' | 'phone' | 'email';

type FormSubmission = { form_id: string; form_name: string; page_path: string } & Attribution;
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
  push({ event: 'form_submission', ...data });
  if (LEGACY_FORM_EVENT) push({ event: LEGACY_FORM_EVENT, ...data });
}

export function trackClickContact(data: ClickContact) {
  push({ event: 'click_contact', ...data });
}

export function trackLead(formId: string, formName: string) {
  trackFormSubmission({
    form_id: formId,
    form_name: formName,
    page_path: window.location.pathname,
    ...getAttribution(),
  });
}
