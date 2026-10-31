// Rastreamento nativo (DataLayer). Nomes de eventos estritos, conforme o prompt mestre:
// form_submission (leads) e click_contact (botões de contato).

type DL = Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: DL[];
  }
}

function push(data: DL) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ page_path: window.location.pathname, ...data });
}

export function trackFormSubmission(form_id: string, extra: DL = {}) {
  push({ event: "form_submission", form_id, ...extra });
}

export function trackClickContact(channel: "whatsapp" | "chat" | "phone" | "email", location: string) {
  push({ event: "click_contact", channel, location });
}
