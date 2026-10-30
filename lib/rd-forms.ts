const CONVERSIONS_ENDPOINT = 'conversions.json';
const FORMS_SCRIPT =
  'https://d335luupugsy2.cloudfront.net/js/rdstation-forms/stable/rdstation-forms.min.js';

declare global {
  interface Window {
    RDStationForms?: new (id: string, gaId: string) => { createForm(): void };
  }
}

const listeners = new Set<() => void>();
let patched = false;

/** O embed não emite evento de sucesso: a confirmação é a resposta 2xx do XHR de conversão. */
export function onRdConversion(listener: () => void) {
  listeners.add(listener);
  if (!patched) {
    patched = true;
    const { open, send } = XMLHttpRequest.prototype;
    const conversions = new WeakSet<XMLHttpRequest>();
    XMLHttpRequest.prototype.open = function (this: XMLHttpRequest, ...args: unknown[]) {
      if (String(args[1]).includes(CONVERSIONS_ENDPOINT)) conversions.add(this);
      return (open as (...a: unknown[]) => void).apply(this, args);
    } as typeof open;
    XMLHttpRequest.prototype.send = function (this: XMLHttpRequest, body) {
      if (conversions.has(this)) {
        this.addEventListener('load', () => {
          if (this.status >= 200 && this.status < 300) listeners.forEach((l) => l());
        });
      }
      return send.call(this, body);
    };
  }
  return () => {
    listeners.delete(listener);
  };
}

let scriptPromise: Promise<void> | undefined;

export function loadRdForms() {
  scriptPromise ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = FORMS_SCRIPT;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = undefined;
      reject(new Error('RD Station indisponível'));
    };
    document.body.append(script);
  });
  return scriptPromise;
}
